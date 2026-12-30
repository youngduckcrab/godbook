---
title: 법 2 차수
title_en: "Degree Modulo 2"
aliases: ["법 2 사상도", "역상의 개수의 짝홀", "mod 2 degree", "degree modulo 2"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "55M25"]
level: undergrad
summary: "차원이 같은 콤팩트 다양체에서 연결 다양체로 가는 매끄러운 사상에서, 정칙값의 역상의 개수가 짝수인지 홀수인지는 정칙값을 고르는 데 따르지 않고 매끄러운 호모토피로도 바뀌지 않는다. 이 짝홀을 법 2 차수라 하고, 합성에서 곱해진다는 것과 전사가 아니면 0 이라는 것을 증명한다."
requires: [smooth-manifold-in-rn, manifold-with-boundary, regular-value-of-a-smooth-map, smooth-homotopy, compact-space, connected-space, number-of-elements-is-unique, congruence-modulo-n, even-and-odd, homotopy-of-maps, smooth-map-on-a-subset, local-parametrization-of-a-manifold, preimage-of-a-regular-value, preimage-in-a-manifold-with-boundary, derivative-of-a-map-between-manifolds, sard-theorem-for-manifolds, boundary-points-of-a-one-manifold, homogeneity-of-manifolds, counting-preimages-of-regular-values, closed-subset-of-compact, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, rn-identifications-and-concatenation, unit-sphere-in-rn, smooth-manifold-examples, sphere-is-simply-connected, power-of-a-complex-number, plane-and-complex-plane, injective-iff-surjective-equal-dimension]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.5, p. 218–219"
    checked: original
    note: "출처는 보르디즘을 써서 계수환 ℤ 나 ℤ/2ℤ 의 차수를 정의하고, 계수환이 ℤ/2ℤ 이면 차수가 정칙값의 역상의 개수를 2 로 나눈 나머지라는 것, 전사가 아니면 0 이라는 것, 합성에서 곱해진다는 것, 호모토피로 바뀌지 않는다는 것, 미분동형이면 1 이나 −1 이라는 것, 정의역이 연결이 아니면 성분의 차수를 더한다는 것을 적는다. 이 항목의 (4)–(8)은 이 성질들에 해당하고, 증명은 보르디즘 없이 역상의 점을 세어 한다. 예시 '원을 k 번 도는 사상'은 p. 219 에서 정수 계수의 차수가 r 라고 하는 사상 z → zʳ 과 같다."
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.5, Proposition 2.5.2, p. 28"
    checked: original
    note: "출처는 콤팩트 다양체에서 온 사상과 부분다양체의 법 2 교차수를 정의하고, 호모토피의 역상인 1차원 다양체의 경계점이 짝수 개라는 것으로 그것이 호모토피로 바뀌지 않음을 보인다. (1)과 (2)의 증명은 이 생각을 부분다양체가 한 점인 경우에 쓴 것이다. (1)은 역상이 콤팩트라는 것만 가정하고, 그 때문에 콤팩트 집합으로 잘라내는 단계가 더 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이고, 경계가 있는 다양체와 $\operatorname{bdry} W$는 [[manifold-with-boundary|경계가 있는 다양체]], 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 매끄러운 호모토피와 $Z_M$은 [[smooth-homotopy|매끄러운 호모토피]]의 것이다. 콤팩트는 [[compact-space|콤팩트 공간]], 연결은 [[connected-space|연결공간]], $\mathbb{S}^m$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $m$은 $0$ 이상인 정수이다. 유한집합 $A$의 [[number-of-elements-is-unique|원소의 개수]]를 $\#A$로 쓴다. 정수 $a$, $b$에 대하여 $a \equiv b \pmod 2$는 [[congruence-modulo-n|합동]]의 뜻, 곧 $a - b$가 [[even-and-odd|짝수]]라는 뜻이다.

