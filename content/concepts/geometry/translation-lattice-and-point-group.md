---
title: 평행이동 벡터의 군과 점군
title_en: Translation Lattice and Point Group
aliases: [점군, 평행이동 부분군, 평행이동 계수, 격자의 전체 점군, point group, translation subgroup, translation lattice, holohedry]
kind: definition
field: geometry
msc: ["20H15", "51F15", "11H06"]
level: undergrad
summary: "강체 운동의 군 G 에서 평행이동만 모으면 벡터의 덧셈군 L 이 나오고, 직교행렬 부분만 모으면 점군 P 가 나온다. P 의 행렬은 L 을 자기 자신으로 옮기고, G 를 평행이동 부분군으로 나눈 몫군은 P 와 동형이다. G 가 이산이고 L 이 공간을 생성하면 L 은 격자이고 P 는 유한군이다. 좌표를 바꾸면 L 과 P 가 어떻게 바뀌는지도 적는다."
requires: [subset-of-finite-set, number-of-functions, counting-by-fibres, sqrt2-is-irrational, invertible-matrix, linear-map-determined-by-basis, basis, linear-combination-and-span, linear-independence, dimension, standard-inner-product, subgroup, homomorphism-kernel-and-image, normal-subgroup, group-isomorphism, quotient-group, first-isomorphism-theorem, lagrange-theorem, rotation-group, rotation-about-an-axis, orthogonal-matrix, lattice-in-rn, discrete-subgroup-has-basis, euclidean-group, plane-isometries-in-matrix-form, symmetry-group-of-a-figure, discrete-group-of-isometries-of-rn]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.151–152; 12.4 Exercises 8, p.155"
    checked: original
    note: "평행이동 부분군과 점군의 정의, 켤레 계산으로 점군의 행렬이 격자를 보존한다는 (2), 몫군이 점군과 동형이라는 (3), 점군이 대개 G 의 부분군이 아니라는 주의가 있다. (4)의 (iii)의 격자의 대칭변환군도 p.151 에서 정의한다. (3)의 증명은 연습문제 8 로 남긴다. 출처의 본문은 평행이동 부분이 격자인 군에서 두 군을 정하고, 점군을 유한군이라고 적는다. 연습문제 8 은 E(2)의 모든 부분군에 대하여 묻는다. 여기서는 모든 차원의 모든 부분군에서 정의하고 (4)에서 유한성을 증명한다. 반례 '격자를 보존하는 가역행렬은 유한 개가 아니다'의 행렬은 p.151 에서 한 격자의 두 기저를 잇는 행렬, 곧 성분이 정수이고 행렬식이 ±1 인 행렬의 예이다."
  - ref: martelli-geometric-topology
    loc: "4.4.3 Discrete groups, Example 4.4.7 과 그 앞의 완전열, p.130; 4.4.4 Crystallographic groups, Proposition 4.4.9, Corollary 4.4.10, p.132"
    checked: original
    note: "이산군에서 평행이동 부분군과 직교행렬 부분의 상을 완전열로 잇는 것이 (3)이다. Corollary 4.4.10 은 몫공간이 콤팩트이면 평행이동 부분군이 지표가 유한하고 ℤⁿ 과 동형이라고 말한다. 그 앞의 Proposition 4.4.9 는 이때 직교행렬 부분의 상이 유한군이라는 것이고, 모든 이산군에 지표가 유한한 아벨 부분군이 있다는 Theorem 4.4.8 로 증명한다. (4)의 (iv)는 몫공간의 콤팩트성 대신 평행이동 계수가 n 이라는 것을 가정하고 직교행렬 부분이 유한군임을 얻는다. 예시 '나아가면서 도는 운동의 군'은 Example 4.4.7 과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$과 평행이동은 [[euclidean-group|유클리드 군]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]], 이산인 부분군은 [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 것이다. [[lattice-in-rn|ℝⁿ 의 격자]]와 $\mathbb{Z}$-기저, 덧셈군 $\mathbb{R}^n$의 [[discrete-subgroup-has-basis|이산 부분군]]을 쓴다. $L \subseteq \mathbb{R}^n$이고 $S$가 $n \times n$ 행렬이면 $SL = \{Sx : x \in L\}$이다.

