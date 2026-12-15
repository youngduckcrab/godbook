---
written_by: Claude
status: reviewed
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.7 (p.12) — 문제 'D₄를 2 × 2 행렬로 나타내기'와 같은 발상(D_m 의 2차원 표현을 회전 행렬과 반사 행렬로 준다. 출처의 b 의 행렬은 두 좌표를 맞바꾸는 행렬이고, 이 문제는 대각행렬 diag(1, −1)을 쓴다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Exercise 10.9 (p.47) — 문제 '1차원 표현을 곱한 표현'의 3과 같은 발상(기약 표현에 1차원 표현을 곱해도 기약 표현이다. 출처는 텐서곱 ρ ⊗ τ 로 적는다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 의 증명 (p.37) — 문제 '자명한 표현에서 오는 얽힘 사상'과 같은 사실(Hom_G(ℂ, X) = X^G)을 증명 안에서 쓴다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "14장, Example 14.1 (p.65) — 문제 'D₄의 2차원 표현과 그 제한'의 2와 같은 발상(이면체군의 2차원 기약 표현을 순환 부분군으로 제한한다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "1.6절 Problems, Problem 1.25 (a) (p.11) — 문제 '한 벡터가 전체를 생성하는 정칙 표현'의 배경(기약 표현인 것은 0 이 아닌 모든 벡터가 전체를 생성할 때이다)"
added: 2026-11-26
---

:::exercise[D₄를 2 × 2 행렬로 나타내기]
복소 행렬
$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
을 생각하자.

1. $A, B \in GL_2(\mathbb{C})$이고, 군 $GL_2(\mathbb{C})$에서 $\operatorname{ord}(A) = 4$, $B \notin \langle A \rangle$, $B^2 = I_2$, $BAB^{-1} = A^{-1}$임을 보여라.
2. 1과 [[recognizing-dihedral-group|이면체군의 판정]]의 (3)으로 얻는 준동형 $\varphi : D_4 \to GL_2(\mathbb{C})$에 대하여, $g$에서의 값이 $T_{\varphi(g)}$인 $\rho$로 $(\mathbb{C}^2, \rho)$가 $D_4$의 $2$차원 표현임을 보이고, $0 \le k \le 3$에서 $[\rho(r^k)]$와 $[\rho(r^k s)]$를 모두 적어라.
3. $\rho$가 단사임을 보여라.
:::

:::solution
1. 행렬의 곱으로
   $$
   \begin{gathered}
   A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}, \\
   A^3 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \quad A^4 = I_2
   \end{gathered}
   $$
   이고 $B^2 = I_2$이다. $A A^3 = A^3 A = I_2$이므로 $A$는 가역이고 $A^{-1} = A^3$이며, $B$는 가역이고 $B^{-1} = B$이다. 따라서 $A, B \in GL_2(\mathbb{C})$이다. $A$, $A^2$, $A^3$은 $I_2$와 다르고 $A^4 = I_2$이므로 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\operatorname{ord}(A) = 4$이다. $\langle A \rangle$는 $A$의 거듭제곱 $A^k$($k$는 정수) 전체이고([[cyclic-subgroup|순환 부분군]]), 원소의 위수의 (3)에 의해 $A^k$는 $k$를 $4$로 나눈 나머지 $q$의 $A^q$와 같으므로 $\langle A \rangle = \{I_2, A, A^2, A^3\}$이다. $B$는 $I_2$와 $(2, 2)$ 성분이 다르고 $A$, $A^2$, $A^3$과 $(1, 1)$ 성분이 다르므로 $B \notin \langle A \rangle$이다. 끝으로
   $$
   \begin{aligned}
   BAB^{-1} &= BAB \\
   &= \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix} B \\
   &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \\
   &= A^3 = A^{-1}
   \end{aligned}
   $$
   이다.