1. (경계에서 세기) $W$가 어떤 $\mathbb{R}^N$ 안의 경계가 있는 $m + 1$차원 다양체이고 $P$가 $m$차원 다양체이며 $F : W \to P$가 매끄럽다고 하자. $y \in P$가 $F|_{\operatorname{bdry} W}$의 정칙값이고 $F^{-1}(y)$가 콤팩트이면, $\{x \in \operatorname{bdry} W : F(x) = y\}$는 유한집합이고 그 원소의 개수는 짝수이다. $y$가 $F$의 정칙값일 필요는 없고, $W$가 콤팩트일 필요도 없다.
2. (호모토피와 개수) $M$과 $P$가 $m$차원 다양체이고 $F : Z_M \to P$가 매끄러운 $f : M \to P$에서 $g : M \to P$로의 매끄러운 호모토피라 하자. $y \in P$가 $f$와 $g$ 모두의 정칙값이고 $F^{-1}(y)$가 콤팩트이면 $f^{-1}(y)$와 $g^{-1}(y)$는 유한집합이고
   $$
   \#f^{-1}(y) \equiv \#g^{-1}(y) \pmod 2
   $$
   이다. $M$이 콤팩트이면 $F^{-1}(y)$는 늘 콤팩트이다.

아래에서 $M$은 콤팩트 $m$차원 다양체이고 $P$는 공집합이 아닌 연결 $m$차원 다양체이며 $f : M \to P$는 매끄럽다. $M$은 연결이 아니어도 되고 공집합이어도 된다.

3. (정칙값에 따르지 않는다) $f$의 정칙값이 있고, $y$와 $z$가 $f$의 정칙값이면 $\#f^{-1}(y) \equiv \#f^{-1}(z) \pmod 2$이다.

**법 2 차수.** $f$의 정칙값 $y$를 잡아 $\#f^{-1}(y)$가 짝수이면 $\deg_2 f = 0$, 홀수이면 $\deg_2 f = 1$로 정한다. (3)에 의해 이 정수는 $y$를 고르는 데 따르지 않는다. $\deg_2 f$를 $f$의 **법 2 차수**(degree modulo 2)라 한다.

4. (호모토피 불변) $g : M \to P$가 $f$와 매끄럽게 호모토픽이면 $\deg_2 f = \deg_2 g$이다. $m \ge 1$이고 $P = \mathbb{S}^m$이면, 매끄러운 $f, g : M \to \mathbb{S}^m$이 연속함수로서 [[homotopy-of-maps|호모토픽]]이기만 해도 $\deg_2 f = \deg_2 g$이다.
5. (차수가 $0$인 경우) $f$가 전사가 아니면 $\deg_2 f = 0$이다. 특히 $M = \emptyset$이거나 $P$가 콤팩트가 아니면 $\deg_2 f = 0$이다. $m \ge 1$이고 $f$가 상수 사상이면 $\deg_2 f = 0$이다.
6. (합성은 곱) $P$가 콤팩트이고 $Q$가 공집합이 아닌 연결 $m$차원 다양체이며 $g : P \to Q$가 매끄러우면 $\deg_2(g \circ f) = \deg_2 g \cdot \deg_2 f$이다.
7. (미분동형)
   - (i) $f$가 매끄러운 미분동형이면 $\deg_2 f = 1$이다.
   - (ii) $M'$이 다양체이고 $h : M' \to M$이 매끄러운 미분동형이면 $\deg_2(f \circ h) = \deg_2 f$이다.
   - (iii) $m \ge 1$이고 $M$이 연결이며 공집합이 아니면, $M$의 항등사상은 어떤 상수 사상 $M \to M$과도 매끄럽게 호모토픽이 아니다.
8. (나누어 세기) $r$가 자연수이고 $M_1, \dots, M_r$가 서로 만나지 않고 $M$에서 열린집합이며 $M = M_1 \cup \cdots \cup M_r$라 하자. 그러면 각 $M_i$는 콤팩트 $m$차원 다양체이고
   $$
   \begin{aligned}
   \deg_2 f \equiv{} &\deg_2(f|_{M_1}) + \cdots \\
   &+ \deg_2(f|_{M_r}) \\
   &\pmod 2
   \end{aligned}
   $$
   이다.
:::

:::english
Let $m \ge 0$. For a finite set $A$ write $\#A$ for its number of elements; $a \equiv b \pmod 2$ means that $a - b$ is even.