**평행이동과 점군.** $G$가 $\operatorname{E}(n)$의 [[subgroup|부분군]]일 때
$$
\begin{aligned}
L_G &= \{b \in \mathbb{R}^n : (I, b) \in G\}, \\
T_G &= \{(I, b) : b \in L_G\}, \\
P_G &= \operatorname{lin}(G) \\
&= \{\operatorname{lin}(g) : g \in G\}
\end{aligned}
$$
로 둔다. $L_G$를 $G$의 **평행이동 벡터의 군**, $T_G$를 $G$의 **평행이동 부분군**(translation subgroup), $P_G$를 $G$의 **점군**(point group)이라 한다. $P_G$는 $\operatorname{O}(n)$의 부분군이다.

**격자의 전체 점군.** $L$이 $\mathbb{R}^n$의 격자일 때
$$
\operatorname{O}_L = \{A \in \operatorname{O}(n) : AL = L\}
$$
을 $L$의 **전체 점군**(full point group)이라 한다.

다음이 성립한다. $G$는 $\operatorname{E}(n)$의 부분군이다.

1. (**평행이동**) $L_G$는 덧셈군 $\mathbb{R}^n$의 부분군이고, $T_G$는 $G$의 [[normal-subgroup|정규부분군]]이며, $b$를 $(I, b)$로 보내는 함수는 $L_G$에서 $T_G$로의 [[group-isomorphism|동형사상]]이다. $G$가 이산이면 $L_G$는 $\mathbb{R}^n$의 이산 부분군이고 $\mathbb{Z}$-기저를 가지며, 그 $\mathbb{Z}$-기저는 모두 일차독립이고 길이가 같다. 이 길이를 이산군 $G$의 **평행이동 계수**라 한다. 이것은 $0$ 이상 $n$ 이하인 정수이고 $L_G$의 [[linear-combination-and-span|생성]]의 차원과 같다. 평행이동 계수가 $0$인 것은 정확히 $L_G = \{0\}$일 때이다.
2. (**점군은 평행이동의 벡터를 옮긴다**) $A \in P_G$이면 $AL_G = L_G$이다.
3. (**몫군**) $gT_G$를 $\operatorname{lin}(g)$로 보내는 함수는 [[quotient-group|몫군]] $G/T_G$에서 $P_G$로의 동형사상이다. 따라서 $T_G$의 [[lagrange-theorem|지표]]가 유한한 것은 정확히 $P_G$가 유한군일 때이고, 그때 $[G : T_G] = |P_G|$이다. $L_G = \{0\}$이면 $\operatorname{lin}$은 $G$에서 $P_G$로의 동형사상이다.
4. (**격자**) $L$이 $\mathbb{R}^n$의 격자라 하자.
   - (i) $\operatorname{O}_L$은 $\operatorname{O}(n)$의 유한한 부분군이고 $-I \in \operatorname{O}_L$이다. $A \in \operatorname{O}(n)$이고 $AL \subseteq L$이면 $A \in \operatorname{O}_L$이다.
   - (ii) $c \ne 0$이 실수이고 $Q \in \operatorname{O}(n)$이며 $S = cQ$이면 $SL$은 격자이고 $\operatorname{O}_{SL} = Q\operatorname{O}_L Q^{-1}$이다.
   - (iii) $L$의 [[symmetry-group-of-a-figure|대칭변환군]]은 $\operatorname{Fig}(L) = \{(A, b) : A \in \operatorname{O}_L,\ b \in L\}$이고, 이 군의 평행이동 벡터의 군은 $L$, 점군은 $\operatorname{O}_L$이다.
   - (iv) $G$가 이산이고 평행이동 계수가 $n$이면 $L_G$는 $\mathbb{R}^n$의 격자이고 $P_G \subseteq \operatorname{O}_{L_G}$이다. 따라서 $P_G$는 유한군이다.
