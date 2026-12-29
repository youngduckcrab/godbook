---
title: 동형인 결정학적 군과 아핀 켤레
title_en: Isomorphic Crystallographic Groups
aliases: [아핀변환, 결정학적 군의 동형, affine transformation, rigidity of crystallographic groups]
kind: theorem
field: group-theory
msc: ["20H15"]
level: undergrad
summary: "평행이동 벡터의 군이 격자인 두 강체 운동의 군이 추상군으로 동형이면, 한쪽은 다른 쪽을 가역인 일차식 Sx + s 로 좌표를 바꾸어 얻은 것이다. 거꾸로 그렇게 얻은 군은 동형이다. 따라서 격자와 점군의 짝, 행렬식, 정해진 직교행렬 부분을 갖는 원소의 위수가 추상군만으로 정해진다."
requires: [linear-map-determined-by-basis, matrix-vector-product, matrix-of-a-linear-map, matrix-product, invertible-matrix, similarity-invariants, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, order-of-an-element, sum-over-a-finite-set-in-an-abelian-group, lattice-in-rn, euclidean-group, finite-isometry-group-fixes-a-point, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group, wallpaper-group, translations-from-the-group-structure]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153, 그 아래 글과 Historical Note, p.154"
    checked: original
    note: "출처는 벽지군이 정확히 17개라고 적고 증명은 다른 책에 맡긴다. 여기서는 두 군을 같은 것으로 보는 기준으로 추상군의 동형과 아핀 켤레를 놓고, 두 기준이 같다는 것을 모든 차원에서 증명한다. 증명은 여기서 적은 것이다. Historical Note 는 차원마다 결정학적 군이 유한 가지라는 것을 비베르바흐가 1910년에 증명했다고 적는다. 반례 '격자와 점군이 같지만 동형이 아닌 두 군'의 두 군은 Table 12.22 의 pm 과 pg 이고, 표에서도 두 줄은 점군과 격자의 모양이 같고 반사의 칸이 다르다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "7 Wallpaper groups, p.22"
    checked: original
    note: "출처는 벽지군을 몫 오비폴드의 미분동형류로 17개의 류로 나눈다고 적는다. 여기의 기준은 추상군의 동형과 아핀 켤레이고 오비폴드를 쓰지 않는다."
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, Table 1, p.4; Table 2, p.5"
    checked: original
    note: "Table 2 는 띠무늬군 p1 과 p11g 를 모두 무한순환군으로 적는다. 반례 '격자 조건이 없는 동형인 두 군'의 두 군이 이 둘이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], $L_G$, $P_G$와 $SL = \{Sx : x \in L\}$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 아핀 켤레는 [[wallpaper-group|벽지군과 산술류]], 결정학적 군은 [[translations-from-the-group-structure|군의 구조로 알아보는 평행이동]]의 것이다.

**아핀변환.** $S$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이고 $s \in \mathbb{R}^n$일 때, $x$에서의 값이 $\psi(x) = Sx + s$인 함수 $\psi : \mathbb{R}^n \to \mathbb{R}^n$을 이 항목에서 $\mathbb{R}^n$의 **아핀변환**(affine transformation)이라 한다. $S$는 직교행렬이 아니어도 된다. $\psi$는 전단사이다. $\operatorname{E}(n)$의 [[subgroup|부분군]] $G$, $G'$이 아핀 켤레인 것은 정확히 $G' = \psi G\psi^{-1}$인 아핀변환 $\psi$가 있을 때이다.

다음이 성립한다.

