---
title: S₃ 이 대상인 군의 범주에서 중심은 함자가 아니다
title_en: The Centre Is Not Functorial on a Category of Groups Containing S₃
aliases: [중심은 함자가 아니다, 중심 함자는 없다, 중심과 함자, centre is not a functor, center is not functorial, no centre functor]
kind: theorem
field: category-theory
msc: ["18A05", "20A05"]
level: undergrad
summary: 군의 범주에서 원소가 둘 이상인 아벨군 G 가 중심이 자명한 군 H 를 거쳐 자기 자신으로 돌아오는 사상의 쌍(ι 다음 ρ 의 합성이 항등)을 가지면, 대상마다 그 중심을 주는 함자는 없다. 대칭군 S_X(X = {1, 2, 3})가 대상이면 호환 하나가 생성하는 부분군과 부호가 그런 쌍을 주므로, 그런 범주에서 중심은 함자가 되지 않는다. 반대로 모든 대상이 아벨군이면 항등 함자가 대상마다 그 중심을 준다.
requires: [set, subset, function, function-composition, inverse-function, finite-set, category, categories-of-structures, functor, group, group-homomorphism, subgroup, subgroup-criteria, subgroup-examples, symmetric-group, cycle-permutation, sign-of-a-permutation, center-of-symmetric-group]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Exercises, 연습문제 1.2.24, p.26
    checked: original
    note: "출처 연습문제 1.2.24(p.26)는 'Is there a functor Z : Grp → Grp with the property that Z(G) is the centre of G for all groups G?' 라고 묻는다. 이 항목의 (2)가 그 물음에 대한 답을, 모든 군의 범주 대신 S_X 를 품는 𝔘 의 Grp_𝔘 에서 적은 것이다. 출처에서 중심(centre)은 이 연습문제에만 나오고(색인의 'centre, 26' 하나뿐), 답이나 힌트는 출처에 없다. 그래서 증명은 이 사이트가 썼다. (1)의 일반 꼴과 (3)의 모든 대상이 아벨군인 경우는 이 항목이 덧붙였다."
  - ref: judson-abstract-algebra
    loc: 5.4절 Exercises, 연습문제 33, p.73
    checked: original
    note: "(2)에서 쓰는 S_X 의 중심이 항등치환 하나뿐이라는 사실은 출처 연습문제 5.4.33(p.73)이고, 이 사이트에서는 center-of-symmetric-group 의 (1)이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주 $\mathbf{Grp}_{\mathfrak{U}}$와 그 사상 $(S, T, f)$는 [[categories-of-structures|구조의 범주]]의 것이고, 함자는 [[functor|함자]]의 것이다. 군 $(K, \ast)$의 중심 $Z(K)$는 [[subgroup-examples|부분군의 예]]의 (5)이다. $Z(K)$는 $K$의 부분군이므로 $\ast$를 $Z(K)$로 제한한 연산으로 군이고([[subgroup|부분군]]), $Z(K) \subseteq K$이므로 $(K, \ast)$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이면 이 군도 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. 이 대상을 $Z(K)$로 쓴다. 대칭군 $S_X$, 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 호환은 [[cycle-permutation|순환치환]], 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 아래에서 $\mathfrak{U}$는 집합이다.

다음이 성립한다.

1. (일반 꼴) $\mathbf{Grp}_{\mathfrak{U}}$에 대상 $G$와 $H$가 있고, $G$는 서로 다른 두 원소를 갖는 아벨군이며 $Z(H)$는 $H$의 항등원 하나만으로 이루어진다고 하자. 사상 $(G, H, \iota)$와 $(H, G, \rho)$가 있어 $\rho \circ \iota = i_G$라 하자. 그러면 $F(G) = Z(G)$이고 $F(H) = Z(H)$인 함자 $F : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$는 없다. 특히 모든 대상 $K$에서 $F(K) = Z(K)$인 함자 $F : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$는 없다.
2. (대칭군) $X = \{1, 2, 3\}$이고 $S_X \subseteq \mathfrak{U}$라 하자. $\tau = (1\ 2)$로 두면 $T = \{i_X, \tau\}$는 $S_X$의 부분군이고 제한한 연산으로 원소가 둘인 아벨군이며, 이 군과 $S_X$는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. 포함함수 $\iota : T \to S_X$와, $\operatorname{sgn}\sigma = 1$이면 $i_X$, $\operatorname{sgn}\sigma = -1$이면 $\tau$를 값으로 갖는 함수 $\rho : S_X \to T$는 군 준동형이고 $\rho \circ \iota = i_T$이다. 따라서 $G = T$, $H = S_X$로 (1)의 가정이 성립하고, 모든 대상 $K$에서 $F(K) = Z(K)$인 함자 $F : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$는 없다.
3. (모든 대상이 아벨군인 경우) $\mathbf{Grp}_{\mathfrak{U}}$의 모든 대상이 아벨군이면 모든 대상 $K$에서 $Z(K) = K$이고, 항등 함자 $1_{\mathbf{Grp}_{\mathfrak{U}}}$가 모든 대상 $K$에서 $F(K) = Z(K)$인 함자이다. 예를 들어 $\mathfrak{U} = \{0, 1\}$이면 그렇다. 원소가 둘 이하인 군은 아벨군이기 때문이다.
:::