5. (**같은 직교행렬 부분을 갖는 원소**) $(A, a) \in G$이고 $a' \in \mathbb{R}^n$이면, $(A, a') \in G$인 것은 정확히 $a' - a \in L_G$일 때이다.
6. (**좌표 바꾸기**) $S$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이고 $s \in \mathbb{R}^n$이며 $\psi(x) = Sx + s$라 하자. $A \in \operatorname{O}(n)$이고 $a \in \mathbb{R}^n$이면 모든 $x$에서
   $$
   \begin{aligned}
   &(\psi \circ (A, a) \circ \psi^{-1})(x) \\
   &= SAS^{-1}x + Sa + s - SAS^{-1}s
   \end{aligned}
   $$
   이다. $\psi G \psi^{-1} \subseteq \operatorname{E}(n)$이면
   $$
   \begin{aligned}
   L_{\psi G \psi^{-1}} &= SL_G, \\
   P_{\psi G \psi^{-1}} &= SP_GS^{-1}
   \end{aligned}
   $$
   이다. 특히 $\psi \in \operatorname{E}(n)$일 때 그렇고, $r > 0$이고 $\psi(x) = rx$이면 $L_{\psi G \psi^{-1}} = rL_G$, $P_{\psi G \psi^{-1}} = P_G$이다.
7. (**거꾸로**) $L_G$가 $\mathbb{R}^n$의 이산 부분군이고 $P_G$가 유한군이면 $G$는 이산이다.
8. (**고유 강체 운동만 모으기**) $G^{+} = \{g \in G : \det \operatorname{lin}(g) = 1\}$은 $G$의 정규부분군이고 지표는 $1$이거나 $2$이다. $L_{G^{+}} = L_G$이고 $P_{G^{+}} = P_G \cap \operatorname{SO}(n)$이다.
:::

:::english
Let $n$ be a positive integer. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$ and translations are as in "Euclidean Group", $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are the orthogonal and rotation groups, and discrete subgroups of $\operatorname{E}(n)$ are as in "Discrete Groups of Rigid Motions". We use lattices in $\mathbb{R}^n$, $\mathbb{Z}$-bases, and discrete subgroups of the additive group $\mathbb{R}^n$. If $L \subseteq \mathbb{R}^n$ and $S$ is an $n \times n$ matrix, $SL = \{Sx : x \in L\}$.

**Translations and the point group.** For a subgroup $G$ of $\operatorname{E}(n)$ put
$$
\begin{aligned}
L_G &= \{b \in \mathbb{R}^n : (I, b) \in G\}, \\
T_G &= \{(I, b) : b \in L_G\}, \\
P_G &= \operatorname{lin}(G) \\
&= \{\operatorname{lin}(g) : g \in G\}.
\end{aligned}
$$
$L_G$ is the **group of translation vectors** of $G$, $T_G$ the **translation subgroup** of $G$, and $P_G$ the **point group** of $G$. $P_G$ is a subgroup of $\operatorname{O}(n)$.

**The full point group of a lattice.** For a lattice $L$ in $\mathbb{R}^n$,
$$
\operatorname{O}_L = \{A \in \operatorname{O}(n) : AL = L\}
$$
is called the **full point group** of $L$.

The following hold. Let $G$ be a subgroup of $\operatorname{E}(n)$.