1. (**아핀 켤레이면 동형**) $G$가 $\operatorname{E}(n)$의 부분군이고 $\psi$가 $\psi G\psi^{-1} \subseteq \operatorname{E}(n)$인 아핀변환이면, $\psi G\psi^{-1}$은 $\operatorname{E}(n)$의 부분군이고 $g$를 $\psi \circ g \circ \psi^{-1}$로 보내는 함수는 $G$에서 $\psi G\psi^{-1}$로의 [[group-isomorphism|동형사상]]이다. $G$가 결정학적 군이면 $\psi G\psi^{-1}$도 결정학적 군이다.
2. (**동형이면 아핀 켤레**) $n'$도 자연수이고 $G \subseteq \operatorname{E}(n)$과 $G' \subseteq \operatorname{E}(n')$이 결정학적 군이며 $\Phi : G \to G'$이 동형사상이라 하자. 그러면 $n = n'$이고, 모든 $g \in G$에서
   $$
   \Phi(g) = \psi \circ g \circ \psi^{-1}
   $$
   인 $\mathbb{R}^n$의 아핀변환 $\psi$가 있다. 따라서 $\operatorname{E}(n)$의 두 결정학적 군이 동형인 것은 정확히 아핀 켤레일 때이다.
3. (**동형사상이 정하는 행렬**) (2)의 $\psi(x) = Sx + s$에서 $S$는 $\Phi$로 정해진다. 모든 $b \in L_G$에서 $\Phi((I, b)) = (I, Sb)$이고, 모든 $g \in G$에서
   $$
   \operatorname{lin}(\Phi(g)) = S\operatorname{lin}(g)S^{-1}
   $$
   이다. 따라서 $\det \operatorname{lin}(\Phi(g)) = \det \operatorname{lin}(g)$이다.
4. (**격자와 점군의 짝**) $\operatorname{E}(n)$의 결정학적 군 $G$와 $G'$이 동형이면
   $$
   SL_G = L_{G'}, \quad SP_GS^{-1} = P_{G'}
   $$
   인 가역 $n \times n$ 행렬 $S$가 있다. (2)의 $\psi$의 $S$가 그런 행렬이다.
5. (**위수와 직교행렬 부분**) (2)의 $\psi(x) = Sx + s$에서 $A \in P_G$이고 $m$이 자연수라 하자. [[order-of-an-element|위수]]가 $m$이고 직교행렬 부분이 $A$인 원소가 $G$에 있는 것은 정확히, 위수가 $m$이고 직교행렬 부분이 $SAS^{-1}$인 원소가 $G'$에 있을 때이다.
:::

:::english
Let $n$ be a positive integer. $(A, b)$, $\operatorname{E}(n)$ and $\operatorname{lin}$ are as in "Euclidean Group", $L_G$, $P_G$ and $SL = \{Sx : x \in L\}$ as in "Translation Lattice and Point Group", affine conjugacy as in "Wallpaper Groups and Arithmetic Classes", and crystallographic groups as in "Translations from the Group Structure".

**Affine transformations.** If $S$ is an invertible $n \times n$ matrix and $s \in \mathbb{R}^n$, the function $\psi : \mathbb{R}^n \to \mathbb{R}^n$ with value $\psi(x) = Sx + s$ at $x$ is called, in this entry, an **affine transformation** of $\mathbb{R}^n$. The matrix $S$ need not be orthogonal. The function $\psi$ is bijective. Subgroups $G$, $G'$ of $\operatorname{E}(n)$ are affinely conjugate exactly when $G' = \psi G\psi^{-1}$ for some affine transformation $\psi$.

The following hold.

1. (**Affinely conjugate groups are isomorphic**) If $G$ is a subgroup of $\operatorname{E}(n)$ and $\psi$ is an affine transformation with $\psi G\psi^{-1} \subseteq \operatorname{E}(n)$, then $\psi G\psi^{-1}$ is a subgroup of $\operatorname{E}(n)$, and the function sending $g$ to $\psi \circ g \circ \psi^{-1}$ is an isomorphism from $G$ to $\psi G\psi^{-1}$. If $G$ is a crystallographic group, so is $\psi G\psi^{-1}$.
2. (**Isomorphic groups are affinely conjugate**) Let $n'$ also be a positive integer, let $G \subseteq \operatorname{E}(n)$ and $G' \subseteq \operatorname{E}(n')$ be crystallographic groups, and let $\Phi : G \to G'$ be an isomorphism. Then $n = n'$, and there is an affine transformation $\psi$ of $\mathbb{R}^n$ such that for all $g \in G$
   $$
   \Phi(g) = \psi \circ g \circ \psi^{-1}.
   $$
   Hence two crystallographic groups in $\operatorname{E}(n)$ are isomorphic exactly when they are affinely conjugate.
3. (**The matrix determined by the isomorphism**) In $\psi(x) = Sx + s$ of (2), the matrix $S$ is determined by $\Phi$. For all $b \in L_G$ we have $\Phi((I, b)) = (I, Sb)$, and for all $g \in G$
   $$
   \operatorname{lin}(\Phi(g)) = S\operatorname{lin}(g)S^{-1}.
   $$
   Hence $\det \operatorname{lin}(\Phi(g)) = \det \operatorname{lin}(g)$.
4. (**The pair of lattice and point group**) If crystallographic groups $G$ and $G'$ in $\operatorname{E}(n)$ are isomorphic, there is an invertible $n \times n$ matrix $S$ with
   $$
   SL_G = L_{G'}, \quad SP_GS^{-1} = P_{G'}.
   $$
   The matrix $S$ of $\psi$ in (2) is such a matrix.
5. (**Order and orthogonal part**) In $\psi(x) = Sx + s$ of (2), let $A \in P_G$ and let $m$ be a positive integer. There is an element of $G$ of order $m$ with orthogonal part $A$ exactly when there is an element of $G'$ of order $m$ with orthogonal part $SAS^{-1}$.
:::

## 직관

고무판에 벽지 무늬를 그렸다고 합시다. 고무판을 고르게 잡아당기고 옆으로 조금 밀면 무늬의 모양이 달라질 수 있습니다. 그래도 옮긴 대칭이 여전히 강체 운동이라면, 어떤 대칭을 하고 다른 대칭을 하면 어떤 대칭이 되는지는 그대로입니다. 고르게 잡아당기는 것이 행렬 $S$이고, 미는 것이 벡터 $s$입니다. 이것이 (1)입니다.

놀라운 쪽은 (2)입니다. 두 결정학적 군의 곱셈표가 같다는 것만 알려 주어도, 한 무늬의 군을 다른 무늬의 군으로 바꾸는 잡아당기기와 밀기가 반드시 있습니다. 동형사상은 원소를 원소에 짝지을 뿐 공간의 점에 대해서는 아무 말도 하지 않는데, 거기에서 공간의 변환이 나오는 것입니다.

변환은 두 단계로 만듭니다. 먼저 $S$입니다. 동형사상은 평행이동을 평행이동으로 보내므로 격자의 $\mathbb{Z}$-기저가 어디로 가는지를 알려 주고, 그것으로 $S$가 정해집니다. 다음은 $s$입니다. $S$만으로 옮기면 직교행렬 부분은 맞지만 벡터 부분이 어긋날 수 있습니다. 어긋난 정도는 원소의 직교행렬 부분에만 달려 있고, 점군이 유한하므로 어긋난 벡터는 유한 개입니다. 이것들의 평균만큼 원점을 옮기면 어긋남이 한꺼번에 사라집니다.

이 정리 덕분에 결정학적 군이 서로 다르다는 것을 보일 때 계산으로 확인할 수 있는 것을 쓸 수 있습니다. 좌표를 어떻게 바꾸어도 지켜지는 양이 두 군에서 다르면, 두 군은 추상군으로도 다릅니다. (3)–(5)가 그런 양을 모은 것입니다.

평면에서 결정학적 군은 곧 [[wallpaper-group|벽지군]]입니다. 그래서 벽지군에서는 군으로서 동형인 것과 아핀 켤레인 것이 같은 말입니다.

## 증명

:::idea
$\Phi$를 평행이동에 제한한 것을 선형으로 넓혀 $S$를 만든다. $g = (A, a)$이고 $\Phi(g) = (A', a')$이면 $A' = SAS^{-1}$이고, 차 $a' - Sa$는 $A$에만 달려 있다. 이 차를 벡터로 갖는 강체 운동들은 유한군을 이루므로 고정점 $s$가 있다.
:::

:::hint[$S$ 만들기]
$L_G$의 $\mathbb{Z}$-기저는 $\mathbb{R}^n$의 기저이다. 기저에서의 값을 정하면 선형사상이 하나 정해진다.
:::

:::hint[$s$ 만들기]
$\psi \circ g \circ \psi^{-1}$의 벡터가 $a'$이 되려면 $s$가 어떤 식을 만족해야 하는가? 그 식을 "강체 운동의 고정점"으로 읽어라.
:::

:::proof
$S$가 가역이면 $x$에서의 값이 $S^{-1}(x - s)$인 함수가 $\psi(x) = Sx + s$의 역함수이므로 $\psi$는 전단사이다.

**1의 증명.** $\psi G\psi^{-1}$이 $\operatorname{E}(n)$의 부분군이라는 것은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (4)이다. $c(g) = \psi \circ g \circ \psi^{-1}$이라 하자. $g$, $h \in G$이면
$$
\begin{aligned}
c(g)c(h) &= \psi \circ g \circ \psi^{-1} \circ \psi \circ h \circ \psi^{-1} \\
&= c(gh)
\end{aligned}
$$
이므로 $c$는 준동형이다. $c(g) = c(h)$이면 왼쪽에 $\psi^{-1}$, 오른쪽에 $\psi$를 합성하여 $g = h$이므로 $c$는 단사이고, $\psi G\psi^{-1}$의 정의에 의해 그 위로 전사이다. $G$가 결정학적 군이면 $L_{\psi G\psi^{-1}} = SL_G$이고([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)), $S$가 가역이므로 이것은 격자이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (4)). 곧 $\psi G\psi^{-1}$은 결정학적 군이다.

**2의 증명.** *(가) 행렬 $S$.* [[translations-from-the-group-structure|군의 구조로 알아보는 평행이동]]의 (4)의 (ii)에 의해 $n = n'$이고, $\Phi((I, b)) = (I, \sigma(b))$인 동형사상 $\sigma : L_G \to L_{G'}$이 있다. $b_1, \dots, b_n$을 $L_G$의 $\mathbb{Z}$-기저라 하면 $\sigma(b_1), \dots, \sigma(b_n)$은 $L_{G'}$의 $\mathbb{Z}$-기저이고, 두 열은 모두 $\mathbb{R}^n$의 기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)). [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)와 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해, 모든 $j$에서 $Sb_j = \sigma(b_j)$인 $n \times n$ 행렬 $S$와 모든 $j$에서 $R\sigma(b_j) = b_j$인 $n \times n$ 행렬 $R$이 있다. $RS$는 기저 $b_1, \dots, b_n$의 벡터를 모두 고정하고 $SR$은 기저 $\sigma(b_1), \dots, \sigma(b_n)$의 벡터를 모두 고정하므로 $RS = SR = I$이다([[linear-map-determined-by-basis|같은 항목]]의 (1), [[matrix-product|행렬의 곱]]의 (1), [[matrix-vector-product|행렬과 벡터의 곱]]의 (3), (5)). 곧 $S$는 가역이다.

$b \in L_G$이면 $b = m_1b_1 + \cdots + m_nb_n$인 정수 $m_1, \dots, m_n$이 있다. $\sigma$는 덧셈군의 준동형이고 $S$를 곱하는 것은 선형이므로
$$
\begin{aligned}
\sigma(b) &= m_1\sigma(b_1) + \cdots + m_n\sigma(b_n) \\
&= Sb
\end{aligned}
$$
이다([[group-homomorphism|군 준동형]]의 (6)). 따라서 모든 $b \in L_G$에서 $\Phi((I, b)) = (I, Sb)$이다.

*(나) 직교행렬 부분.* $g = (A, a) \in G$이고 $\Phi(g) = (A', a')$이라 하자. $b \in L_G$이면 $g(I, b)g^{-1} = (I, Ab)$이고 이것은 $G$의 원소이므로 $Ab \in L_G$이다([[euclidean-group|유클리드 군]]의 (3)). $\Phi$를 쓰면 (가)와 같은 식에 의해
$$
\begin{aligned}
(I, SAb) &= \Phi(g)(I, Sb)\Phi(g)^{-1} \\
&= (I, A'Sb)
\end{aligned}
$$
이다. 곧 모든 $b \in L_G$에서 $SAb = A'Sb$이다. $L_G$에 $\mathbb{R}^n$의 기저가 있으므로 $SA = A'S$이고 $A' = SAS^{-1}$이다.

*(다) 벡터 부분의 어긋남.* 같은 기호로 $d(g) = a' - Sa$라 하자. $h = (B, b) \in G$이고 $\Phi(h) = (B', b')$이면 $gh = (AB, Ab + a)$이고 $\Phi(gh) = (A'B', A'b' + a')$이므로, $SA = A'S$를 써서
$$
\begin{aligned}
d(gh) &= A'b' + a' - S(Ab + a) \\
&= (a' - Sa) + A'(b' - Sb) \\
&= d(g) + A'd(h)
\end{aligned}
$$
이다. $h$가 평행이동 $(I, b)$이면 (가)에 의해 $b' = Sb$이므로 $d(h) = 0$이고 $d(gh) = d(g)$이다. $\operatorname{lin}(g_1) = \operatorname{lin}(g_2)$인 $g_1$, $g_2 \in G$에서는 $g_1^{-1}g_2$가 $G$에 드는 평행이동이므로 $d(g_2) = d(g_1)$이다. 따라서 모든 $g \in G$에서 $D(\operatorname{lin}(g)) = d(g)$인 함수 $D : P_G \to \mathbb{R}^n$이 정해지고, 모든 $A$, $B \in P_G$에서
$$
D(AB) = D(A) + SAS^{-1}D(B)
$$
이다.

*(라) 벡터 $s$.* $A \in P_G$이면 (나)에 의해 $SAS^{-1}$은 $P_{G'}$의 원소이고, 따라서 직교행렬이다. $A$를 $f_A = (SAS^{-1}, D(A)) \in \operatorname{E}(n)$으로 보내는 함수는 (다)의 식에 의해
$$
\begin{aligned}
&f_Af_B \\
&= (SABS^{-1}, \\
&\qquad D(A) + SAS^{-1}D(B)) \\
&= f_{AB}
\end{aligned}
$$
이므로 $P_G$에서 $\operatorname{E}(n)$으로의 준동형이다. $f_A = f_B$이면 $SAS^{-1} = SBS^{-1}$이어서 $A = B$이므로 이 함수는 단사이다. $P_G$는 유한군이므로([[translations-from-the-group-structure|군의 구조로 알아보는 평행이동]]의 (1)) 그 상 $F$는 원소가 $|P_G|$개인 $\operatorname{E}(n)$의 유한한 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)). $f_A(0) = D(A)$이므로, [[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3)에서 $x_0 = 0$으로 두고 합의 첨자를 $P_G$로 옮기면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3))
$$
s = \frac{1}{|P_G|}\sum_{A \in P_G} D(A)
$$
는 모든 $f_A$의 고정점이다. $|P_G| \ge 1$이므로 나눌 수 있다. 곧 모든 $A \in P_G$에서
$$
SAS^{-1}s + D(A) = s
$$
이다.

*(마) 끝맺음.* $\psi(x) = Sx + s$라 하고 $g = (A, a) \in G$, $\Phi(g) = (A', a')$이라 하자. (라)의 식에서 $a' - Sa = D(A) = s - SAS^{-1}s$이다. [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)에 의해 모든 $x$에서
$$
\begin{aligned}
&(\psi \circ g \circ \psi^{-1})(x) \\
&\quad = SAS^{-1}x + Sa + s - SAS^{-1}s \\
&\quad = A'x + a'
\end{aligned}
$$
이다. 곧 $\psi \circ g \circ \psi^{-1} = \Phi(g)$이다. $n = n'$일 때 이것은 $G' = \Phi(G) = \psi G\psi^{-1}$을 뜻하므로 동형이면 아핀 켤레이고, 거꾸로는 [[wallpaper-group|벽지군과 산술류]]의 (2)이다.

**3의 증명.** $\psi(x) = Sx + s$가 (2)의 식을 만족하는 아무 아핀변환이라 하자. $g = (A, a) \in G$이면 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)의 식에서 $\operatorname{lin}(\Phi(g)) = SAS^{-1}$이고, $A = I$이면 $\Phi((I, b)) = (I, Sb)$이다. 뒤의 식에 의해 $S$가 $L_G$의 $\mathbb{Z}$-기저에서 갖는 값은 $\Phi$로 정해지고, 이 $\mathbb{Z}$-기저는 $\mathbb{R}^n$의 기저이므로 $S$는 $\Phi$로 정해진다. $SAS^{-1}$과 $A$는 닮았으므로 행렬식이 같다([[similarity-invariants|닮은 행렬의 행렬식과 대각합]]의 (1)).

