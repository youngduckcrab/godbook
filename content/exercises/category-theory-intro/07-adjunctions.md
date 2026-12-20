---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-20
---

:::exercise[세 원소 사슬에서 네 원소 사슬로 가는 갈루아 연결]
$\preceq_1$을 정수의 $\le$를 $S = \{0, 1, 2\}$로, $\preceq_2$를 $\le$를 $T = \{0, 1, 2, 3\}$으로 제한한 부분순서라 하자.

1. 순서를 지키는 함수 $f : S \to T$는 몇 개인가?
2. 순서를 지키는 $f : S \to T$에 대하여, $(f, g)$가 갈루아 연결인 $g : T \to S$가 있는 것은 정확히 $f(0) = 0$일 때임을 보이고, 그런 $f$의 개수를 구하라.
3. $f(0) = 0$, $f(1) = 2$, $f(2) = 3$일 때 $g$를 구하라.
:::

:::solution
**1.** $f$는 $0 \le f(0) \le f(1) \le f(2) \le 3$인 세 값으로 정해진다. 가운데 값 $b = f(1)$로 나누어 세면 $f(0)$은 $0, \ldots, b$의 $b + 1$가지, $f(2)$는 $b, \ldots, 3$의 $4 - b$가지이므로
$$
\begin{aligned}
&1 \cdot 4 + 2 \cdot 3 + 3 \cdot 2 + 4 \cdot 1 \\
&\quad = 20
\end{aligned}
$$
개이다.

**2.** $\preceq_1$은 부분순서이므로([[partial-order|부분순서와 전순서]]의 (6)의 (i)과 (4)) [[galois-connection|갈루아 연결]]의 (5)의 (ii)에 의해 $g$가 있는 것은 정확히 모든 $t \in T$에서 $E^{t} = \{s \in S : f(s) \le t\}$가 최대 원소를 가질 때이다. $f(0) \ne 0$이면 $f(0) \ge 1$이고 $f$가 순서를 지키므로 모든 $s$에서 $f(s) \ge 1$이어서 $E^{0} = \emptyset$이고, 공집합은 최대 원소를 갖지 않는다. $f(0) = 0$이면 모든 $t$에서 $0 \in E^{t}$이다. $E^{t}$는 공집합이 아닌 유한한 정수의 집합이므로 가장 큰 원소 $m$이 있고, $s \in E^{t}$이면 $s \le m$이므로 $m$은 $(S, \preceq_1)$에서 $E^{t}$의 최대 원소이다.

$f(0) = 0$이고 순서를 지키는 $f$는 $0 \le f(1) \le f(2) \le 3$인 두 값으로 정해진다. 1과 같이 $b = f(1)$로 나누면 $f(2)$가 $4 - b$가지이므로 $4 + 3 + 2 + 1 = 10$개이다.

**3.** (5)의 (ii)에 의해 $g(t) = \max E^{t}$이다. $f$의 값이 $0, 2, 3$이므로
$$
\begin{gathered}
E^{0} = E^{1} = \{0\}, \ E^{2} = \{0, 1\}, \\
E^{3} = \{0, 1, 2\}
\end{gathered}
$$
이고 $g(0) = 0$, $g(1) = 0$, $g(2) = 1$, $g(3) = 2$이다. 확인하면 예를 들어 $f(1) = 2 \le 1$은 거짓이고 $1 \le g(1) = 0$도 거짓이며, $f(1) = 2 \le 2$는 참이고 $1 \le g(2) = 1$도 참이다.
:::

:::exercise[원소의 개수를 세는 함수의 수반]
$\mathscr{P}(\{1, 2\})$에는 $\subseteq$를, $\{0, 1, 2\}$에는 정수의 $\le$를 제한한 부분순서를 준다. $c(X) = |X|$로 정한 함수 $c : \mathscr{P}(\{1, 2\}) \to \{0, 1, 2\}$에 대하여 다음을 보여라.

1. $c$는 순서를 지킨다.
2. $(c, g)$가 갈루아 연결인 함수 $g$는 없다.
3. $(h, c)$가 갈루아 연결인 함수 $h$도 없다.

따라서 순서를 지키는 함수가 정하는 함자 $F_c$는 왼쪽 수반 함자도 오른쪽 수반 함자도 갖지 않는다.
:::

:::solution
**1.** $X \subseteq Y \subseteq \{1, 2\}$이면 $|X| \le |Y|$이다. $\mathscr{P}(\{1, 2\})$의 원소는 넷뿐이므로 직접 보아도 된다. $\emptyset$은 값이 $0$, $\{1\}$, $\{2\}$는 $1$, $\{1, 2\}$는 $2$이다.

**2.** $(\mathscr{P}(\{1, 2\}), \subseteq)$는 부분순서집합이므로([[partial-order|부분순서와 전순서]]의 (6)) [[galois-connection|갈루아 연결]]의 (5)의 (ii)에 의해 $g$가 있으려면 $t = 1$에서 $\{X : |X| \le 1\} = \{\emptyset, \{1\}, \{2\}\}$가 최대 원소를 가져야 한다. 최대 원소는 $\{1\}$과 $\{2\}$를 둘 다 품어야 하는데 이 집합의 어느 원소도 그렇지 않다. 따라서 $g$는 없다.