1. (**Translations**) $L_G$ is a subgroup of the additive group $\mathbb{R}^n$, $T_G$ is a normal subgroup of $G$, and the function sending $b$ to $(I, b)$ is an isomorphism from $L_G$ to $T_G$. If $G$ is discrete, $L_G$ is a discrete subgroup of $\mathbb{R}^n$ and has a $\mathbb{Z}$-basis, and all its $\mathbb{Z}$-bases are linearly independent and have the same length. This length is called the **translation rank** of the discrete group $G$. It is an integer from $0$ to $n$ and equals the dimension of the span of $L_G$. The translation rank is $0$ exactly when $L_G = \{0\}$.
2. (**The point group moves the translation vectors**) If $A \in P_G$, then $AL_G = L_G$.
3. (**Quotient**) The function sending $gT_G$ to $\operatorname{lin}(g)$ is an isomorphism from the quotient group $G/T_G$ to $P_G$. Hence $T_G$ has finite index exactly when $P_G$ is finite, and then $[G : T_G] = |P_G|$. If $L_G = \{0\}$, then $\operatorname{lin}$ is an isomorphism from $G$ to $P_G$.
4. (**Lattices**) Let $L$ be a lattice in $\mathbb{R}^n$.
   - (i) $\operatorname{O}_L$ is a finite subgroup of $\operatorname{O}(n)$ and $-I \in \operatorname{O}_L$. If $A \in \operatorname{O}(n)$ and $AL \subseteq L$, then $A \in \operatorname{O}_L$.
   - (ii) If $c \ne 0$ is a real number, $Q \in \operatorname{O}(n)$ and $S = cQ$, then $SL$ is a lattice and $\operatorname{O}_{SL} = Q\operatorname{O}_L Q^{-1}$.
   - (iii) The symmetry group of $L$ is $\operatorname{Fig}(L) = \{(A, b) : A \in \operatorname{O}_L,\ b \in L\}$; its group of translation vectors is $L$ and its point group is $\operatorname{O}_L$.
   - (iv) If $G$ is discrete with translation rank $n$, then $L_G$ is a lattice in $\mathbb{R}^n$ and $P_G \subseteq \operatorname{O}_{L_G}$. Hence $P_G$ is finite.
5. (**Elements with the same orthogonal part**) If $(A, a) \in G$ and $a' \in \mathbb{R}^n$, then $(A, a') \in G$ exactly when $a' - a \in L_G$.
6. (**Change of coordinates**) Let $S$ be an invertible $n \times n$ matrix, $s \in \mathbb{R}^n$ and $\psi(x) = Sx + s$. If $A \in \operatorname{O}(n)$ and $a \in \mathbb{R}^n$, then for all $x$
   $$
   \begin{aligned}
   &(\psi \circ (A, a) \circ \psi^{-1})(x) \\
   &= SAS^{-1}x + Sa + s - SAS^{-1}s.
   \end{aligned}
   $$
   If $\psi G \psi^{-1} \subseteq \operatorname{E}(n)$, then
   $$
   \begin{aligned}
   L_{\psi G \psi^{-1}} &= SL_G, \\
   P_{\psi G \psi^{-1}} &= SP_GS^{-1}.
   \end{aligned}
   $$
   In particular this holds when $\psi \in \operatorname{E}(n)$, and if $r > 0$ and $\psi(x) = rx$, then $L_{\psi G \psi^{-1}} = rL_G$ and $P_{\psi G \psi^{-1}} = P_G$.
7. (**Converse**) If $L_G$ is a discrete subgroup of $\mathbb{R}^n$ and $P_G$ is finite, then $G$ is discrete.
8. (**Proper rigid motions**) $G^{+} = \{g \in G : \det \operatorname{lin}(g) = 1\}$ is a normal subgroup of $G$ of index $1$ or $2$. Moreover $L_{G^{+}} = L_G$ and $P_{G^{+}} = P_G \cap \operatorname{SO}(n)$.
:::

## 직관

강체 운동은 짝 $(A, b)$이므로, 군 전체를 두 쪽에서 들여다볼 수 있습니다. 하나는 $A = I$인 원소만 골라내는 것입니다. 무늬를 돌리지 않고 밀기만 해서 포개는 방법들이고, 그 벡터를 모은 것이 $L_G$입니다. 다른 하나는 $b$를 잊고 $A$만 적는 것입니다. 무늬를 포갤 때 어느 쪽으로 돌거나 뒤집는지만 기록한 것이 점군 $P_G$입니다. 여행 기록에 비유하면 $L_G$는 방향을 바꾸지 않은 이동만 추린 것이고, $P_G$는 도착했을 때 바라보는 방향만 추린 것입니다.

두 쪽은 따로 놀지 않습니다. 무늬를 $x$만큼 밀어도 그대로이고 $A$로 돌려도(필요하면 조금 밀어서) 그대로이면, $Ax$만큼 밀어도 그대로입니다. 이것이 (2)이고, 평행이동이 충분히 많으면 점군이 유한할 수밖에 없는 까닭입니다. 격자의 짧은 벡터는 몇 개뿐인데, 점군의 행렬은 그 몇 개를 서로 바꿀 뿐이기 때문입니다.