**4의 증명.** 동형사상 $\Phi : G \to G'$과 (2)의 $\psi$를 잡으면 $G' = \psi G\psi^{-1}$이므로 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)에 의해 $L_{G'} = SL_G$이고 $P_{G'} = SP_GS^{-1}$이다.

**5의 증명.** $g \in G$이고 $j$가 자연수이면 $g^j$이 항등원인 것은 정확히 $\Phi(g)^j$이 항등원일 때이므로([[group-isomorphism|군의 동형]]의 (3)의 (v)) $g$의 위수가 $m$인 것은 정확히 $\Phi(g)$의 위수가 $m$일 때이다. (3)에 의해 $\operatorname{lin}(g) = A$인 것은 정확히 $\operatorname{lin}(\Phi(g)) = SAS^{-1}$일 때이다. $\Phi$는 $G$에서 $G'$으로의 전단사이므로 결론이 나온다.
:::

## 예시와 반례

:::example[직선의 두 군]
$\operatorname{E}(1)$에서 정수 $j$마다 $x + j$와 $-x + j$를 모은 군을 $G$, $x + 3j$와 $-x + 3j + 1$을 모은 군을 $G'$이라 합시다. 둘 다 결정학적 군입니다. $x + j$를 $x + 3j$로, $-x + j$를 $-x + 3j + 1$로 보내는 함수 $\Phi$는 동형사상입니다. $S$는 $3$을 곱하는 행렬이고, 어긋남은 항등행렬에서 $0$, 다른 하나에서 $1$입니다. 평균은 $\tfrac{1}{2}$이므로 $\psi(x) = 3x + \tfrac{1}{2}$입니다. 실제로 $\psi^{-1}(y) = \tfrac{1}{3}(y - \tfrac{1}{2})$이고
$$
\begin{aligned}
&3\bigl(-\tfrac{1}{3}(y - \tfrac{1}{2}) + j\bigr) + \tfrac{1}{2} \\
&\quad = -y + 3j + 1
\end{aligned}
$$
입니다. $\psi$는 길이를 세 배로 늘리므로 강체 운동이 아닙니다.
:::