**3.** 같은 항목의 (5)의 (i)을 $T = \mathscr{P}(\{1, 2\})$, 오른쪽 함수 $c$에 쓰면, $h$가 있으려면 $s = 1$에서 $E_1 = \{X : 1 \le |X|\} = \{\{1\}, \{2\}, \{1, 2\}\}$가 최소 원소를 가져야 한다. 최소 원소는 $\{1\}$과 $\{2\}$에 둘 다 포함되어야 하는데 이 집합의 어느 원소도 그렇지 않다. 따라서 $h$는 없다.

마지막 문장은 갈루아 연결의 (4)의 (i)에서 나온다. $F_c$의 오른쪽 수반 함자 $G$가 있으면 (4)의 (iii)에 의해 $(c, G_{\mathrm{Ob}})$가 갈루아 연결이어서 2에 어긋나고, 왼쪽 수반 함자 $H$가 있으면 $(H_{\mathrm{Ob}}, c)$가 갈루아 연결이어서 3에 어긋난다.
:::

:::exercise[상과 역상의 갈루아 연결을 합성하기]
$h : K \to L$과 $h' : L \to N$이 함수라 하자. [[galois-connection|갈루아 연결]]의 (7)의 (i)의 기호를 쓴다.

1. $(h' \circ h)^{\rightarrow} = h'^{\rightarrow} \circ h^{\rightarrow}$임을 보이고, 수반의 합성으로 $(h' \circ h)^{\leftarrow} = h^{\leftarrow} \circ h'^{\leftarrow}$임을 보여라.
2. 같은 방법으로 $\forall_{h' \circ h} = \forall_{h'} \circ \forall_h$임을 보여라.
:::

:::solution
아래에서 멱집합에는 늘 $\subseteq$를 준다. 이것은 부분순서이다([[partial-order|부분순서와 전순서]]의 (6)).

**1.** $X \subseteq K$이면 $z \in (h' \circ h)(X)$인 것은 정확히 어떤 $x \in X$에서 $z = h'(h(x))$일 때, 곧 $z$가 $h(X)$의 어떤 원소 $y$의 $h'(y)$일 때이다. 따라서 $(h' \circ h)(X) = h'(h(X))$이고 첫 등식이 성립한다.

갈루아 연결의 (7)의 (i)에 의해 $(h^{\rightarrow}, h^{\leftarrow})$와 $(h'^{\rightarrow}, h'^{\leftarrow})$는 갈루아 연결이고, (1)에 의해 네 함수는 순서를 지킨다. (4)의 (i)에 의해 $F_{h^{\rightarrow}} \dashv F_{h^{\leftarrow}}$이고 $F_{h'^{\rightarrow}} \dashv F_{h'^{\leftarrow}}$이므로, [[composition-of-adjunctions|수반의 합성]]의 (3)에 의해
$$
F_{h'^{\rightarrow}} \circ F_{h^{\rightarrow}} \dashv F_{h^{\leftarrow}} \circ F_{h'^{\leftarrow}}
$$
이다. 두 합성 함자의 대상의 함수는 $h'^{\rightarrow} \circ h^{\rightarrow}$와 $h^{\leftarrow} \circ h'^{\leftarrow}$이므로, 갈루아 연결의 (4)의 (iii)에 의해 $(h'^{\rightarrow} \circ h^{\rightarrow}, h^{\leftarrow} \circ h'^{\leftarrow})$는 $(\mathscr{P}(K), \subseteq)$와 $(\mathscr{P}(N), \subseteq)$ 사이의 갈루아 연결이다. 한편 $h' \circ h$에 (7)의 (i)을 쓰면 $((h' \circ h)^{\rightarrow}, (h' \circ h)^{\leftarrow})$도 갈루아 연결이다. 두 연결의 왼쪽 함수는 첫 등식에 의해 같고 순서를 지키므로, (5)의 (ii)의 "그런 $g$는 하나뿐"에 의해 오른쪽 함수도 같다.

**2.** (7)의 (i)에 의해 $(h^{\leftarrow}, \forall_h)$와 $(h'^{\leftarrow}, \forall_{h'})$, $((h' \circ h)^{\leftarrow}, \forall_{h' \circ h})$는 갈루아 연결이다. 1과 같이 수반의 합성으로
$$
F_{h^{\leftarrow}} \circ F_{h'^{\leftarrow}} \dashv F_{\forall_{h'}} \circ F_{\forall_h}
$$
이고, $(h^{\leftarrow} \circ h'^{\leftarrow}, \forall_{h'} \circ \forall_h)$는 $(\mathscr{P}(N), \subseteq)$와 $(\mathscr{P}(K), \subseteq)$ 사이의 갈루아 연결이다. 1에 의해 그 왼쪽 함수는 $(h' \circ h)^{\leftarrow}$이므로, (5)의 (ii)에 의해 오른쪽 함수 $\forall_{h'} \circ \forall_h$는 $\forall_{h' \circ h}$와 같다.
:::

:::exercise[2 의 거듭제곱이 이루는 쌍대반사 부분범주]
$P = \{1, 2, \ldots, 12\}$에 나누어떨어짐 $\mid$를 제한한 준순서([[preorder|준순서]]의 (2), (4))를 주고, $Q = \{1, 2, 4, 8\}$이라 하자. [[reflective-subcategory|반사 부분범주]]의 (6)의 (iii)을 써서, $Q$가 정하는 $\mathscr{C}_{\mid}$의 충만 부분범주는 반사 부분범주가 아니지만 쌍대반사 부분범주임을 보이고, 쌍대반사 부분범주임을 보여 주는 함수 $g : P \to Q$의 값을 모두 구하라.
:::

:::solution
$i, j \in \{0, 1, 2, 3\}$이면 $2^i \mid 2^j$인 것은 정확히 $i \le j$일 때이다($i \le j$이면 $2^j = 2^i \cdot 2^{j - i}$이고, $i > j$이면 $2^i > 2^j > 0$이므로 $2^i$는 $2^j$를 나누지 않는다). 그래서 $\mid$를 $Q$로 제한한 준순서 $\mid_Q$는 반대칭이고 부분순서이다.

*반사 부분범주가 아니다.* 반사 부분범주의 (6)의 (iii)에 의해 $(f, \iota)$가 갈루아 연결인 $f : P \to Q$가 있는지 본다. [[galois-connection|갈루아 연결]]의 (5)의 (i)을 $g = \iota$에 쓰면($\iota$는 순서를 지키고 $\mid_Q$는 부분순서이다), $f$가 있으려면 모든 $p \in P$에서 $E_p = \{q \in Q : p \mid q\}$가 최소 원소를 가져야 한다. $3$은 $1, 2, 4, 8$을 나누지 않으므로 $E_3 = \emptyset$이고 최소 원소가 없다. 따라서 반사 부분범주가 아니다.

*쌍대반사 부분범주이다.* (6)의 (iii)에 의해 $(\iota, g)$가 갈루아 연결인 $g : P \to Q$를 찾으면 된다. 갈루아 연결의 (5)의 (ii)를 $f = \iota$에 쓰면($\mid_Q$가 부분순서이다), $g$가 있는 것은 정확히 모든 $p$에서 $\{q \in Q : q \mid p\}$가 $(Q, \mid_Q)$에서 최대 원소를 가질 때이고 $g(p)$는 그 최대 원소이다. 이 집합은 $1$을 품으므로 공집합이 아니고, 그 원소 가운데 지수가 가장 큰 $2^j$는 위의 사실에 의해 다른 모든 원소의 배수이므로 최대 원소이다. 곧 $g(p)$는 $p$를 나누는 $2$의 거듭제곱 가운데 가장 큰 것이며, 그 값은 $p = 1, 2, \ldots, 12$에서 차례로 $1, 2, 1, 4, 1, 2, 1, 8, 1, 2, 1, 4$
이다. 예를 들어 $p = 12$이면 $\{q \in Q : q \mid 12\} = \{1, 2, 4\}$이고 $g(12) = 4$이다.
:::

:::exercise[수반 함자가 지키는 모노사상과 에피사상]
$F : \mathscr{A} \to \mathscr{B}$, $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $\varphi$가 $F$와 $G$ 사이의 수반이라 하자.

1. $f \in \mathscr{B}(B, B')$이 모노사상이면 $G(f)$도 모노사상임을 보여라.
2. $f \in \mathscr{A}(A', A)$가 에피사상이면 $F(f)$도 에피사상임을 보여라.
:::

:::solution
**1.** $a_1, a_2 \in \mathscr{A}(A, G(B))$이고 $G(f) \circ a_1 = G(f) \circ a_2$라 하자. [[adjunction|수반 함자]]의 (2)의 (i)을 $q = f$에 쓰면 $k = 1, 2$에서
$$
\varphi_{A,B'}^{-1}(G(f) \circ a_k) = f \circ \varphi_{A,B}^{-1}(a_k)
$$
이므로 $f \circ \varphi_{A,B}^{-1}(a_1) = f \circ \varphi_{A,B}^{-1}(a_2)$이다. $f$가 모노사상이므로 $\varphi_{A,B}^{-1}(a_1) = \varphi_{A,B}^{-1}(a_2)$이고, $\varphi_{A,B}^{-1}$이 전단사이므로 $a_1 = a_2$이다.

**2.** $b_1, b_2 \in \mathscr{B}(F(A), B)$이고 $b_1 \circ F(f) = b_2 \circ F(f)$라 하자. $A$에 대한 자연성을 $p = f$에 쓰면 $\varphi_{A',B}(b_k \circ F(f)) = \varphi_{A,B}(b_k) \circ f$이므로 $\varphi_{A,B}(b_1) \circ f = \varphi_{A,B}(b_2) \circ f$이다. $f$가 에피사상이므로 $\varphi_{A,B}(b_1) = \varphi_{A,B}(b_2)$이고, $\varphi_{A,B}$가 전단사이므로 $b_1 = b_2$이다.
:::
