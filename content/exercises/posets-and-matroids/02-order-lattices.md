---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[나눈다로 순서를 준 네 집합]
다음 네 집합에 "나눈다"로 순서를 준다. 순서격자인 것을 고르고, 그 가운데 분배 순서격자인 것을 골라라. 순서격자인 것에서 $2$와 $3$이 모두 들어 있으면 $2 \vee 3$을 구하라.
$$
\begin{aligned}
S_1 &= \{1, 2, 3, 12, 18, 36\}, \\
S_2 &= \{1, 2, 3, 5, 30\}, \\
S_3 &= \{1, 2, 3, 12\}, \\
S_4 &= \{1, 2, 6, 12, 18, 36\}
\end{aligned}
$$
:::

:::solution
*$S_1$은 순서격자가 아니다.* $S_1$에서 $\{2, 3\}$의 상계는 $12$, $18$, $36$이다. $12 \nmid 18$이고 $18 \nmid 12$이며 $36$은 $12$도 $18$도 나누지 않으므로 이 셋 가운데 나머지를 모두 나누는 것이 없다. 곧 상한이 없다.

*$S_2$는 순서격자이지만 분배가 아니다.* $2$, $3$, $5$는 어느 것도 다른 것을 나누지 않고, $1$은 모든 원소를 나누며 모든 원소는 $30$을 나눈다. 그러므로 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (5)의 $M_3$에서 $\emptyset$, $a$, $b$, $c$, $\{1, 2, 3\}$을 차례로 $1$, $2$, $3$, $5$, $30$으로 보내는 함수는 순서동형사상이다. [[order-lattice|순서격자]]의 (6)의 (ii)에 의해 $S_2$는 순서격자이고 $2 \vee 3 = 30$이다. $S_2$가 분배이면 [[distributive-order-lattice|분배 순서격자]]의 (5)의 (i)에 의해 $M_3$도 분배인데, 그 항목의 (4)에 의해 그렇지 않다.

*$S_3$은 분배 순서격자이다.* $2$와 $3$은 서로 나누지 않고 $1$은 최소 원소, $12$는 최대 원소이므로, $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$를 차례로 $1$, $2$, $3$, $12$로 보내는 함수는 $(\mathscr{P}(\{1, 2\}), \subseteq)$에서 $S_3$으로의 순서동형사상이다. 분배 순서격자의 (3)의 (i)과 (5)의 (i)에 의해 $S_3$은 분배이다. $2 \vee 3 = 12$이고, 이것은 $\operatorname{lcm}(2, 3) = 6$이 아니다. $6$이 $S_3$에 없기 때문이다.

*$S_4$는 분배 순서격자이다.* $S_4 \subseteq \operatorname{Div}(36)$이다. $1$, $2$, $6$은 차례로 앞의 것이 뒤의 것을 나누고 셋 모두 $12$, $18$, $36$을 나누며, $12$와 $18$은 $36$을 나눈다. 따라서 서로 나누지 않는 쌍은 $12$와 $18$뿐이고 $\gcd(12, 18) = 6$, $\operatorname{lcm}(12, 18) = 36$은 $S_4$의 원소이다. 한쪽이 다른 쪽을 나누는 두 수의 최대공약수와 최소공배수는 그 둘 가운데 하나이므로, $S_4$는 순서격자 $\operatorname{Div}(36)$의 $\vee$와 $\wedge$로 닫혀 있다. $\operatorname{Div}(36)$이 분배이므로(분배 순서격자의 (3)의 (iii)) 그 항목의 (5)의 (ii)에 의해 $S_4$는 분배 순서격자이다.

정리하면 순서격자인 것은 $S_2$, $S_3$, $S_4$이고, 분배인 것은 $S_3$과 $S_4$이다.
:::

:::exercise[세 원소의 가운데]
$L$이 순서격자이고 $x, y, z \in L$일 때
$$
\begin{aligned}
m &= (x \wedge y) \vee (y \wedge z) \vee (z \wedge x), \\
m' &= (x \vee y) \wedge (y \vee z) \wedge (z \vee x)
\end{aligned}
$$
로 쓰자.

1. $m \preceq m'$임을 보여라.
2. $L$이 분배이면 $m = m'$임을 보여라.
3. $M_3$과 $N_5$에서 $m \ne m'$인 $x$, $y$, $z$를 하나씩 찾아라.
:::