:::example[거울축이 옮겨 간 미끄럼 반사의 군]
$M = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 합시다. $p$, $q$가 정수 전체를 지날 때 $(I, (p, q))$와 $(M, (p + \tfrac{1}{2}, q))$를 모은 군을 $G$, $(I, (p, 3q))$와 $(M, (p + \tfrac{1}{2}, 3q + 1))$을 모은 군을 $G'$이라 합시다. $(I, (p, q))$를 $(I, (p, 3q))$로, $(M, (p + \tfrac{1}{2}, q))$를 $(M, (p + \tfrac{1}{2}, 3q + 1))$로 보내는 함수는 동형사상입니다. 이때
$$
\begin{aligned}
S &= \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}, \\
D(I) &= (0, 0), \quad D(M) = (0, 1), \\
s &= (0, \tfrac{1}{2})
\end{aligned}
$$
입니다. $S$는 첫째 방향의 길이는 그대로 두고 둘째 방향만 세 배로 늘립니다. 직교행렬에 수를 곱한 꼴도 아닙니다. $s$는 첫째 축에 있던 미끄럼 반사의 축을 높이가 $\tfrac{1}{2}$인 직선으로 옮깁니다.
:::

:::counterexample[격자와 점군이 같지만 동형이 아닌 두 군]
(4)의 거꾸로는 거짓입니다. 위의 $M$으로
$$
\begin{aligned}
G_1 &= \{(I, b) : b \in \mathbb{Z}^2\} \\
&\quad \cup \{(M, b) : b \in \mathbb{Z}^2\}, \\
G_2 &= \{(I, (p, q)) : p, q \in \mathbb{Z}\} \\
&\quad \cup \{(M, (p + \tfrac{1}{2}, q)) : p, q \in \mathbb{Z}\}
\end{aligned}
$$
라 하면 둘 다 결정학적 군이고 격자는 $\mathbb{Z}^2$, 점군은 $\{I, M\}$입니다. $S = I$로 두면 (4)의 두 식이 성립합니다. 그런데 $G_1$에는 위수가 $2$인 원소 $(M, 0)$이 있고 $G_2$에는 위수가 $2$인 원소가 없습니다. $(I, b)^2 = (I, 2b)$는 $b = 0$일 때만 항등함수이고, $(M, (p + \tfrac{1}{2}, q))^2 = (I, (2p + 1, 0))$은 항등함수가 아닙니다. 따라서 두 군은 동형이 아닙니다.
:::