:::english
$\mathbf{Grp}_{\mathfrak{U}}$ and its morphisms $(S, T, f)$ are those of the entry on categories of structures. For a group $(K, \ast)$, the centre $Z(K)$ with the restricted operation is again an object of $\mathbf{Grp}_{\mathfrak{U}}$, written $Z(K)$.

1. (General form) Suppose $\mathbf{Grp}_{\mathfrak{U}}$ has objects $G$, $H$ with $G$ abelian with two distinct elements and $Z(H)$ consisting of the identity of $H$ alone, and morphisms $(G, H, \iota)$, $(H, G, \rho)$ with $\rho \circ \iota = i_G$. Then there is no functor $F : \mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$ with $F(G) = Z(G)$ and $F(H) = Z(H)$; in particular none with $F(K) = Z(K)$ for every object $K$.
2. (Symmetric group) Let $X = \{1, 2, 3\}$ with $S_X \subseteq \mathfrak{U}$, and $\tau = (1\ 2)$. Then $T = \{i_X, \tau\}$ is a subgroup of $S_X$, abelian with two elements; the inclusion $\iota : T \to S_X$ and the map $\rho : S_X \to T$ sending $\sigma$ to $i_X$ or $\tau$ according as $\operatorname{sgn}\sigma = 1$ or $-1$ are homomorphisms with $\rho \circ \iota = i_T$. Hence the hypotheses of (1) hold with $G = T$, $H = S_X$, and no functor sends every object to its centre.
3. (All objects abelian) If every object of $\mathbf{Grp}_{\mathfrak{U}}$ is abelian, then $Z(K) = K$ for every object and the identity functor sends every object to its centre. This happens for $\mathfrak{U} = \{0, 1\}$, since a group with at most two elements is abelian.
:::

## 직관

함자는 사상을 따라가야 합니다. 아벨군 $G$가 중심이 자명한 군 $H$ 안으로 들어갔다가 그대로 돌아올 수 있으면, 중심을 주는 함자는 $G$의 중심 $G$에서 $H$의 중심 $\{e\}$로 갔다가 다시 $G$로 돌아오는 두 사상을 내야 하고, 함자이므로 그 합성은 $G$의 항등사상이어야 합니다. 그런데 원소 하나짜리 군을 거치는 함수는 상수함수이므로 원소가 둘 이상인 $G$ 위의 항등함수가 될 수 없습니다.

군 준동형 $\varphi : K \to K'$이 중심을 중심으로 보내지 않는 것이 문제의 뿌리입니다. 위의 $\iota$가 그 예입니다. $T$에서는 $\tau$가 중심에 있지만 $S_X$에서는 $\tau$가 중심에 없습니다. 이 예는 사상이 중심을 지키지 않는다는 데서 멈추지 않고, 대상에서의 값만 정해 놓으면 어떤 방법으로 사상의 값을 잡아도 함자가 되지 않는다는 것을 보여 줍니다. (3)은 이 논법에 "중심이 작은 군"이 꼭 필요하다는 것을 보여 줍니다. 모든 군이 아벨군이면 중심은 군 자신이어서 아무것도 막지 않습니다.

## 증명

:::idea
$F(\rho) \circ F(\iota) = F(\rho \circ \iota) = F(1_G) = 1_{Z(G)}$인데, 왼쪽은 원소 하나인 집합 $Z(H)$를 거치는 함수이므로 상수함수입니다. $Z(G) = G$에 서로 다른 두 원소가 있으므로 항등함수는 상수함수가 아닙니다.
:::