1. Let $W$ be an $(m+1)$-dimensional manifold with boundary in some $\mathbb{R}^N$, $P$ an $m$-dimensional manifold and $F : W \to P$ smooth. If $y \in P$ is a regular value of $F|_{\operatorname{bdry} W}$ and $F^{-1}(y)$ is compact, then $\{x \in \operatorname{bdry} W : F(x) = y\}$ is finite with an even number of elements. Neither regularity of $y$ for $F$ nor compactness of $W$ is required.
2. Let $M$ and $P$ be $m$-dimensional manifolds and $F : Z_M \to P$ a smooth homotopy from a smooth $f : M \to P$ to a smooth $g : M \to P$. If $y \in P$ is a regular value of both $f$ and $g$ and $F^{-1}(y)$ is compact, then $f^{-1}(y)$ and $g^{-1}(y)$ are finite and $\#f^{-1}(y) \equiv \#g^{-1}(y) \pmod 2$. If $M$ is compact, then $F^{-1}(y)$ is always compact.

From now on $M$ is a compact $m$-dimensional manifold, $P$ is a nonempty connected $m$-dimensional manifold and $f : M \to P$ is smooth. $M$ need not be connected and may be empty.

3. $f$ has a regular value, and if $y$ and $z$ are regular values of $f$, then $\#f^{-1}(y) \equiv \#f^{-1}(z) \pmod 2$.

**Degree modulo 2.** Choose a regular value $y$ of $f$ and put $\deg_2 f = 0$ if $\#f^{-1}(y)$ is even, $\deg_2 f = 1$ if it is odd. By 3 this integer does not depend on the choice of $y$.

4. If $g : M \to P$ is smoothly homotopic to $f$, then $\deg_2 f = \deg_2 g$. If $m \ge 1$ and $P = \mathbb{S}^m$, then $\deg_2 f = \deg_2 g$ already when the smooth maps $f, g : M \to \mathbb{S}^m$ are homotopic as continuous maps.
5. If $f$ is not surjective, then $\deg_2 f = 0$. In particular $\deg_2 f = 0$ if $M = \emptyset$ or $P$ is not compact. If $m \ge 1$ and $f$ is constant, then $\deg_2 f = 0$.
6. If $P$ is compact, $Q$ is a nonempty connected $m$-dimensional manifold and $g : P \to Q$ is smooth, then $\deg_2(g \circ f) = \deg_2 g \cdot \deg_2 f$.
7. (i) If $f$ is a smooth diffeomorphism, then $\deg_2 f = 1$. (ii) If $M'$ is a manifold and $h : M' \to M$ is a smooth diffeomorphism, then $\deg_2(f \circ h) = \deg_2 f$. (iii) If $m \ge 1$ and $M$ is connected and nonempty, then the identity map of $M$ is not smoothly homotopic to any constant map $M \to M$.
8. Let $M = M_1 \cup \cdots \cup M_r$ with $r \ge 1$ and $M_1, \dots, M_r$ pairwise disjoint and open in $M$. Then each $M_i$ is a compact $m$-dimensional manifold and $\deg_2 f \equiv \deg_2(f|_{M_1}) + \cdots + \deg_2(f|_{M_r}) \pmod 2$.
:::

## 직관

평평한 종이띠를 원 모양의 고리에 감는다고 합시다. 띠를 도중에 접었다 폈다 하면 고리의 어떤 점 위에는 띠가 한 겹, 어떤 점 위에는 세 겹 놓일 수 있습니다. 접힌 자리를 지날 때 겹의 수는 둘씩 늘거나 줄기 때문에, 겹의 수가 홀수인지 짝수인지는 어느 점에서 세어도 같습니다. 이 짝홀이 법 2 차수입니다.

왜 둘씩 변하는지는 (1)이 설명합니다. 띠를 움직이는 영화에서 한 점 $y$ 위에 놓이는 점들을 시각마다 따라가면 끈 몇 가닥이 됩니다. 끈의 끝은 영화의 처음과 마지막에만 있고, 끈마다 끝이 둘입니다. 그래서 처음의 점의 수와 마지막의 점의 수를 더하면 짝수입니다.

