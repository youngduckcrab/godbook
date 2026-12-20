---
written_by: Claude
status: reviewed
sources:
  - ref: leinster-basic-category-theory
    loc: "6.3 Interactions between adjoint functors and limits, Example 6.3.5, p.159"
    note: "문제 'ℤ₂ 와 ℤ₃ 을 대상으로 갖는 체의 범주'의 시작 대상이 없다는 부분은 출처 Example 6.3.5 의 'Field has no initial object, since there are no maps between fields of different characteristic' 과 같은 결론이다. 출처는 이 한 문장만 적고, 이 문제는 원소가 둘인 체와 셋인 체로 직접 보이며 끝 대상이 없다는 것도 함께 묻는다."
added: 2026-12-20
---

:::exercise[{1, 2, 3} 의 공집합이 아닌 부분집합의 포함 순서가 정하는 범주]
$S$를 $\{1, 2, 3\}$의 공집합이 아닌 부분집합 전체의 집합이라 하고, $\subseteq$를 $S$ 위의 포함 관계라 하자. 범주 $\mathscr{C}_{\subseteq}$에서

1. 시작 대상과 끝 대상을 모두 구하라.
2. 두 대상 $X$, $Y$의 곱이 있는 것은 정확히 $X \cap Y \ne \emptyset$일 때임을 보이고, 곱이 있는 순서쌍 $(X, Y) \in S \times S$의 개수를 구하라.
3. 모든 두 대상에 쌍대곱이 있음을 보여라.
:::

:::solution
포함 관계는 $S$ 위의 부분순서이다. 하계, 하한, 최소·최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

**(1)** [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (ii)에 의해 시작 대상은 $(S, \subseteq)$의 최소 원소, 끝 대상은 최대 원소이다. $\{1, 2, 3\}$은 $S$의 모든 원소를 포함하므로 끝 대상이고 그것뿐이다. 최소 원소 $m$이 있다면 $m \subseteq \{1\}$, $m \subseteq \{2\}$이므로 $m \subseteq \{1\} \cap \{2\} = \emptyset$인데 $m \ne \emptyset$이므로 모순이다. 시작 대상은 없다.

**(2)** [[products-in-ordered-sets|준순서의 범주에서의 곱과 하한]]의 (2)에 의해 $X$와 $Y$의 곱이 있는 것은 정확히 $\{X, Y\}$의 하한이 $S$에 있을 때이고, 그때 곱의 대상은 그 하한이다. $Z \in S$가 $\{X, Y\}$의 하계인 것은 정확히 $Z \subseteq X \cap Y$일 때이다.

- $X \cap Y \ne \emptyset$이면 $X \cap Y \in S$이고, 이것은 하계이면서 모든 하계를 포함하므로 하한이다.
- $X \cap Y = \emptyset$이면 하계 $Z$는 $Z \subseteq \emptyset$이어야 하는데 $Z \ne \emptyset$이므로 하계가 없고 하한도 없다.

$S$는 원소가 $7$개이므로 순서쌍은 $49$개이다. $X \cap Y = \emptyset$인 순서쌍은 서로 다른 두 한원소 집합의 쌍 $6$개와, 한원소 집합 $\{a\}$와 나머지 두 원소의 집합의 쌍을 두 순서로 놓은 $3 \cdot 2 = 6$개로 $12$개이다. 원소가 셋인 $X$는 모든 $Y$와 만나고, 원소가 둘인 두 집합도 $\{1, 2, 3\}$ 안에서 반드시 만난다. 곱이 있는 순서쌍은 $49 - 12 = 37$개이다.

**(3)** [[coproduct|쌍대곱]]의 (10)의 (i)에 의해 $X$와 $Y$의 쌍대곱이 있는 것은 정확히 $\{X, Y\}$의 상한이 있을 때이고, 그 대상은 상한이다. $X \cup Y \in S$는 $X$와 $Y$를 포함하고, $X$와 $Y$를 포함하는 $Z \in S$는 $X \cup Y$를 포함하므로 $X \cup Y$가 상한이다. 따라서 모든 두 대상에 쌍대곱이 있다.
:::

:::exercise[𝔘 = {0, 1, 2} 인 집합의 범주에서 곱과 쌍대곱이 있는 쌍]
$\mathfrak{U} = \{0, 1, 2\}$라 하고 $A$, $B$를 $\mathbf{Set}_{\mathfrak{U}}$의 대상이라 하자.

1. $A$와 $B$의 곱이 있는 것은 정확히 $|A| \cdot |B| \le 3$일 때임을 증명하라.
2. $A$와 $B$의 쌍대곱이 있는 것은 정확히 $|A| + |B| \le 3$일 때임을 증명하라.
3. 곱이 있는 순서쌍 $(A, B)$와 쌍대곱이 있는 순서쌍은 각각 몇 개인가?
:::

:::solution
$\mathbf{Set}_{\mathfrak{U}}$의 사상은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)의 세쌍이고, 사상 집합 $\mathbf{Set}_{\mathfrak{U}}(X, Y)$의 원소는 함수 $X \to Y$와 하나씩 짝지어지므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 원소가 $|Y|^{|X|}$개이다. $\mathfrak{U}$의 부분집합 $P$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|\mathfrak{U} - P| = 3 - |P| \ge 0$이므로 $|P| \le 3$이다.