점군은 $G$의 부분군이 아닐 수 있습니다. $A \in P_G$라는 것은 어떤 $a$를 붙인 $(A, a)$가 $G$에 있다는 말이지 $(A, 0)$이 $G$에 있다는 말이 아닙니다. (5)는 그런 $a$가 얼마나 여러 가지인지를 말합니다. 하나를 알면 나머지는 $L_G$만큼 옮긴 것이 전부입니다.

## 증명

:::idea
$\operatorname{lin}$을 $G$로 제한한 준동형의 핵이 $T_G$이다. (2)는 평행이동의 켤레의 식이고, 유한성은 격자의 $\mathbb{Z}$-기저를 품는 공 안의 격자점이 유한 개라는 데서 나온다.
:::

:::hint[(4)의 (i)]
$A \in \operatorname{O}_L$은 $\mathbb{Z}$-기저의 상으로 정해진다. 상은 어떤 유한집합 안에 있는가?
:::

:::hint[(7)]
직교행렬 부분이 $A$인 원소를 하나 알면 나머지는 (5)로 알 수 있다.
:::

:::proof
$\lambda : G \to \operatorname{O}(n)$을 $\operatorname{lin}$의 제한이라 하자. 이것은 준동형이고([[euclidean-group|유클리드 군]]의 (2)) 그 상이 $P_G$이므로 $P_G$는 $\operatorname{O}(n)$의 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)).

**1의 증명.** $\lambda$의 핵은 $G$에 드는 평행이동 전체, 곧 $T_G$이므로 $T_G$는 $G$의 정규부분군이다([[normal-subgroup|정규부분군]]의 (4)). $b$를 $(I, b)$로 보내는 동형사상([[euclidean-group|유클리드 군]]의 (2))에서 $L_G$는 $T_G$와 대응하므로 $L_G$는 부분군이고 $L_G \cong T_G$이다. $G$가 이산이면 $T_G$도 이산이고, 따라서 $L_G$는 $\mathbb{R}^n$의 이산 부분군이다([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (3), (5)). [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (3)에 의해 $L_G$에는 길이가 $n$ 이하인 $\mathbb{Z}$-기저가 있고 모든 $\mathbb{Z}$-기저는 일차독립이다. $V$가 $L_G$의 한 $\mathbb{Z}$-기저의 생성이면 $V$는 $L_G$의 생성이고, 같은 항목의 (2)의 (ii)에 의해 $L_G$의 모든 $\mathbb{Z}$-기저의 길이는 $\dim V$이다. $L_G = \{0\}$이면 $V = \{0\}$이고, $L_G \ne \{0\}$이면 $\dim V \ge 1$이다.

**2의 증명.** $A = \operatorname{lin}(g)$, $g = (A, a) \in G$이고 $x \in L_G$라 하자. $g(I, x)g^{-1} = (I, Ax)$는 $G$의 원소이므로([[euclidean-group|유클리드 군]]의 (3)) $Ax \in L_G$이다. 곧 $AL_G \subseteq L_G$이다. $A^{-1} \in P_G$에도 같은 것을 쓰면 $A^{-1}L_G \subseteq L_G$이고, $A$를 곱하면 $L_G \subseteq AL_G$이다.

**3의 증명.** $\lambda : G \to P_G$는 핵이 $T_G$인 전사 준동형이므로 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 첫 문장이 나온다. 지표는 $G/T_G$의 원소의 개수이므로 둘째 문장이 나온다. $L_G = \{0\}$이면 $\lambda$의 핵은 항등함수뿐이므로 $\lambda$는 단사이다.

**4의 증명.** (i) $b_1, \dots, b_n$이 $L$의 $\mathbb{Z}$-기저이고 $R$이 $\lVert b_1 \rVert, \dots, \lVert b_n \rVert$보다 작지 않은 실수라 하자. $X = \{x \in L : \lVert x \rVert \le R\}$은 유한집합이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (3)). $A \in \operatorname{O}(n)$이고 $AL \subseteq L$이면 $\lVert Ab_k \rVert = \lVert b_k \rVert$이므로 $Ab_1, \dots, Ab_n$은 $X$의 원소의 열이다. $b_1, \dots, b_n$은 $\mathbb{R}^n$의 기저이므로 $A$는 이 열로 정해진다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (1)). $X$의 원소의 길이 $n$인 열은 유한 개이므로([[number-of-functions|함수의 개수]]의 (3)) $H = \{A \in \operatorname{O}(n) : AL \subseteq L\}$은 유한집합이다. $I \in H$이고 $H$는 곱에 닫혀 있다. $A \in H$이면 $A$의 거듭제곱이 모두 유한집합 $H$에 들므로 $j < k$인 자연수 $j$, $k$에서 $A^j = A^k$이고, $m = k - j$이면 $A^m = I$이다. 그러면 $A^{-1} = A^{m-1} \in H$($m = 1$이면 $A = I$)이고 $L = A(A^{-1}L) \subseteq AL$이므로 $AL = L$이다. 따라서 $H = \operatorname{O}_L$이고 $\operatorname{O}_L$은 부분군이다. $L$은 덧셈군의 부분군이므로 $-L = L$이다.