:::solution
**1.** [[order-lattice|순서격자]]의 (2)의 (i)을 거듭 쓴다. 두 원소의 하한은 그 두 원소 이하이고, 두 원소의 상한은 그 두 원소 이상이다.

- $x \wedge y$는 $x$ 이하이므로 $x \vee y$와 $z \vee x$ 이하이고, $y$ 이하이므로 $y \vee z$ 이하이다.
- $y \wedge z$는 $y$ 이하이므로 $x \vee y$와 $y \vee z$ 이하이고, $z$ 이하이므로 $z \vee x$ 이하이다.
- $z \wedge x$는 $z$ 이하이므로 $y \vee z$와 $z \vee x$ 이하이고, $x$ 이하이므로 $x \vee y$ 이하이다.

따라서 $x \wedge y$, $y \wedge z$, $z \wedge x$는 모두 $m'$ 이하이고, $m'$이 세 원소의 상계이므로 $m \preceq m'$이다.

**2.** [[distributive-order-lattice|분배 순서격자]]의 (1)의 (ii)에 의해 $(x \vee y) \wedge (y \vee z) = y \vee (x \wedge z)$이다. 분배법칙으로
$$
\begin{aligned}
m' &= \bigl(y \vee (x \wedge z)\bigr) \wedge (z \vee x) \\
&= \bigl(y \wedge (z \vee x)\bigr) \\
&\qquad \vee \bigl((x \wedge z) \wedge (z \vee x)\bigr)
\end{aligned}
$$
이다. 첫째 항은 $(y \wedge z) \vee (y \wedge x)$이고, $x \wedge z \preceq z \vee x$이므로 둘째 항은 $x \wedge z$이다. 따라서 $m' = (y \wedge z) \vee (y \wedge x) \vee (x \wedge z) = m$이다.

**3.** [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (5)의 $a$, $b$, $c$를 $x$, $y$, $z$로 쓴다. $M_3$에서는 두 원소의 하한이 모두 $0_{M_3}$, 상한이 모두 $1_{M_3}$이므로 $m = 0_{M_3}$이고 $m' = 1_{M_3}$이다. $N_5$에서는 $a \prec b$이고 $c$와의 하한은 $0_{N_5}$, 상한은 $1_{N_5}$이므로 $m = a \vee 0_{N_5} \vee 0_{N_5} = a$이고 $m' = b \wedge 1_{N_5} \wedge 1_{N_5} = b$이다. $a \ne b$이다.
:::

:::exercise[시작 마디의 하세 도형의 선 세기]
$P$가 유한 부분순서집합이라 하자.

1. $J(P)$에서 $D \lessdot D'$인 쌍 $(D, D')$의 개수는, $P$의 반사슬 전체에 걸쳐 반사슬의 원소의 개수를 더한 것과 같음을 보여라.
2. $N = \{a, b, c, d\}$에서 $x \prec y$인 쌍이 $a \prec c$, $b \prec c$, $b \prec d$뿐일 때, $J(N)$의 원소를 모두 적고 $J(N)$에서 $\lessdot$인 쌍의 개수를 구하라.
:::

:::solution
**1.** $D \lessdot D'$이면 [[lattice-of-down-sets|시작 마디의 순서격자]]의 (3)의 (ii)에 의해 $D' = D \cup \{x\}$이고 $x \notin D$인 $x$가 하나 있다. $x$는 $D'$의 극대 원소이다. $x \prec y$인 $y \in D'$이 있으면 $y \ne x$이므로 $y \in D$이고, $D$가 시작 마디이므로 $x \in D$가 되기 때문이다. 이 쌍에 $(D', x)$를 대응시킨다.

거꾸로 $D' \in J(P)$이고 $x$가 $D'$의 극대 원소이면 $D' - \{x\}$는 시작 마디이다. $y \in D' - \{x\}$이고 $z \preceq y$이면 $z \in D'$이고, $z = x$이면 $x \prec y$가 되어 $x$가 극대라는 것에 어긋나므로 $z \ne x$이기 때문이다. 따라서 $D' - \{x\} \lessdot D'$이다. 두 대응은 서로 거꾸로이므로, $\lessdot$인 쌍의 개수는 $D' \in J(P)$와 $D'$의 극대 원소 $x$로 된 쌍 $(D', x)$의 개수이다.