(1)에서 $W$ 전체가 콤팩트일 필요는 없습니다. $y$ 위에 놓이는 점들만 콤팩트 집합을 이루면, 끈이 끝없이 달아나 끝을 잃는 일이 없습니다.

그래프의 꼭짓점의 차수나 다항식의 차수와는 이름만 같습니다. 그래서 기호에 늘 아래첨자 $2$를 붙여 $\deg_2$로 씁니다.

## 증명

:::idea
(1)은 $y$를 가까운 값 $y'$으로 바꾸어 $F$와 경계로의 제한 모두의 정칙값으로 만든다. 그러면 역상은 콤팩트 $1$차원 다양체이고 경계점이 짝수 개이다. $y'$이 가까우면 경계의 역상의 개수는 변하지 않는다. (2)는 (1)을 $Z_M$에 쓴 것이다. (3)은 $y$를 $z$로 옮기는 미분동형을 뒤에 합성하고, 그것이 항등사상과 매끄럽게 호모토픽이라는 것을 쓴다.
:::

:::hint
$x_1, \dots, x_q$가 $y$로 가는 경계점이고 각각의 근방 $U_i$에서 $F|_{\operatorname{bdry} W}$가 미분동형이라 하자. $y$에 가까운 $y'$으로 가는 경계점이 $U_i$들 밖에 생기지 않게 하려면 어떤 콤팩트 집합의 상을 피해야 하는가?
:::

:::hint
$h_1$이 $y$를 $z$로 옮기는 미분동형이면 $(h_1 \circ f)^{-1}(z)$는 어떤 집합인가?
:::

:::proof
**(1).** $B = \operatorname{bdry} W$, $K = F^{-1}(y)$로 쓴다. $B$는 $m$차원 다양체이고 $W$에서 닫혀 있다([[manifold-with-boundary|경계가 있는 다양체]]의 (2)의 (i)).

*콤팩트 집합으로 둘러싸기.* $W$의 모든 점 $p$는 $W$의 콤팩트 부분집합에 포함되는, $W$에서 열린 근방을 갖는다. $p \notin B$이면 $m + 1$차원 다양체 $W - B$의 국소 매개화 $\psi : B(0, 1) \to W - B$로서 $\psi(0) = p$인 것을 잡아([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)) $\psi(B(0, 1/2)) \subseteq \psi(C(0, 1/2))$을 쓰면 된다. $0$은 $\mathbb{R}^{m+1}$의 영벡터이다. $p \in B$이면 $p$ 근방의 늘린 매개화 $\psi$를 잡고(경계가 있는 다양체의 (3)) $B(0, 1/2)$과 $C(0, 1/2)$에서 $u_1 \ge 0$인 부분의 상을 쓰면 된다. $K$는 콤팩트이므로 이런 근방 유한 개로 덮인다([[compact-space|콤팩트 공간]]의 (3)). 그 합집합을 $O$, 그것들을 포함하는 콤팩트 부분집합 유한 개의 합집합을 $L$이라 하면 $O$는 $W$에서 열려 있고 $L$은 콤팩트이며(콤팩트 공간의 (6))
$$
K \subseteq O \subseteq L \subseteq W
$$
이다.

*경계의 역상.* $B \cap K = \{x \in B : F(x) = y\}$는 콤팩트 집합 $K$의 닫힌 부분집합이므로 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)), [[preimage-of-a-regular-value|정칙값의 역상]]의 (2)에 의해 $0$차원 다양체이다. 따라서 유한집합이다([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)). 그 원소를 $x_1, \dots, x_q$라 하자($q = 0$일 수 있다). 각 $x_i$에서 $F|_B$의 미분은 차원이 같은 두 공간 사이의 전사인 선형사상이므로 동형사상이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)에 의해 $x_i$를 품고 $B$에서 열려 있으며 $O$에 포함되는 $U_i$가 있어 $F(U_i)$는 $P$에서 열려 있고 $F : U_i \to F(U_i)$는 전단사이다. $x_i$들을 중심으로 하고 서로 만나지 않는 공 안에서 잡아 $U_i$들도 서로 만나지 않게 한다.