2. 1에 의해 $G = GL_2(\mathbb{C})$, $n = 4$, $a = A$, $b = B$가 이면체군의 판정의 (2)–(4)의 조건을 만족하므로, 그 (3)에 의해 모든 정수 $k$에서 $\varphi(r^k) = A^k$, $\varphi(r^k s) = A^k B$인 단사 준동형 $\varphi : D_4 \to GL_2(\mathbb{C})$가 있다. [[representation-of-a-group|군의 표현]]의 (4)를 $R = \varphi$에 쓰면 $(\mathbb{C}^2, \rho)$는 차원이 $2$인 $D_4$의 표현이고 모든 $g$에서 $[\rho(g)] = \varphi(g)$이다. 따라서 $[\rho(r^k)]$는 차례로 $I_2$, $A$, $A^2$, $A^3$(1의 행렬)이고, $[\rho(r^k s)] = A^k B$는 차례로
   $$
   \begin{gathered}
   \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \ \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
   \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}, \ \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}
   \end{gathered}
   $$
   이다. [[dihedral-group|이면체군]]의 (4)에 의해 이 여덟 원소가 $D_4$의 원소 전체이다.

3. $\rho(g) = \rho(h)$이면 $\varphi(g) = [\rho(g)] = [\rho(h)] = \varphi(h)$이고, $\varphi$가 단사이므로 $g = h$이다.
:::

:::exercise[1차원 표현을 곱한 표현]
$G$가 유한군이고 $(V, \rho)$가 $G$의 표현이며 $\lambda : G \to \mathbb{C}^{\times}$가 군 준동형이라 하자. $g \in G$마다 $\rho'(g) = \lambda(g)\,\rho(g)$($L(V, V)$의 스칼라배)로 둔다.