시작 마디의 순서격자의 (2)에 의해 $D'$에 그 극대 원소 전체의 집합을 대응시키는 함수는 $J(P)$에서 $P$의 반사슬 전체의 집합으로의 전단사이다. 그러므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 쌍 $(D', x)$의 개수는 반사슬 $A$마다의 $|A|$를 모두 더한 것이다.

**2.** $N$에서 비교 가능하지 않은 두 원소는 $\{a, b\}$, $\{a, d\}$, $\{c, d\}$이다. 원소가 셋인 부분집합은 $c$와 $b$를 함께 갖거나 $\{a, b, d\}$나 $\{a, c, d\}$인데, $b \prec c$, $b \prec d$, $a \prec c$이므로 반사슬이 아니다. 따라서 반사슬은 $\emptyset$, 원소 하나짜리 넷, 원소 둘짜리 셋으로 $8$개이다. 반사슬 $A$에 대응하는 시작 마디 $N_{\preceq A}$는
$$
\begin{aligned}
&\emptyset : \emptyset, & &\{a\} : \{a\}, \\
&\{b\} : \{b\}, & &\{c\} : \{a, b, c\}, \\
&\{d\} : \{b, d\}, & &\{a, b\} : \{a, b\}, \\
&\{a, d\} : \{a, b, d\}, & &\{c, d\} : N
\end{aligned}
$$
이고 이것이 $J(N)$의 원소 전부이다. 1에 의해 $\lessdot$인 쌍은 $0 + 4 \cdot 1 + 3 \cdot 2 = 10$개이다.
:::

:::exercise[분배 순서격자의 보원]
$L$이 $0_L$과 $1_L$을 갖는 분배 순서격자라 하자. $x, y \in L$이 $x \wedge y = 0_L$이고 $x \vee y = 1_L$을 만족하면 $y$를 $x$의 **보원**(complement)이라 한다.

1. $x$의 보원은 많아야 하나임을 보여라.
2. $x$와 $y$가 보원을 가지면 $x \vee y$와 $x \wedge y$도 보원을 가짐을 보여라.
3. 자연수 $n$과 $d \in \operatorname{Div}(n)$에 대하여, $(\operatorname{Div}(n), \mid)$에서 $d$가 보원을 갖는 것은 정확히 $\gcd(d, n/d) = 1$일 때임을 보여라. $\operatorname{Div}(72)$에서 보원을 갖는 원소를 모두 구하라.
:::

:::solution
**1.** $y$와 $y'$이 $x$의 보원이면 $y \wedge x = 0_L = y' \wedge x$이고 $y \vee x = 1_L = y' \vee x$이므로 [[distributive-order-lattice|분배 순서격자]]의 (2)에 의해 $y = y'$이다.

**2.** $x$의 보원을 $x'$, $y$의 보원을 $y'$이라 하자. $x' \wedge y'$이 $x \vee y$의 보원임을 보인다. 분배법칙과 [[order-lattice|순서격자]]의 (1), (4)의 (i)에 의해
$$
\begin{aligned}
&(x \vee y) \wedge (x' \wedge y') \\
&\quad = (x \wedge x' \wedge y') \vee (y \wedge x' \wedge y') \\
&\quad = 0_L \vee 0_L = 0_L
\end{aligned}
$$
이고, 분배 순서격자의 (1)의 (ii)에 의해
$$
\begin{aligned}
&(x \vee y) \vee (x' \wedge y') \\
&\quad = (x \vee y \vee x') \wedge (x \vee y \vee y') \\
&\quad = 1_L \wedge 1_L = 1_L
\end{aligned}
$$
이다. 보원의 정의에서 $x$와 $y$의 자리를 바꾸어도 조건이 같으므로 $x$는 $x'$의 보원이고 $y$는 $y'$의 보원이다. 방금 보인 것을 $x'$과 $y'$에 쓰면 $x \wedge y$는 $x' \vee y'$의 보원이고, 따라서 $x' \vee y'$은 $x \wedge y$의 보원이다.