*가까운 값으로 바꾸기.* $L - O$와 $(B \cap L) - (U_1 \cup \cdots \cup U_q)$는 $L$에서 닫혀 있으므로 콤팩트이고, 어느 것도 $y$로 가는 점을 갖지 않는다. 두 집합의 상은 콤팩트이므로 $P$에서 닫혀 있다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). $P$와 $F(U_1), \dots, F(U_q)$의 교집합에서 이 두 상을 뺀 집합을 $V$라 하면, $V$는 $y$를 품고 $P$에서 열려 있다.

$O$는 $W$에서 열려 있으므로 경계가 있는 $m + 1$차원 다양체이고 $\operatorname{bdry} O = O \cap B$이다(경계가 있는 다양체의 (2)의 (ii)). [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $F|_O$와 $F|_{O \cap B}$ 모두의 정칙값인 $y' \in V$가 있다. $S = \{x \in O : F(x) = y'\}$이라 하면 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 (2)에 의해 $S$는 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} S = S \cap B$이다. $y' \notin F(L - O)$이므로 $S = \{x \in L : F(x) = y'\}$이고, 이것은 $L$의 닫힌 부분집합이므로 콤팩트이다. $x \in S \cap B$이면 $x \in B \cap L$이고 $F(x) = y' \in V$이므로 $x$는 어떤 $U_i$에 든다. 거꾸로 각 $U_i$에는 $F(x) = y'$인 점이 정확히 하나 있고 $U_i \subseteq O \cap B$이다. 따라서 $\#\operatorname{bdry} S = q$이고, [[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (2)에 의해 $q$는 짝수이다.

**(2).** 경계가 있는 다양체의 (9)의 (iv)에 의해 $Z_M$은 경계가 있는 $m + 1$차원 다양체이고, 그 경계는 $t = 0$인 부분 $M_0$과 $t = 1$인 부분 $M_1$의 합집합이다. $M_0$과 $M_1$은 만나지 않고 경계에서 열려 있다. $x$를 $0_{\mathbb{R}^1} \frown x$로 보내는 $M \to M_0$과 $x$를 $e_1 \frown x$로 보내는 $M \to M_1$은 매끄러운 미분동형이고, $F$와 합성하면 $f$와 $g$이다. 따라서 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (7)에 의해 $y$는 $F|_{M_0}$과 $F|_{M_1}$의 정칙값이고, 곧 $F|_{\operatorname{bdry} Z_M}$의 정칙값이다. (1)에 의해 경계에서 $y$로 가는 점은 유한 개이고 그 개수 $\#f^{-1}(y) + \#g^{-1}(y)$는 짝수이다. 여기서 짝수 $2\#g^{-1}(y)$를 빼면 $\#f^{-1}(y) - \#g^{-1}(y)$도 짝수이다.

$M$이 콤팩트이면 $Z_M$은 콤팩트이고([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)) $F^{-1}(y)$는 그 닫힌 부분집합이므로 콤팩트이다.

**(3).** $P \ne \emptyset$이므로 정칙값은 조밀하다의 (3)에 의해 $f$의 정칙값이 있다. $y$, $z$가 $f$의 정칙값이라 하자. [[homogeneity-of-manifolds|연결 다양체의 동질성]]의 (1)에 의해 $h_1(y) = z$인 매끄러운 미분동형 $h_1 : P \to P$로서 $P$의 항등사상과 매끄럽게 호모토픽인 것이 있다. [[smooth-homotopy|매끄러운 호모토피]]의 (3)과 (2)에 의해 $f$는 $h_1 \circ f$와 매끄럽게 호모토픽이다. 정칙점과 정칙값의 (7)에 의해 $z = h_1(y)$는 $h_1 \circ f$의 정칙값이고, $z$는 $f$의 정칙값이기도 하다. (2)와 $(h_1 \circ f)^{-1}(z) = f^{-1}(y)$에 의해
$$
\begin{aligned}
\#f^{-1}(z) &\equiv \#(h_1 \circ f)^{-1}(z) \\
&= \#f^{-1}(y) \pmod 2
\end{aligned}
$$
이다.