:::proof
(1) 그런 함자 $F$가 있다고 하고 $H$의 항등원을 $e$라 하자. $G$가 아벨군이므로 [[subgroup-examples|부분군의 예]]의 (5)에 의해 $Z(G) = G$이고, 제한한 연산은 $G$의 연산 자신이므로 대상 $Z(G)$는 대상 $G$와 같다. [[functor|함자]]의 (1)에 의해 $F$의 값 $F(G, H, \iota)$는 사상 집합 $\mathbf{Grp}_{\mathfrak{U}}(Z(G), Z(H))$에 있으므로 어떤 함수 $\alpha : G \to \{e\}$에 대하여 $(Z(G), Z(H), \alpha)$이고, 같은 방법으로 $F(H, G, \rho) = (Z(H), Z(G), \beta)$인 함수 $\beta : \{e\} \to G$가 있다([[categories-of-structures|구조의 범주]]의 (1)). 범주 $\mathbf{Grp}_{\mathfrak{U}}$의 합성은 함수의 합성이고 항등사상은 항등함수이므로
$$
\begin{aligned}
&(H, G, \rho) \circ (G, H, \iota) \\
&\quad = (G, G, \rho \circ \iota) \\
&\quad = (G, G, i_G) = 1_G
\end{aligned}
$$
이다. $F$는 합성과 항등사상을 지키므로(함자의 (F2), (F3))
$$
\begin{aligned}
&(Z(G), Z(G), \beta \circ \alpha) \\
&\quad = F(H, G, \rho) \circ F(G, H, \iota) \\
&\quad = F(1_G) = 1_{Z(G)}
\end{aligned}
$$
이고, 셋째 성분을 비교하면 $\beta \circ \alpha = i_G$이다. 한편 모든 $x \in G$에서 $\alpha(x) = e$이므로 $(\beta \circ \alpha)(x) = \beta(e)$이다. $G$의 서로 다른 두 원소 $x_1$, $x_2$에서 $x_1 = i_G(x_1) = \beta(e) = i_G(x_2) = x_2$가 되어 모순이다. 따라서 그런 함자는 없다. 모든 대상에서 $F(K) = Z(K)$인 함자는 특히 $F(G) = Z(G)$, $F(H) = Z(H)$이므로 없다.