**(1)** 곱 $(P, p_1, p_2)$가 있다고 하자. [[product-in-a-category|범주의 곱]]의 (2)에 의해 대상 $\{0\}$에서
$$
\begin{aligned}
&\mathbf{Set}_{\mathfrak{U}}(\{0\}, P) \to {} \\
&\quad \mathbf{Set}_{\mathfrak{U}}(\{0\}, A) \times \mathbf{Set}_{\mathfrak{U}}(\{0\}, B)
\end{aligned}
$$
가 전단사이다. 왼쪽은 원소가 $|P|^1 = |P|$개이고, 오른쪽은 [[double-counting|두 가지로 세기 (곱의 원리)]]의 (4)에 의해 $|A| \cdot |B|$개이다. 따라서 $|A| \cdot |B| = |P| \le 3$이다.

거꾸로 $k = |A| \cdot |B| \le 3$이라 하자. $P = \{0, \dots, k - 1\}$($k = 0$이면 $\emptyset$)은 $\mathfrak{U}$의 부분집합이고 원소가 $k$개이며, 두 가지로 세기 (곱의 원리)의 (4)에 의해 $A \times B$도 원소가 $k$개이므로 [[finite-set|유한집합과 원소의 개수]]의 정의에 의해 전단사 $h : P \to A \times B$가 있다. $\mathfrak{U}' = \mathfrak{U} \cup (A \times B)$로 두면 [[products-in-categories-of-structures|집합·군·위상공간·가군의 범주에서의 곱]]의 (1)의 (ii)에 의해 $(A \times B, (A \times B, A, \pi_1), (A \times B, B, \pi_2))$는 $\mathbf{Set}_{\mathfrak{U}'}$에서 $A$와 $B$의 곱이다. [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $u = (P, A \times B, h)$는 $\mathbf{Set}_{\mathfrak{U}'}$의 동형사상이므로, 범주의 곱의 (5)에 의해
$$
\bigl(P,\ (P, A, \pi_1 \circ h),\ (P, B, \pi_2 \circ h)\bigr)
$$
는 $\mathbf{Set}_{\mathfrak{U}'}$에서 $A$와 $B$의 곱이다. $P$, $A$, $B$와 두 사영은 $\mathbf{Set}_{\mathfrak{U}}$의 대상과 사상이므로, 집합·군·위상공간·가군의 범주에서의 곱의 (5)의 (i)에 의해 이것은 $\mathbf{Set}_{\mathfrak{U}}$에서도 곱이다.

**(2)** 쌍대곱 $(C, i_1, i_2)$가 있다고 하자. [[coproduct|쌍대곱]]의 (3)에 의해 대상 $Z = \{0, 1\}$에서
$$
\begin{aligned}
&\mathbf{Set}_{\mathfrak{U}}(C, Z) \to {} \\
&\quad \mathbf{Set}_{\mathfrak{U}}(A, Z) \times \mathbf{Set}_{\mathfrak{U}}(B, Z)
\end{aligned}
$$
가 전단사이므로 $2^{|C|} = 2^{|A|} \cdot 2^{|B|} = 2^{|A| + |B|}$이다. $m < n$이면 $2^m < 2^n$이므로 $|C| = |A| + |B|$이고, $|C| \le 3$이다.

거꾸로 $k = |A| + |B| \le 3$이라 하자. [[coproducts-of-sets-and-modules|집합과 가군의 쌍대곱]]의 (1)의 꼬리표를 붙인 합집합 $U = (A \times \{0\}) \cup (B \times \{1\})$은 그 (i)에 의해 서로소인 두 집합의 합집합이고, $a$를 $(a, 0)$으로, $b$를 $(b, 1)$로 보내는 함수가 각각 $A \to A \times \{0\}$, $B \to B \times \{1\}$의 전단사이므로 서로소인 합집합의 원소의 개수의 (1)에 의해 원소가 $k$개이다. $C = \{0, \dots, k - 1\}$과 전단사 $h : U \to C$를 잡고 $\mathfrak{U}' = \mathfrak{U} \cup U$로 두자. 집합과 가군의 쌍대곱의 (1)의 (iii)에 의해 $(U, (A, U, u_0), (B, U, u_1))$은 $\mathbf{Set}_{\mathfrak{U}'}$에서 $A$와 $B$의 쌍대곱이고, $(U, C, h)$는 동형사상이므로 쌍대곱의 (6)에 의해 $(C, (A, C, h \circ u_0), (B, C, h \circ u_1))$도 쌍대곱이다. 집합과 가군의 쌍대곱의 (6)에 의해 이것은 $\mathbf{Set}_{\mathfrak{U}}$에서도 쌍대곱이다.

**(3)** $\mathfrak{U}$의 부분집합은 크기 $0, 1, 2, 3$인 것이 차례로 $1, 3, 3, 1$개이다. $|A| = a$, $|B| = b$로 쓴다.

곱: $a = 0$이거나 $b = 0$인 쌍은 $8 + 8 - 1 = 15$개이다. $a, b \ge 1$이고 $ab \le 3$인 크기의 쌍은 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(3, 1)$이고, 각각 $9$, $9$, $9$, $3$, $3$개이다. 모두 $15 + 33 = 48$개이다.

쌍대곱: $a + b \le 3$인 크기의 쌍은 $(0, 0)$, $(0, 1)$, $(1, 0)$, $(0, 2)$, $(2, 0)$, $(0, 3)$, $(3, 0)$, $(1, 1)$, $(1, 2)$, $(2, 1)$이고, 각각 $1, 3, 3, 3, 3, 1, 1, 9, 9, 9$개이다. 모두 $42$개이다.

예를 들어 $\{0, 1\}$과 $\{0, 1\}$은 $2 \cdot 2 = 4 > 3$이고 $2 + 2 = 4 > 3$이므로 곱도 쌍대곱도 없고, $\{0\}$과 $\{0, 1, 2\}$는 곱은 있지만 쌍대곱은 없다.
:::

:::exercise[곱의 곱과 세 대상의 족의 곱]
$\mathscr{A}$가 범주이고 $X, Y, Z \in \operatorname{Ob}\mathscr{A}$이며, $(P, p_1, p_2)$가 $X$와 $Y$의 곱, $(Q, q_1, q_2)$가 $P$와 $Z$의 곱이라 하자. $\{1, 2, 3\}$ 위의 대상의 족 $W$를 $W_1 = X$, $W_2 = Y$, $W_3 = Z$로, $Q$에서 $W$로의 사상족 $r$을
$$
\begin{gathered}
r_1 = p_1 \circ q_1, \quad r_2 = p_2 \circ q_1, \\
r_3 = q_2
\end{gathered}
$$
로 정하자. $(Q, r)$가 $W$의 곱임을 증명하라.
:::

:::solution
곱, 족의 곱, 짝 $\langle f_1, f_2 \rangle$은 [[product-in-a-category|범주의 곱]]의 것이다. $r_1 \in \mathscr{A}(Q, X)$, $r_2 \in \mathscr{A}(Q, Y)$, $r_3 \in \mathscr{A}(Q, Z)$이므로 $r$은 $Q$에서 $W$로의 사상족이다. $A$가 대상이고 $f$가 $A$에서 $W$로의 사상족이라 하자.

**있음.** $g = \langle f_1, f_2 \rangle \in \mathscr{A}(A, P)$로 두고 곱 $(Q, q_1, q_2)$에서 $h = \langle g, f_3 \rangle \in \mathscr{A}(A, Q)$로 두자. 범주의 곱의 (3)의 (i)과 [[category|범주]]의 (C3)에 의해
$$
\begin{aligned}
r_1 \circ h &= p_1 \circ (q_1 \circ h) = p_1 \circ g = f_1, \\
r_2 \circ h &= p_2 \circ (q_1 \circ h) = p_2 \circ g = f_2, \\
r_3 \circ h &= q_2 \circ h = f_3
\end{aligned}
$$
이다.

**하나뿐임.** $h' \in \mathscr{A}(A, Q)$도 $i = 1, 2, 3$에서 $r_i \circ h' = f_i$라 하자. $g' = q_1 \circ h' \in \mathscr{A}(A, P)$로 두면 $p_1 \circ g' = r_1 \circ h' = f_1$, $p_2 \circ g' = r_2 \circ h' = f_2$이므로 범주의 곱의 (3)의 (ii)에 의해 $g' = \langle f_1, f_2 \rangle = g$이다. 그러면 $q_1 \circ h' = g = q_1 \circ h$이고 $q_2 \circ h' = f_3 = q_2 \circ h$이므로 다시 (3)의 (ii)에 의해 $h' = h$이다.

따라서 모든 $A$와 $f$에 대하여 $r_i \circ h = f_i$($i = 1, 2, 3$)인 $h$가 정확히 하나 있고, 족의 곱의 정의에 의해 $(Q, r)$는 $W$의 곱이다.
:::

:::exercise[한 성분이 모노사상인 짝과 한 성분이 에피사상인 쌍대 짝]
$\mathscr{A}$가 범주이고 $X, Y \in \operatorname{Ob}\mathscr{A}$라 하자.

1. $(P, p_1, p_2)$가 $X$와 $Y$의 곱이고 $f_1 \in \mathscr{A}(A, X)$가 모노사상이면, 모든 $f_2 \in \mathscr{A}(A, Y)$에서 $\langle f_1, f_2 \rangle$이 모노사상임을 증명하라.
2. $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱이고 $g_1 \in \mathscr{A}(X, B)$가 에피사상이면, 모든 $g_2 \in \mathscr{A}(Y, B)$에서 $[g_1, g_2]$가 에피사상임을 증명하라.
:::

:::solution
**(1)** $h = \langle f_1, f_2 \rangle$이라 하고, 대상 $C$와 $x, x' \in \mathscr{A}(C, A)$가 $h \circ x = h \circ x'$을 만족한다고 하자. [[product-in-a-category|범주의 곱]]의 (3)의 (i)과 [[category|범주]]의 (C3)에 의해
$$
\begin{aligned}
f_1 \circ x &= (p_1 \circ h) \circ x = p_1 \circ (h \circ x) \\
&= p_1 \circ (h \circ x') = f_1 \circ x'
\end{aligned}
$$
이다. $f_1$이 모노사상이므로 $x = x'$이다. 따라서 $h$는 모노사상이다([[monomorphism-and-epimorphism|모노사상과 에피사상]]의 정의). 이 논법에는 $f_2$에 관한 가정이 쓰이지 않는다.

**(2)** [[coproduct|쌍대곱]]의 (1)에 의해 $(S, i_1, i_2)$는 $\mathscr{A}^{\mathrm{op}}$에서 $X$와 $Y$의 곱이고, $\mathscr{A}$에서의 $[g_1, g_2]$는 $\mathscr{A}^{\mathrm{op}}$에서의 $\langle g_1, g_2 \rangle$과 같은 사상이다. 모노사상과 에피사상의 (1)에 의해 $g_1$은 $\mathscr{A}^{\mathrm{op}}$의 모노사상이다. (1)을 범주 $\mathscr{A}^{\mathrm{op}}$에 쓰면 $\langle g_1, g_2 \rangle$은 $\mathscr{A}^{\mathrm{op}}$의 모노사상이고, 다시 모노사상과 에피사상의 (1)에 의해 $[g_1, g_2]$는 $\mathscr{A}$의 에피사상이다.
:::

:::exercise[ℤ₂ 와 ℤ₃ 을 대상으로 갖는 체의 범주]
$\mathfrak{U}$가 집합이고 [[integers-modulo-n|법 n의 정수]]의 $\mathbb{Z}_2$와 $\mathbb{Z}_3$이 $\mathfrak{U}$의 부분집합이라 하자. $\mathbf{Field}_{\mathfrak{U}}$에는 시작 대상도 끝 대상도 없음을 증명하고, $\mathbf{Ring}_{\mathfrak{U}}$와 무엇이 다른지 설명하라.
:::

:::solution
$\mathbf{Field}_{\mathfrak{U}}$와 $\mathbf{Ring}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, $\mathbf{Field}_{\mathfrak{U}}$의 사상은 곱셈의 항등원을 지키는 [[ring-homomorphism|환 준동형]]에 정의역과 공역을 붙인 세쌍이다. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 체이므로 $\mathbf{Field}_{\mathfrak{U}}$의 대상이다. 체 $K$에서 [[field|가역원과 체]]의 (1)에 의해 $0$은 가역원이 아니고 $1$은 가역원이므로 $0 \ne 1$이다.

$\varphi : K \to L$이 곱셈의 항등원을 지키는 환 준동형이면 환 준동형의 (1)에 의해 $\varphi(0) = 0$이고, 덧셈을 지키므로 $\varphi(1 + 1) = 1 + 1$, $\varphi(1 + 1 + 1) = 1 + 1 + 1$이다. $\mathbb{Z}_2$에서 $[1] + [1] = [0]$이고, $\mathbb{Z}_3$에서 $[1] + [1] + [1] = [0]$, $[1] + [1] = [2] \ne [0]$이며 $\mathbb{Z}_2$에서 $[1] + [1] + [1] = [1] \ne [0]$이다(법 n의 정수의 (1)).

**끝 대상이 없다.** 끝 대상 $T$가 있다고 하자. 사상 $\mathbb{Z}_2 \to T$와 $\mathbb{Z}_3 \to T$의 함수를 $\varphi$, $\psi$라 하면 $T$에서
$$
\begin{gathered}
1 + 1 = \varphi([1] + [1]) = \varphi([0]) = 0, \\
1 + 1 + 1 = \psi([0]) = 0
\end{gathered}
$$
이므로 $1 = (1 + 1 + 1) - (1 + 1) = 0$이다. 이것은 $0 \ne 1$에 어긋난다.

**시작 대상이 없다.** 시작 대상 $I$가 있다고 하고, 사상 $I \to \mathbb{Z}_2$와 $I \to \mathbb{Z}_3$의 함수를 $\varphi$, $\psi$라 하자. $t = 1 + 1 \in I$로 두면 $\varphi(t) = [1] + [1] = [0]$이다. $t \ne 0$이면 $I$가 체이므로 $t$는 가역원이고, $\varphi$는 곱셈 모노이드 사이의 모노이드 준동형이므로 [[monoid|모노이드]]의 (5)의 (iv)에 의해 $\varphi(t) = [0]$이 $\mathbb{Z}_2$의 가역원이 되어 가역원과 체의 (1)에 어긋난다. 그러므로 $t = 0$이고, $\psi(t) = \psi(0) = [0]$이다. 그런데 $\psi(t) = [1] + [1] = [2] \ne [0]$이므로 모순이다.

**환의 범주와의 차이.** [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (8)에 의해 $\mathbb{Z} \subseteq \mathfrak{U}$이면 $\mathbf{Ring}_{\mathfrak{U}}$에서는 $\mathbb{Z}$가 시작 대상이고, 영환이 끝 대상이다. 위의 논법에서 끝 대상이 없는 까닭은 $T$에서 $1 = 0$이 되기 때문인데, 영환에서는 $1 = 0$이 허락되므로 $\mathbf{Ring}_{\mathfrak{U}}$에서는 이것이 모순이 아니다. 영환과 $\mathbb{Z}$는 체가 아니므로(가역원과 체의 끝 문장과 (4)) $\mathbf{Field}_{\mathfrak{U}}$의 대상이 아니다. 또 $\mathbf{Field}_{\mathfrak{U}}$에는 $\mathbb{Z}_2$와 $\mathbb{Z}_3$ 사이에 어느 쪽으로도 사상이 없다. 사상 $\mathbb{Z}_2 \to \mathbb{Z}_3$의 함수 $\chi$가 있다면 $[2] = \chi([1] + [1]) = \chi([0]) = [0]$이 되고, 사상 $\mathbb{Z}_3 \to \mathbb{Z}_2$의 함수 $\chi$가 있다면 $[1] = \chi([1] + [1] + [1]) = \chi([0]) = [0]$이 되기 때문이다.
:::