**(4).** 정칙값은 조밀하다의 (5)에 의해 $f$와 $g$ 모두의 정칙값 $y$가 있다. 앞의 주장은 (2)이다. $m \ge 1$이면 $\mathbb{S}^m$은 콤팩트 $m$차원 다양체이고 연결이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1), [[sphere-is-simply-connected|구면의 단일연결]]의 (1)). $f$가 $g$와 호모토픽이면 매끄러운 호모토피의 (5)에 의해 매끄럽게 호모토픽이므로 앞의 경우가 된다.

**(5).** $y \in P - f(M)$이면 $y$는 $f$의 정칙값이고 $\#f^{-1}(y) = 0$이다. $M = \emptyset$이면 $P \ne \emptyset$이므로 $f$는 전사가 아니다. $f(M)$은 콤팩트이므로 $P$가 콤팩트가 아니면 $f$는 전사가 아니다. $m \ge 1$이면 $P$는 공집합이 아닌 $m$차원 다양체이므로 두 점 이상을 갖고, 상수 사상은 전사가 아니다.

**(6).** 정칙값은 조밀하다의 (5)에 의해 $g$와 $g \circ f$ 모두의 정칙값 $z \in Q$가 있다. $g^{-1}(z)$의 원소를 $y_1, \dots, y_r$라 하자([[counting-preimages-of-regular-values|역상의 개수는 국소 상수이다]]의 (1)). $f(x) = y_i$이면 $d_x(g \circ f) = d_{y_i}g \circ d_xf$는 전사이고, $d_{y_i}g$는 차원이 같은 공간 사이의 전사인 선형사상이므로 동형사상이다. 따라서 $d_xf$는 전사이고, 모든 $y_i$는 $f$의 정칙값이다. $(g \circ f)^{-1}(z)$는 서로 만나지 않는 $f^{-1}(y_1), \dots, f^{-1}(y_r)$의 합집합이다. 각 $\#f^{-1}(y_i)$와 $\deg_2 f$의 차는 짝수이고 짝수의 합은 짝수이므로
$$
\#(g \circ f)^{-1}(z) \equiv r \cdot \deg_2 f \pmod 2
$$
이다. $r$와 $\deg_2 g$의 차도 짝수이므로 오른쪽은 $\deg_2 g \cdot \deg_2 f$와 법 $2$로 합동이다. $\deg_2(g \circ f)$와 $\deg_2 g \cdot \deg_2 f$는 모두 $0$이나 $1$이고 차가 짝수이므로 같다.

**(7).** (i) 매끄러운 미분동형의 미분은 동형사상이므로(다양체 사이의 사상의 미분의 (4)) $P$의 모든 점이 정칙값이고 역상은 한 점이다. (ii) $M'$은 $M$과 위상동형이므로 콤팩트이고, 공집합이 아니면 (다양체 사이의 사상의 미분의 (4)에 의해) $m$차원이다. 정칙점과 정칙값의 (7)에 의해 $f$의 정칙값 $y$는 $f \circ h$의 정칙값이고, $h$는 $(f \circ h)^{-1}(y)$에서 $f^{-1}(y)$로의 전단사를 준다. (iii) 항등사상의 법 2 차수는 (i)에 의해 $1$이고 상수 사상의 법 2 차수는 (5)에 의해 $0$이다. (4)에 의해 둘은 매끄럽게 호모토픽이 아니다.

**(8).** $M_i$는 $M$에서 열려 있으므로 $m$차원 다양체이다. 여집합이 나머지 $M_j$들의 합집합이므로 $M_i$는 $M$에서 닫혀 있고, 따라서 콤팩트이다. 정칙값은 조밀하다의 (5)에 의해 $f, f|_{M_1}, \dots, f|_{M_r}$ 모두의 정칙값 $y$가 있다. $f^{-1}(y)$는 서로 만나지 않는 $(f|_{M_i})^{-1}(y)$들의 합집합이므로 개수를 더하면 된다.
:::

## 예시와 반례