(2) **$T$.** [[cycle-permutation|순환치환]]의 (5)에 의해 $\tau\tau = i_X$이고 $\tau^{-1} = \tau$이다. 따라서 $T$의 두 원소의 곱과 각 원소의 역원은 $T$에 있고 $i_X \in T$이므로, [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $T$는 $S_X$의 부분군이고, 제한한 연산으로 군이다. $\tau \ne i_X$이므로($\tau(1) = 2$) $T$의 원소는 둘이다. $T$의 두 원소 $a$, $b$에서 $a$나 $b$가 $i_X$이면 $ab = ba$이고, 둘 다 $i_X$가 아니면 $a = b = \tau$이므로 $ab = ba$이다. 따라서 $T$는 아벨군이다. $T \subseteq S_X \subseteq \mathfrak{U}$이므로 $T$와 $S_X$는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다.

**$\iota$와 $\rho$.** $T$의 연산은 $S_X$의 곱을 제한한 것이므로 포함함수 $\iota$는 군 준동형이다. $j : \{1, -1\} \to T$를 $j(1) = i_X$, $j(-1) = \tau$로 정하면, $j(1 \cdot 1) = i_X = i_X i_X$, $j(1 \cdot (-1)) = \tau = i_X\tau$, $j((-1) \cdot 1) = \tau = \tau i_X$, $j((-1)(-1)) = j(1) = i_X = \tau\tau$이므로 $j$는 군 $\{1, -1\}$([[subgroup-examples|부분군의 예]]의 (3))에서 $T$로의 군 준동형이다. $X$는 유한집합이므로 $\operatorname{sgn} : S_X \to \{1, -1\}$이 정의되고, [[sign-of-a-permutation|치환의 부호]]의 (1)에 의해 군 준동형이다. $\rho = j \circ \operatorname{sgn}$이므로 [[group-homomorphism|군 준동형]]의 (4)에 의해 $\rho$는 군 준동형이다. 치환의 부호의 (4)에 의해 $\operatorname{sgn} i_X = 1$이고 $\operatorname{sgn}\tau = -1$이므로 $\rho(i_X) = i_X$이고 $\rho(\tau) = \tau$이다. 곧 $\rho \circ \iota = i_T$이다.

**(1)의 가정.** $T$는 서로 다른 두 원소를 갖는 아벨군이다. $X$에는 서로 다른 세 원소 $1$, $2$, $3$이 있으므로 [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $Z(S_X) = \{i_X\}$이다. $(T, S_X, \iota)$와 $(S_X, T, \rho)$는 $\mathbf{Grp}_{\mathfrak{U}}$의 사상이다. 따라서 (1)에 의해 그런 함자는 없다.

(3) 모든 대상 $K$가 아벨군이면 부분군의 예의 (5)에 의해 $Z(K) = K$이고 제한한 연산은 $K$의 연산 자신이므로 대상 $Z(K)$는 대상 $K$와 같다. 항등 함자는 [[functor|함자]]의 (3)에 의해 함자이고 $1_{\mathbf{Grp}_{\mathfrak{U}}}(K) = K = Z(K)$이다.

$\mathfrak{U} = \{0, 1\}$이면 대상 $(K, \ast)$에서 $K \subseteq \{0, 1\}$이므로 $K$의 원소는 둘 이하이다. $K$의 항등원을 $e$라 하고 $a, b \in K$라 하자. $a = e$이거나 $b = e$이면 $ab = ba$이다. 둘 다 $e$가 아니면 $K - \{e\}$의 원소가 많아야 하나이므로 $a = b$이고 $ab = ba$이다. 따라서 모든 대상이 아벨군이다.
:::

## 예시와 반례

:::example[중심을 중심으로 보내지 않는 준동형]
(2)의 포함 준동형 $\iota : T \to S_X$에서 $Z(T) = T$이고 $Z(S_X) = \{i_X\}$이므로 $\iota(\tau) = \tau \notin Z(S_X)$입니다. 곧 $\iota$를 $Z(T)$로 제한한 함수는 $Z(S_X)$로 가는 함수가 아닙니다. 그래서 "사상 $(K, K', \varphi)$를 $\varphi$를 중심으로 제한한 것으로 보낸다"는 자연스러운 방법은 처음부터 사상의 값을 주지 못합니다. (1)은 그보다 강하게, 어떤 방법으로 사상의 값을 잡아도 안 된다고 말합니다.
:::

:::counterexample[원소가 둘 이하인 군만 대상이면 중심을 주는 함자가 있다]
$\mathfrak{U} = \{0, 1\}$이면 (3)에 의해 항등 함자가 모든 대상을 그 중심으로 보냅니다. 이때 $S_X \subseteq \mathfrak{U}$가 아니므로 (2)를 쓸 수 없고, 원소가 둘 이상인 아벨군 $G$와 중심이 자명한 $H$, $\rho \circ \iota = i_G$인 사상의 쌍도 없습니다. $H$가 아벨군이면 $Z(H) = H$이므로 $Z(H)$가 항등원 하나뿐이면 $H$는 원소가 하나이고, $\iota$는 $G$에서 원소 하나인 집합으로 가므로 $\rho \circ \iota$는 상수함수이기 때문입니다. 그래서 (2)의 가정 $S_X \subseteq \mathfrak{U}$를 빼면 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 G 가 아벨군이라는 가정은 어디에 쓰였는가?]
$F(G) = Z(G)$가 대상 $G$ 자신이 되게 하는 데 쓰였습니다. 그래야 $F(1_G) = 1_{Z(G)}$가 $G$ 위의 항등함수 $i_G$를 셋째 성분으로 갖고, $\beta \circ \alpha = i_G$에서 모순이 나옵니다. $G$가 아벨군이 아니면 $Z(G)$가 $G$보다 작을 수 있고, 그때는 $\beta \circ \alpha$가 $Z(G)$ 위의 항등함수와 같아야 한다는 것만 나오므로 $Z(G)$의 원소가 둘 이상일 때만 모순이 됩니다.
:::

:::check[X = {1, 2} 이고 S_X ⊆ 𝔘 이면 (2)와 같은 논법을 쓸 수 있는가?]
$H = S_X$로는 쓸 수 없습니다. [[center-of-symmetric-group|대칭군의 중심]]의 (2)에 의해 $|X| = 2$이면 $Z(S_X) = S_X$이고 원소가 $2$개이므로, (1)의 가정 "$Z(H)$는 항등원 하나만으로 이루어진다"가 성립하지 않습니다.
:::