**3.** [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (3)에 의해 $\operatorname{Div}(n)$에서 $\wedge$는 $\gcd$, $\vee$는 $\operatorname{lcm}$이고 최소 원소는 $1$, 최대 원소는 $n$이다. 이 순서격자는 분배이다(분배 순서격자의 (3)의 (iii)).

[[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(d, e) \cdot \gcd(d, e) = de$이다. $e$가 $d$의 보원이면 $\gcd(d, e) = 1$이고 $\operatorname{lcm}(d, e) = n$이므로 $de = n$, 곧 $e = n/d$이고 $\gcd(d, n/d) = 1$이다. 거꾸로 $\gcd(d, n/d) = 1$이면 $\operatorname{lcm}(d, n/d) = d \cdot (n/d) = n$이므로 $n/d$는 $d$의 보원이다.

$72 = 1 \cdot 72 = 2 \cdot 36 = 3 \cdot 24 = 4 \cdot 18 = 6 \cdot 12 = 8 \cdot 9$이고 각 쌍의 최대공약수는 차례로 $1$, $2$, $3$, $2$, $6$, $1$이다. 따라서 보원을 갖는 원소는 $1$, $8$, $9$, $72$이다.
:::

:::exercise[이어진 정수의 집합으로 된 순서격자]
$n$이 자연수이고 $X = \{1, \dots, n\}$이라 하자. $1 \le i \le j \le n$인 정수 $i$, $j$에 대한 $I_{i,j} = \{k \in \mathbb{Z} : i \le k \le j\}$ 전체와 $\emptyset$으로 된 집합을 $L_n$이라 하고 포함 관계로 순서를 준다.

1. $L_n$이 순서격자임을 보이고, $D, D' \in L_n$에 대하여 $D \vee D'$이 무엇인지 말하라.
2. $L_n$의 결합 기약원은 $\{1\}, \dots, \{n\}$이고, $\emptyset$에서 $X$까지 $\lessdot$로 이은 열의 길이는 모두 $n$임을 보여라.
3. $L_n$이 분배인 것은 정확히 $n \le 2$일 때임을 보여라. 이것은 [[birkhoff-representation-theorem|비르코프의 표현 정리]]의 (4)에 관하여 무엇을 말하는가?
:::

:::solution
**1.** $X = I_{1,n} \in L_n$이다. $I_{i,j} \cap I_{k,l}$은 $i$와 $k$ 가운데 큰 수 이상이고 $j$와 $l$ 가운데 작은 수 이하인 정수의 집합이므로 $L_n$의 원소이고, $\emptyset$과의 교집합은 $\emptyset$이다. 따라서 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (2)에 의해 $L_n$은 순서격자이고 $D \wedge D' = D \cap D'$이며, $D \vee D'$은 $D \cup D'$을 품는 $L_n$의 원소 전체의 교집합이다. $D \cup D' \ne \emptyset$이고 그 가장 작은 원소가 $i$, 가장 큰 원소가 $j$이면 $D \vee D' = I_{i,j}$이다. $i$와 $j$를 원소로 갖는 $L_n$의 원소는 $I_{i,j}$를 품기 때문이다. $D = D' = \emptyset$이면 $D \vee D' = \emptyset$이다.

**2.** 먼저 $D \subseteq D'$이고 $D \ne D'$인 $D, D' \in L_n$에 대하여, $D \subseteq H \subseteq D'$이고 $|H| = |D| + 1$인 $H \in L_n$이 있다. $D = \emptyset$이면 $D'$의 원소 하나로 된 집합을 잡는다. $D = I_{i,j}$, $D' = I_{k,l}$이면 $k \le i$, $j \le l$이고 둘 가운데 하나는 등호가 아니므로 $I_{i-1,j}$나 $I_{i,j+1}$을 잡는다. 따라서 $D \lessdot D'$이면 $H = D'$이고 $|D'| = |D| + 1$이다. 거꾸로 $D \subseteq D'$이고 $|D'| = |D| + 1$이면 사이에 들 집합의 원소의 개수가 $|D|$와 $|D| + 1$ 사이의 정수여야 하므로([[subset-of-finite-set|유한집합의 부분집합]]의 2) $D \lessdot D'$이다.

*결합 기약원.* $\{i\}$ 바로 아래에 있는 것은 $\emptyset$ 하나이다. 원소가 둘 이상인 $I_{i,j}$ 바로 아래에는 서로 다른 $I_{i+1,j}$와 $I_{i,j-1}$이 있다. $\emptyset$ 아래에는 아무것도 없다. 그러므로 [[join-irreducible-element|결합 기약원]]의 (1)의 (i)에 의해 결합 기약원은 원소가 하나인 집합 $n$개이다.

*길이.* $\lessdot$로 이은 열에서는 한 걸음마다 원소의 개수가 $1$씩 늘어난다. $|\emptyset| = 0$이고 $|X| = n$이므로 길이는 $n$이다.

**3.** $n = 1$이면 $L_1 = \{\emptyset, \{1\}\}$이고 $n = 2$이면 $L_2 = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$이므로 $L_n = \mathscr{P}(X)$이고, [[distributive-order-lattice|분배 순서격자]]의 (3)의 (i)에 의해 분배이다. $n \ge 3$이면 1에 의해 $\{1\} \vee \{3\} = \{1, 2, 3\}$이므로
$$
\begin{aligned}
&\{2\} \wedge (\{1\} \vee \{3\}) = \{2\}, \\
&(\{2\} \wedge \{1\}) \vee (\{2\} \wedge \{3\}) \\
&\quad = \emptyset \vee \emptyset = \emptyset
\end{aligned}
$$
이다. 따라서 $L_n$은 분배가 아니다.

비르코프의 표현 정리의 (4)는 $L$이 유한한 분배 순서격자이면 $0_L$에서 $1_L$까지 $\lessdot$로 이은 열의 길이가 모두 $|\operatorname{Ji}(L)|$이라고 말한다. $n \ge 3$인 $L_n$에서는 길이가 모두 $n = |\operatorname{Ji}(L_n)|$이지만 $L_n$은 분배가 아니다. 곧 길이에 관한 이 결론에서 거꾸로 분배를 끌어낼 수는 없다.
:::

:::exercise[바로 위의 원소가 하나뿐인 원소]
1. $P$가 유한 부분순서집합이면, $D$를 $P - D$로 보내는 함수는 $J(P)$의 거꾸로 된 순서 $(J(P), \supseteq)$에서 $(J((P, \succeq)), \subseteq)$로의 순서동형사상임을 보여라. 여기서 $(P, \succeq)$는 $P$의 거꾸로 된 순서이다.
2. $L$이 유한한 분배 순서격자이면, $p \lessdot q$인 $q \in L$이 꼭 하나 있는 $p \in L$의 개수는 $|\operatorname{Ji}(L)|$과 같음을 보여라.
3. 앞 문제의 $L_3$에서 두 개수를 세어, 2에서 분배라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $D \subseteq P$라 하자. $D$가 $P$의 시작 마디라는 것은 $x \preceq y$이고 $y \in D$이면 $x \in D$라는 것이고, 이것은 $x \preceq y$이고 $x \in P - D$이면 $y \in P - D$라는 것과 같다. 곧 $P - D$가 $(P, \succeq)$의 시작 마디라는 것이다. $P - (P - D) = D$이므로 $D$를 $P - D$로 보내는 함수는 $J(P)$에서 $J((P, \succeq))$로의 전단사이다. $D \supseteq D'$인 것은 정확히 $P - D \subseteq P - D'$일 때이므로 순서동형사상이다.

**2.** $L$의 거꾸로 된 순서를 $L^{*}$로 쓰자. [[order-lattice|순서격자]]의 (6)의 (i)에 의해 $L^{*}$는 순서격자이다. [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (ii)에 의해 $L$에서 $p \lessdot q$인 것은 정확히 $L^{*}$에서 $q \lessdot p$일 때이므로, [[join-irreducible-element|결합 기약원]]의 (1)의 (i)에 의해 세려는 원소는 $L^{*}$의 결합 기약원이다.

$P = \operatorname{Ji}(L)$이라 하면 [[birkhoff-representation-theorem|비르코프의 표현 정리]]의 (1)에 의해 $L$은 $J(P)$와 순서동형이다. 같은 전단사가 거꾸로 된 순서 사이의 순서동형사상이기도 하므로 $L^{*}$는 $(J(P), \supseteq)$와 순서동형이고, 1에 의해 $J((P, \succeq))$와 순서동형이다. 결합 기약원의 (5)와 (4)에 의해 $L^{*}$의 결합 기약원의 개수는 $J((P, \succeq))$의 결합 기약원의 개수, 곧 $|P| = |\operatorname{Ji}(L)|$이다.

**3.** $L_3$의 원소는 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{2, 3\}$, $\{1, 2, 3\}$의 일곱이고, 앞 문제의 2에 의해 결합 기약원은 $3$개이다. 바로 위의 원소를 적으면 다음과 같다.

- $\emptyset$ 위에는 $\{1\}$, $\{2\}$, $\{3\}$이 있고, $\{2\}$ 위에는 $\{1, 2\}$와 $\{2, 3\}$이 있다.
- $\{1\}$ 위에는 $\{1, 2\}$뿐이고, $\{3\}$ 위에는 $\{2, 3\}$뿐이다.
- $\{1, 2\}$와 $\{2, 3\}$ 위에는 저마다 $\{1, 2, 3\}$뿐이고, $\{1, 2, 3\}$ 위에는 아무것도 없다.

바로 위의 원소가 꼭 하나인 것은 $\{1\}$, $\{3\}$, $\{1, 2\}$, $\{2, 3\}$의 $4$개이고 $3$과 다르다. $L_3$은 분배가 아니므로 2와 어긋나지 않는다.
:::

:::exercise[결합 기약원이 셋인 분배 순서격자]
결합 기약원이 정확히 셋인 유한한 분배 순서격자는, 순서동형인 것을 하나로 볼 때 모두 몇 개인가? 각각의 원소의 개수를 구하라.
:::

:::solution
$L$이 그런 순서격자이면 [[birkhoff-representation-theorem|비르코프의 표현 정리]]의 (1)에 의해 $L$은 $J(\operatorname{Ji}(L))$과 순서동형이고 $\operatorname{Ji}(L)$은 원소가 셋인 부분순서집합이다. 거꾸로 $P$가 원소가 셋인 부분순서집합이면 $J(P)$는 유한한 분배 순서격자이고([[lattice-of-down-sets|시작 마디의 순서격자]]의 (1)) 그 결합 기약원은 셋이다([[join-irreducible-element|결합 기약원]]의 (4)). 비르코프의 표현 정리의 (2)의 (ii)에 의해 $J(P)$와 $J(Q)$가 순서동형인 것은 정확히 $P$와 $Q$가 순서동형일 때이다. 그러므로 원소가 셋인 부분순서집합을 순서동형을 빼고 세면 된다.

$P$의 원소가 셋이라 하고, 서로 다른 두 원소로 된 부분집합 셋 가운데 비교 가능한 것의 개수 $m$으로 나눈다.

- $m = 0$이면 $P$는 반사슬이다.
- $m = 1$이면 $x \prec y$이고 나머지 원소 $z$는 $x$, $y$와 비교 가능하지 않다.
- $m = 2$이면 비교 가능한 두 쌍은 원소 하나 $u$를 함께 갖는다. 나머지 두 원소를 $v$, $w$라 하자. $v \prec u$이고 $u \prec w$이거나 $w \prec u$이고 $u \prec v$이면 추이성에 의해 $v$와 $w$도 비교 가능해져 $m = 3$이 된다. 따라서 $u$가 $v$와 $w$보다 작거나, $u$가 $v$와 $w$보다 크다.
- $m = 3$이면 $P$는 사슬이다.

$m = 2$의 두 경우에서 앞의 것에는 최소 원소가 있고 뒤의 것에는 없으므로 둘은 순서동형이 아니다. $m$이 다르면 순서동형이 아니고, 같은 줄의 같은 경우끼리는 원소의 이름만 다르므로 순서동형이다. 따라서 모두 $5$개이다.

$|J(P)|$는 $P$의 반사슬의 개수이다(시작 마디의 순서격자의 (2)). $\emptyset$과 원소 하나짜리 셋은 언제나 반사슬이고, 원소 둘짜리 반사슬은 $3 - m$개이며, 원소가 셋인 반사슬은 $m = 0$일 때만 하나 있다. 그러므로 원소의 개수는

- 반사슬: $1 + 3 + 3 + 1 = 8$
- $m = 1$: $1 + 3 + 2 = 6$
- $m = 2$의 두 경우: 각각 $1 + 3 + 1 = 5$
- 사슬: $1 + 3 = 4$

이다.
:::