:::example[원을 k 번 도는 사상]
$k$가 자연수이고 $\mathbb{S}^1$의 점을 [[plane-and-complex-plane|ℝ² 와 ℂ 의 대응]]으로 절댓값이 $1$인 복소수 $z$로 봅시다. $f(z) = z^k$([[power-of-a-complex-number|복소수의 거듭제곱]])은 매끄러운 사상 $\mathbb{S}^1 \to \mathbb{S}^1$이고, $(\cos\theta, \sin\theta)$를 $(\cos k\theta, \sin k\theta)$로 보냅니다. 이 사상은 원 위를 빠르기 $1$로 가는 점을 빠르기 $k$로 가는 점으로 옮기므로 미분은 어디서나 $0$이 아닙니다. 따라서 모든 점이 정칙값이고, $z^k = 1$의 해가 $k$개이므로 $\deg_2 f$는 $k$가 홀수이면 $1$, 짝수이면 $0$입니다. 법 2 차수는 한 번 도는 것과 세 번 도는 것을 구별하지 못합니다.
:::

:::example[접었다 편 사상]
원 위의 점 $x$를 각 $2x_2$만큼 돌리는 사상 $f : \mathbb{S}^1 \to \mathbb{S}^1$을 봅시다. 각이 $\theta$인 점을 각이 $\theta + 2\sin\theta$인 점으로 보내는 매끄러운 사상입니다. 돌리는 각을 $2tx_2$ ($0 \le t \le 1$)로 바꾸면 항등사상에서 $f$로 가는 매끄러운 호모토피가 되므로 $\deg_2 f = 1$입니다. 각 $\theta + 2\sin\theta$의 도함수는 $1 + 2\cos\theta$이고 $\cos\theta = -\tfrac{1}{2}$인 두 곳에서 $0$이 됩니다. 이 두 곳에서 원이 접힙니다. 각 $\pi$로 가는 $\theta$는 $\theta = \pi$와, $\theta + 2\sin\theta = \pi$의 다른 두 해까지 세 개이고, 각 $0$으로 가는 $\theta$는 $\theta = 0$ 하나뿐입니다. 겹의 수는 $3$과 $1$로 다르지만 둘 다 홀수입니다.
:::

:::counterexample[역상이 콤팩트가 아니면 경계점이 하나일 수 있다]
$W = \{te_1 : 0 \le t < 1\}$이고 $P$가 한 점이면, $W$에서 $P$로 가는 사상 $F$의 역상은 $W$ 전체이고 콤팩트가 아닙니다. 경계점은 $0_{\mathbb{R}^1}$ 하나뿐입니다. 끈의 다른 쪽 끝이 달아난 것이고, (1)의 결론은 성립하지 않습니다.
:::

:::counterexample[과녁이 연결이 아니면 정칙값에 따른다]
$M$이 $\mathbb{S}^1$이고 $P$가 서로 만나지 않는 두 원의 합집합이며, $f$가 $M$을 그 가운데 하나와 미분동형이 되게 보낸다고 합시다. 한 원의 점의 역상은 한 점이고 다른 원의 점의 역상은 공집합입니다. 두 원의 점은 모두 정칙값이지만 짝홀이 다르므로, 법 2 차수를 정할 수 없습니다.
:::

## 확인 질문

:::check[$m = 0$이면 $\deg_2 f$는 무엇인가?]
$P$는 공집합이 아닌 연결 $0$차원 다양체이므로 한 점이고, $M$은 유한집합입니다. 그 한 점은 정칙값이고 역상은 $M$ 전체이므로, $\deg_2 f$는 $M$의 원소의 개수가 홀수이면 $1$, 짝수이면 $0$입니다. (5)와 (7)의 (iii)에서 $m \ge 1$을 가정한 까닭이 여기에 있습니다. $M$도 한 점이면 항등사상은 상수 사상입니다.
:::

:::check[$y$가 $f$의 임계값이면 $\#f^{-1}(y)$의 짝홀로 $\deg_2 f$를 알 수 있는가?]
알 수 없습니다. 위의 접었다 편 사상에서 임계값으로 가는 점은 두 개입니다. 접힌 자리의 점 하나와, 정칙점 하나입니다. 짝수이지만 $\deg_2 f = 1$입니다.
:::