(ii) $S$는 가역이므로 $SL$은 격자이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (4)). $A \in \operatorname{O}(n)$이라 하자. $c$배는 행렬의 곱과 교환되므로 $ASL = SL$은 $AQL = QL$, 곧 $(Q^{-1}AQ)L = L$과 같은 말이다. 따라서 $A \in \operatorname{O}_{SL}$인 것은 정확히 $Q^{-1}AQ \in \operatorname{O}_L$일 때이다.

(iii) $(A, b)$가 $L$을 $L$ 위로 보낸다고 하자. $0 \in L$의 상이 $b$이므로 $b \in L$이고, $AL = L - b = L$이므로 $A \in \operatorname{O}_L$이다. 거꾸로 $A \in \operatorname{O}_L$이고 $b \in L$이면 $AL + b = L + b = L$이다. 평행이동 벡터의 군과 점군은 이 식에서 읽을 수 있다.

(iv) (1)에 의해 $L_G$는 이산 부분군이고 길이가 $n$인 일차독립인 $\mathbb{Z}$-기저를 갖는다. 이것은 $L_G$의 원소로 된 $\mathbb{R}^n$의 기저이므로 $L_G$는 격자이다([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (4)). (2)에 의해 $P_G \subseteq \operatorname{O}_{L_G}$이고, 유한집합의 부분집합은 유한집합이다.

**5의 증명.** $(A, a')(A, a)^{-1} = (A, a')(A^{-1}, -A^{-1}a) = (I, a' - a)$이다. $(A, a) \in G$이므로 $(A, a') \in G$인 것은 정확히 이 곱이 $G$에 들 때, 곧 $a' - a \in L_G$일 때이다.

**6의 증명.** $\psi^{-1}(x) = S^{-1}(x - s)$이므로 상은 $S(AS^{-1}(x - s) + a) + s$이고, 전개하면 첫 식이다. $G' = \psi G \psi^{-1} \subseteq \operatorname{E}(n)$이라 하자. 첫 식에서 $G'$의 원소의 직교행렬 부분은 $SAS^{-1}$($A \in P_G$)이므로 $P_{G'} = SP_GS^{-1}$이다. $SAS^{-1} = I$인 것은 정확히 $A = I$일 때이고, 그때 첫 식은 $x + Sa$이다. 따라서 $L_{G'} = \{Sa : (I, a) \in G\} = SL_G$이다. $\psi \in \operatorname{E}(n)$이면 $\psi G\psi^{-1} \subseteq \operatorname{E}(n)$이고, $\psi(x) = rx$이면 $S = rI$, $s = 0$이어서 첫 식이 $Ax + ra$이므로 역시 그렇다.

**7의 증명.** $D$가 유계이고 $Z = \{g \in G : g(0) \in D\}$라 하자. $P_G$가 유한집합이므로 $A \in P_G$마다 $Z_A = \{g \in Z : \operatorname{lin}(g) = A\}$가 유한집합임을 보이면 된다([[counting-by-fibres|섬유로 나누어 세기]]의 (2)). $Z_A$가 공집합이 아니면 $(A, a) \in Z_A$를 하나 잡는다. (5)에 의해 $Z_A$의 원소는 $l \in L_G$이고 $a + l \in D$인 $l$에 대한 $(A, a + l)$이다. $\{x - a : x \in D\}$는 유계이고 $L_G$는 이산 부분군이므로 그런 $l$은 유한 개이다.

**8의 증명.** $G^{+} = G \cap \operatorname{E}^{+}(n)$은 정규부분군이다([[euclidean-group|유클리드 군]]의 (6)과 [[normal-subgroup|정규부분군]]의 (6)). $G^{+} \ne G$이면 $\det \operatorname{lin}(h) = -1$인 $h \in G$가 있다. $g \in G$이고 $g \notin G^{+}$이면 $\det \operatorname{lin}(h^{-1}g) = 1$이므로 $g \in hG^{+}$이다. 따라서 왼쪽 잉여류는 $G^{+}$와 $hG^{+}$ 둘이다. 평행이동의 직교행렬 부분은 행렬식이 $1$인 $I$이므로 $L_{G^{+}} = L_G$이고, $P_{G^{+}}$의 식은 정의에서 나온다.
:::

## 예시와 반례

:::example[뒤집으며 나아가는 운동의 군]
$M = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 하고 $g = (M, (\tfrac{1}{2}, 0))$, $t = (I, (0, 1))$이라 합시다. $g$는 첫째 축에 비추면서 반 칸 나아가는 미끄럼 반사이고 $g^2 = (I, (1, 0))$입니다.
$$
\begin{aligned}
G = {}&\{(I, (k, l)) : k, l \in \mathbb{Z}\} \\
&\cup \{(M, (k + \tfrac{1}{2}, l)) : k, l \in \mathbb{Z}\}
\end{aligned}
$$
은 곱과 역원에 닫혀 있는 부분군이고 $L_G = \mathbb{Z}^2$, $P_G = \{I, M\}$입니다. (7)에 의해 이산입니다. $(M, 0)$은 $G$의 원소가 아닙니다. 점군에는 반사행렬이 있지만 $G$에는 반사가 하나도 없습니다.
:::

:::example[나아가면서 도는 운동의 군]
$\operatorname{E}(3)$에서 $g = (\operatorname{Rot}(e_3, 2\pi\sqrt{2}), e_3)$이라 합시다. $g^k$는 축이 $e_3$이고 각이 $2\pi k\sqrt{2}$인 [[rotation-about-an-axis|회전]]을 한 뒤 $ke_3$만큼 나아가는 운동입니다. $g^k(0) = ke_3$이므로 $\{g^k : k \in \mathbb{Z}\}$는 이산입니다. $k \ne 0$이면 $k\sqrt{2}$가 정수가 아니므로([[sqrt2-is-irrational|√2 는 무리수]]) $g^k$의 직교행렬 부분은 $I$가 아닙니다. 따라서 평행이동 계수는 $0$이고, (3)에 의해 점군은 이 무한군과 동형입니다. 이산군의 점군이 늘 유한한 것은 아닙니다.
:::

:::counterexample[격자를 보존하는 가역행렬은 유한 개가 아니다]
(4)의 (i)에서 직교행렬이라는 조건을 빼면 결론이 달라집니다. $S_k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$($k \in \mathbb{Z}$)은 모두 $S_k\mathbb{Z}^2 = \mathbb{Z}^2$인 가역행렬이고 무한히 많습니다. $S_ke_2 = (k, 1)$의 길이가 $k$와 함께 커지므로, 짧은 격자점 몇 개로 묶어 셀 수 없습니다.
:::

## 확인 질문

:::check[$L_G = \{0\}$이고 $P_G = \{I\}$인 $G$는 무엇인가?]
항등함수만의 군입니다. (3)에 의해 $G \cong P_G$이고 $P_G$의 원소는 하나뿐입니다.
:::

:::check[$(A, a)$와 $(A, a')$이 모두 $G$에 있으면 $a = a'$인가?]
그렇다고 할 수 없습니다. (5)에 의해 $a' - a$는 $L_G$의 아무 원소나 될 수 있습니다. $L_G = \{0\}$일 때만 언제나 $a = a'$입니다.
:::