:::counterexample[격자 조건이 없는 동형인 두 군]
같은 $M$으로 $\gamma = (M, (\tfrac{1}{2}, 0))$과 $\tau = (I, (\tfrac{1}{2}, 0))$이라 합시다. $\gamma^2 = \tau^2 = (I, (1, 0))$이고 두 원소의 위수는 무한하므로, $\gamma^j$를 $\tau^j$으로 보내는 함수는 $H = \{\gamma^j : j \in \mathbb{Z}\}$에서 $H' = \{\tau^j : j \in \mathbb{Z}\}$로의 동형사상입니다. 그러나 $H$와 $H'$은 아핀 켤레가 아닙니다. 아핀변환 $\psi(x) = Sx + s$로 옮긴 $\psi \circ \gamma \circ \psi^{-1}$의 직교행렬 부분은 $SMS^{-1}$이고 이것은 $I$가 아닌데, $H'$의 원소의 직교행렬 부분은 모두 $I$입니다. 두 군의 평행이동 벡터는 모두 첫째 축 위에 있으므로 격자를 이루지 않습니다.
:::

## 확인 질문

:::check[(2)의 $s$도 $\Phi$로 정해지는가?]
그렇다고 할 수 없습니다. $G = \{(I, b) : b \in \mathbb{Z}^2\}$이고 $\Phi$가 항등함수이면 (3)에 의해 $S = I$입니다. 이때 $\psi(x) = x + s$는 평행이동이고 $G$의 모든 원소와 교환하므로, 어떤 $s \in \mathbb{R}^2$을 잡아도 (2)의 식이 성립합니다.
:::

:::check[점군이 $\{I, -I\}$인 $\operatorname{E}(2)$의 결정학적 군과 점군이 $\{I, M\}$인 결정학적 군이 동형일 수 있는가?]
없습니다. 두 점군은 모두 원소가 둘인 군이므로 서로 동형입니다. 그러나 결정학적 군이 동형이면 (4)에 의해 $S\{I, -I\}S^{-1} = \{I, M\}$인 가역행렬 $S$가 있어야 합니다. $S(-I)S^{-1} = -I$이고 $-I$는 $I$도 $M$도 아닙니다.
:::