1. $(V, \rho')$이 $G$의 표현임을 보여라.
2. $V$의 부분공간 $W$가 $(V, \rho)$에 대해 $G$-불변인 것은 정확히 $(V, \rho')$에 대해 $G$-불변일 때임을 보여라.
3. $(V, \rho)$가 기약 표현이면 $(V, \rho')$도 기약 표현임을 보여라.
4. $G = S_3$이고 $(V, \rho)$가 부호 표현, $\lambda$가 $\sigma$에서의 값이 $\iota(\operatorname{sgn} \sigma)$인 준동형일 때 $(V, \rho')$은 무엇인가? 이때 $(V, \rho)$와 $(V, \rho')$이 표현으로서 동형이 아님을 보여라.
:::

:::solution
1. $L(V, V)$의 연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 그 (2)의 (ii)에 의해 모든 $g, h \in G$에서
   $$
   \begin{aligned}
   &\rho'(g) \circ \rho'(h) \\
   &\quad = \lambda(g)\lambda(h)\, \rho(g) \circ \rho(h) \\
   &\quad = \lambda(gh)\, \rho(gh) = \rho'(gh)
   \end{aligned}
   $$
   이다. 가운데 등식은 $\lambda$와 $\rho$가 준동형이라는 것이다([[representation-of-a-group|군의 표현]]의 (1)). 특히 $\rho'(g) \circ \rho'(g^{-1}) = \rho'(e) = \lambda(e)\rho(e) = i_V$이고 같은 방법으로 $\rho'(g^{-1}) \circ \rho'(g) = i_V$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $\rho'(g) \in GL(V)$이다. 따라서 $\rho' : G \to GL(V)$는 준동형이고 $(V, \rho')$은 표현이다.

2. $g \in G$, $w \in W$라 하자. $\rho(g)w \in W$이면 $\rho'(g)w = \lambda(g)(\rho(g)w) \in W$이다. 거꾸로 $\rho'(g)w \in W$이면, $\lambda(g) \ne 0$이므로 $\rho(g)w = \lambda(g)^{-1}(\rho'(g)w) \in W$이다. 따라서 [[subrepresentation|부분표현]]의 정의의 두 조건은 같다.

3. 2에 의해 두 표현의 $G$-불변 부분공간은 같다. $(V, \rho)$가 기약 표현이면 $V \ne \{0_V\}$이고 $G$-불변 부분공간은 $\{0_V\}$와 $V$뿐이므로, [[irreducible-representation|기약 표현]]의 정의에 의해 $(V, \rho')$도 기약 표현이다.

4. [[representation-examples|표현의 예]]의 (3)에 의해 $V = \mathbb{C}^1$이고 $\rho(\sigma) = \iota(\operatorname{sgn} \sigma)\,i_{\mathbb{C}^1}$이다. $\operatorname{sgn} \sigma$는 $1$이나 $-1$이므로 $(\operatorname{sgn} \sigma)^2 = 1$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로
   $$
   \rho'(\sigma) = \iota(\operatorname{sgn} \sigma)^2\, i_{\mathbb{C}^1} = i_{\mathbb{C}^1}
   $$
   이다. 곧 $(V, \rho')$은 $\mathbb{C}^1$ 위의 자명한 표현이다. 두 표현은 $1$차원이고, 표현의 예의 (2)의 (ii)가 정하는 준동형은 $\rho$에서 $\sigma$에서의 값이 $\iota(\operatorname{sgn} \sigma)$인 함수, $\rho'$에서 모든 값이 $1$인 함수이다. $S_3 = S_X$이고 $X = \{1, 2, 3\}$에는 서로 다른 두 원소가 있으므로 표현의 예의 (3)에 의해 $\rho(\sigma) = -i_{\mathbb{C}^1}$인 $\sigma$가 있고, 그 $\sigma$에서 두 준동형의 값은 $-1$과 $1$로 다르다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 두 표현은 표현으로서 동형이 아니다.
:::

:::exercise[자명한 표현에서 오는 얽힘 사상]
$G$가 유한군이고 $(V, \rho)$가 $G$의 표현이라 하자. $(\mathbb{C}^1, \tau)$를 $\mathbb{C}^1$ 위의 자명한 표현이라 하고, $(\mathbb{C}^1, \tau)$에서 $(V, \rho)$로의 얽힘 사상 전체의 집합을 이 문제에서 $\mathcal{H}$라 하자. $\mathbb{C}^1$의 표준기저는 $e_1$이다.

1. $T \in \mathcal{H}$이면 $Te_1 \in V^G$임을 보여라.
2. $T$에서의 값이 $Te_1$인 함수 $\Phi : \mathcal{H} \to V^G$가 전단사인 선형사상임을 보여라.
:::

:::solution
[[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (5)에 의해 $\mathbb{C}^1$은 $\mathbb{C}^{\{1\}}$이고 $e_1$은 한 점의 함수이다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (1)에 의해 $\mathcal{H}$는 $L(\mathbb{C}^1, V)$의 부분공간이다.

1. 모든 $g \in G$에서 $\tau(g) = i_{\mathbb{C}^1}$([[representation-examples|표현의 예]]의 (1))이고 $T \circ \tau(g) = \rho(g) \circ T$이므로
   $$
   Te_1 = T(\tau(g)e_1) = \rho(g)(Te_1)
   $$
   이다. 따라서 $Te_1 \in V^G$이다([[subrepresentation|부분표현]]의 정의).

2. *선형.* $L(\mathbb{C}^1, V)$의 연산의 정의에 의해 $(S + T)e_1 = Se_1 + Te_1$이고 $(\alpha T)e_1 = \alpha(Te_1)$이다.

   *단사.* $S, T \in \mathcal{H}$이고 $Se_1 = Te_1$이면, 유한집합 위의 함수 공간의 (6)을 $X = \{1\}$에 쓴 유일성에 의해 $S = T$이다.

   *전사.* $v \in V^G$라 하자. 유한집합 위의 함수 공간의 (6)에 의해 $Te_1 = v$인 선형사상 $T : \mathbb{C}^1 \to V$가 있다. $g \in G$이면 $T \circ \tau(g) = T$와 $\rho(g) \circ T$는 둘 다 $\mathbb{C}^1$에서 $V$로의 선형사상이고, $e_1$에서의 값은 각각 $Te_1 = v$와 $\rho(g)v = v$로 같다. 같은 (6)의 유일성에 의해 $T \circ \tau(g) = \rho(g) \circ T$이다. 따라서 $T \in \mathcal{H}$이고 $\Phi(T) = v$이다.
:::

:::exercise[G-집합 사이의 함수가 주는 얽힘 사상]
$G$가 유한군이고 $X$, $Y$가 $G$가 작용하는 유한집합이며, 함수 $\varphi : X \to Y$가 모든 $g \in G$와 $x \in X$에서 $\varphi(g \cdot x) = g \cdot \varphi(x)$를 만족한다고 하자. 순열 표현을 $(\mathbb{C}^X, \rho_X)$, $(\mathbb{C}^Y, \rho_Y)$로 쓴다.

1. 모든 $x \in X$에서 $Te_x = e_{\varphi(x)}$인 선형사상 $T : \mathbb{C}^X \to \mathbb{C}^Y$가 정확히 하나 있고, $T$가 $(\mathbb{C}^X, \rho_X)$에서 $(\mathbb{C}^Y, \rho_Y)$로의 얽힘 사상임을 보여라.
2. $\varphi$가 전사이면 $T$도 전사이고, $\operatorname{Ker} T$는 차원이 $|X| - |Y|$인 $G$-불변 부분공간임을 보여라.
3. $H$가 $G$의 부분군일 때, 정칙 표현에서 잉여류 위의 왼쪽 곱 작용의 순열 표현 $(\mathbb{C}^{G/H}, \rho_{G/H})$로 가는 전사인 얽힘 사상이 있음을 보여라.
:::

:::solution
1. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)을 $w(x) = e_{\varphi(x)}$에 쓰면 그런 $T$가 정확히 하나 있다. $g \in G$를 고정하자. $T \circ \rho_X(g)$와 $\rho_Y(g) \circ T$는 둘 다 $\mathbb{C}^X$에서 $\mathbb{C}^Y$로의 선형사상이고, [[permutation-representation|순열 표현과 정칙 표현]]의 정의에 의해 $x \in X$에서
   $$
   \begin{aligned}
   &T(\rho_X(g)e_x) = Te_{g \cdot x} \\
   &\quad = e_{\varphi(g \cdot x)} = e_{g \cdot \varphi(x)} \\
   &\quad = \rho_Y(g)e_{\varphi(x)} = \rho_Y(g)(Te_x)
   \end{aligned}
   $$
   이다. 같은 (6)의 유일성에 의해 $T \circ \rho_X(g) = \rho_Y(g) \circ T$이다.

2. $y \in Y$이면 $\varphi(x) = y$인 $x$가 있고 $e_y = Te_x \in \operatorname{Ran} T$이다. $f \in \mathbb{C}^Y$이면 유한집합 위의 함수 공간의 (3)에 의해 $f = \sum_{y \in Y} f(y)e_y$이고, $\operatorname{Ran} T$는 부분공간이므로 이 일차결합을 품는다. 따라서 $T$는 전사이다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)에 의해 $\operatorname{Ker} T$는 $G$-불변이다. 유한집합 위의 함수 공간의 (4)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^X = |X|$, $\dim_{\mathbb{C}} \mathbb{C}^Y = |Y|$이고, $T$가 전사이므로 $\operatorname{rank} T = |Y|$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)에 의해 $\dim_{\mathbb{C}} \operatorname{Ker} T = |X| - |Y|$이다.

3. $X = G$에 왼쪽 곱 작용, $Y = G/H$에 잉여류 위의 왼쪽 곱 작용([[group-action-examples|군의 작용의 예]]의 (3), (5))을 주고 $\varphi(x) = xH$라 하자. 그 (5)에 의해 $\varphi(g \cdot x) = (gx)H = g \cdot (xH) = g \cdot \varphi(x)$이고, $C \in G/H$이면 $C = aH = \varphi(a)$인 $a$가 있으므로 $\varphi$는 전사이다. 순열 표현과 정칙 표현의 (5)에 의해 $X = G$ 위의 왼쪽 곱 작용의 순열 표현은 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$이므로, 1, 2에 의해 원하는 얽힘 사상이 있다.
:::

:::exercise[D₄의 2차원 표현과 그 제한]
$(\mathbb{C}^2, \rho)$를 문제 1의 $D_4$의 표현이라 하자.

1. $v \ne 0$인 모든 $v \in \mathbb{C}^2$에서 $W_v = \mathbb{C}^2$임을 보이고, $(\mathbb{C}^2, \rho)$가 기약 표현임을 보여라.
2. 부분군 $K = \langle r \rangle$으로 제한한 표현 $(\mathbb{C}^2, \rho|_K)$는 기약 표현이 아님을 보여라.
3. 모든 $g \in D_4$에서 $\rho(g)$가 고유벡터를 가짐을 보여라. 이것이 1과 함께 [[irreducible-representation|기약 표현]]의 (6)에 대해 무엇을 말해 주는가?
:::

:::solution
문제 1에서 $[\rho(r)] = A$, $[\rho(s)] = B$이므로 $\rho(r)x = Ax$, $\rho(s)x = Bx$이다.

1. $v = (x, y) \ne 0$이라 하자. [[subrepresentation|부분표현]]의 (8)의 (ii)에 의해 $W_v$는 $v$를 품는 $G$-불변 부분공간이다. 따라서 $Bv = (x, -y)$도 $W_v$에 들고, 부분공간이므로
   $$
   \begin{aligned}
   v + Bv &= (2x, 0), \\
   v - Bv &= (0, 2y)
   \end{aligned}
   $$
   도 $W_v$에 든다. $x \ne 0$이면 $e_1 = (2x)^{-1}(2x, 0) \in W_v$이고 $Ae_1 = e_2 \in W_v$이다. $x = 0$이면 $y \ne 0$이므로 $e_2 \in W_v$이고 $Ae_2 = -e_1$이므로 $e_1 \in W_v$이다. 어느 쪽이든 $e_1, e_2 \in W_v$이므로 $W_v = \mathbb{C}^2$이다. $\mathbb{C}^2 \ne \{0\}$이므로 기약 표현의 (3)에 의해 $(\mathbb{C}^2, \rho)$는 기약 표현이다.

2. [[representation-examples|표현의 예]]의 (5)의 (i)에 의해 $(\mathbb{C}^2, \rho|_K)$는 $K$의 표현이다. $w = (1, -i)$라 하면 $Aw = (i, 1) = i\,w$이므로 $w \ne 0$은 $i$에 속하는 $\rho(r)$의 고유벡터이다. [[dihedral-group|이면체군]]의 (4)에 의해 $K = \{r^0, r^1, r^2, r^3\}$이고, [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(r^k)w = \rho(r)^k w = i^k w$이므로 $w$는 모든 $\rho(r^k)$의 고유벡터이다. $\dim_{\mathbb{C}} \mathbb{C}^2 = 2$이므로 기약 표현의 (6)에 의해 $(\mathbb{C}^2, \rho|_K)$는 기약 표현이 아니다.

3. 회전 $r^k$에서는 2의 $w$가 고유벡터이다. 반사에서는 문제 1의 행렬로
   $$
   \begin{aligned}
   B e_1 &= e_1, \\
   (AB)(1, 1) &= (1, 1), \\
   (A^2 B) e_1 &= -e_1, \\
   (A^3 B)(1, 1) &= -(1, 1)
   \end{aligned}
   $$
   이므로 $\rho(r^k s)$도 고유벡터를 갖는다. 그런데 1에 의해 $(\mathbb{C}^2, \rho)$는 기약 표현이다. 곧 원소마다 고유벡터가 있어도 기약 표현일 수 있고, 기약 표현의 (6)에서 "모든 $\rho(g)$에 공통인 고유벡터"라는 가정을 "원소마다 고유벡터가 있다"로 바꿀 수 없다. 실제로 $B(x, y) = \mu(x, y)$이면 $x = \mu x$, $-y = \mu y$이므로 $\mu = 1$이면 $y = 0$, $\mu \ne 1$이면 $x = 0$이다. 곧 $\rho(s)$의 고유벡터는 $e_1$이나 $e_2$의 $0$이 아닌 스칼라배이고, $Ae_1 = e_2$, $Ae_2 = -e_1$이므로 이것들은 $\rho(r)$의 고유벡터가 아니다.
:::

:::exercise[한 벡터가 전체를 생성하는 정칙 표현]
$G = \mathbb{Z}_3$(덧셈군)의 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$를 생각하자. 곧 $\rho_{\mathrm{reg}}(g)e_x = e_{g + x}$이다.

1. $W_{e_{[0]}} = \mathbb{C}^G$임을 보여라.
2. $W_{u_G}$를 구하고, $(\mathbb{C}^G, \rho_{\mathrm{reg}})$가 기약 표현이 아님을 보여라. 따라서 [[irreducible-representation|기약 표현]]의 (3)에서 "$v \ne 0_V$인 모든 $v$에서 $W_v = V$"를 "$W_v = V$인 $v$가 있다"로 바꿀 수 없다.
3. $v = e_{[0]} - e_{[1]}$이면 $W_v = (\mathbb{C}^G)_0$임을 보여라.
:::

:::solution
1. [[subrepresentation|부분표현]]의 (8)의 (ii)에 의해 $W_{e_{[0]}}$는 $\rho_{\mathrm{reg}}(g)e_{[0]} = e_g$를 모든 $g \in G$에서 품는다. 부분공간이므로 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (3)에 의해 모든 $f = \sum_{g \in G} f(g)e_g$를 품고, $W_{e_{[0]}} = \mathbb{C}^G$이다.

2. [[permutation-representation-splits|순열 표현의 분해]]의 (1)에 의해 $u_G \in (\mathbb{C}^G)^G$이므로 부분표현의 (8)의 (iv)에 의해 $W_{u_G} = \operatorname{span}_{\mathbb{C}}(u_G)$이고, 순열 표현의 분해의 (1)에 의해 그 차원은 $1$이다. $\dim_{\mathbb{C}} \mathbb{C}^G = 3$이므로 $W_{u_G} \ne \mathbb{C}^G$이고, $u_G \ne 0$이다. 기약 표현의 (3)에 의해 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$는 기약 표현이 아니다. 1의 $e_{[0]}$은 $W_v = \mathbb{C}^G$인 $v$이므로, 그런 $v$가 하나 있다는 것만으로는 기약 표현이 되지 않는다.

3. 순열 표현의 분해의 (2)에 의해 $(\mathbb{C}^G)_0$은 $G$-불변이고, $v$의 값의 합은 $1 - 1 = 0$이므로 $v \in (\mathbb{C}^G)_0$이다. 부분표현의 (8)의 (iii)에 의해 $W_v \subseteq (\mathbb{C}^G)_0$이다. 거꾸로 $W_v$는 $v$와 $\rho_{\mathrm{reg}}([1])v = e_{[1]} - e_{[2]}$를 품는다(부분표현의 (8)의 (ii)). $f \in (\mathbb{C}^G)_0$이고 $f([0]) = a$, $f([1]) = b$이면 $f([2]) = -a - b$이므로
   $$
   \begin{aligned}
   &a(e_{[0]} - e_{[1]}) \\
   &\quad + (a + b)(e_{[1]} - e_{[2]}) \\
   &\quad = a e_{[0]} + b e_{[1]} - (a + b) e_{[2]} \\
   &\quad = f
   \end{aligned}
   $$
   이고, $f \in W_v$이다. 따라서 $W_v = (\mathbb{C}^G)_0$이다.
:::
