---
written_by: Claude
status: reviewed
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.3 The incidence algebra, p. 74 — 문제 '모든 길이의 사슬을 한꺼번에 세기'의 1과 같은 식(2δ − ζ 의 역원의 값이 두 원소 사이의 사슬의 개수이다)"
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.1 The Möbius function, p. 71; 4.5.4 Computing Möbius functions, p. 77 — 문제 '시작 마디의 순서격자의 뫼비우스 함수'와 같은 결과(분배 순서격자 J(P) 의 뫼비우스 함수. 그곳의 증명은 크로스컷 정리의 따름을 쓴다)"
added: 2026-12-29
---

:::exercise[층으로 쌓은 부분순서집합]
$k$, $n_1, \dots, n_k$가 자연수라 하자. 최소 원소 $0$과 최대 원소 $1$ 사이에 층 $S_1, \dots, S_k$가 있는 부분순서집합 $P$를 생각한다. $0$, $1$과 층들은 서로 겹치지 않고 $|S_j| = n_j$이며, 같은 층의 서로 다른 두 원소는 비교 가능하지 않고, $i < j$이면 $S_i$의 모든 원소가 $S_j$의 모든 원소보다 작다.

1. $k = 2$이고 $n_1 = n_2 = 2$일 때 $0$에서 시작하는 값 $\mu_P(0, x)$를 모든 $x \in P$에서 구하라. 같은 $\mu_P(0, 1)$을 필립 홀의 정리로 다시 구하라.
2. 일반적으로 다음을 보여라.
   $$
   \begin{aligned}
   &\mu_P(0, 1) \\
   &\quad = -(1 - n_1) \cdots (1 - n_k)
   \end{aligned}
   $$
:::

:::solution
**1.** [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)에 의해, $0$에서의 값은 $1$이고 $x \ne 0$에서의 값은 $x$보다 작은 원소에서의 값을 모두 더해 부호를 바꾼 것이다. $S_1$의 두 원소에서는 $-1$이다. $S_2$의 두 원소에서는 $-(1 - 1 - 1) = 1$이다. $1$에서는 $-(1 - 1 - 1 + 1 + 1) = -1$이다.

[[philip-hall-theorem|필립 홀의 정리]]로 세면, $0$에서 $1$까지 올라가는 열은 길이 $1$인 것이 $1$개, 가운데에 원소 하나를 끼운 길이 $2$인 것이 $4$개, $S_1$과 $S_2$에서 하나씩 끼운 길이 $3$인 것이 $2 \cdot 2 = 4$개이고 더 긴 것은 없다. 따라서 $\mu_P(0, 1) = -1 + 4 - 4 = -1$이다.

**2.** $s_0 = \mu_P(0, 0) = 1$이라 하고, $1 \le j \le k$에서 $s_j$를 $0$과 $S_1, \dots, S_j$의 모든 원소 $x$에서의 $\mu_P(0, x)$의 합이라 하자. $x \in S_j$이면 $x$보다 작은 원소는 $0$과 $S_1, \dots, S_{j-1}$의 원소 전체이므로 뫼비우스 함수의 (1)의 (i)에 의해 $\mu_P(0, x) = -s_{j-1}$이다. $S_j$의 원소는 $n_j$개이므로
$$
\begin{aligned}
s_j &= s_{j-1} + n_j \cdot (-s_{j-1}) \\
&= (1 - n_j)\, s_{j-1}
\end{aligned}
$$
이다. $s_0 = 1$에서 시작해 $j$에 대한 귀납으로 $s_k = (1 - n_1)(1 - n_2) \cdots (1 - n_k)$를 얻는다. $1$보다 작은 원소는 $0$과 모든 층의 원소이므로 $\mu_P(0, 1) = -s_k$이다. 특히 원소가 하나뿐인 층이 있으면 이 값은 $0$이다.
:::

:::exercise[상사가 많아야 한 사람인 조직]
$P$가 공집합이 아닌 유한 부분순서집합이고, $y \preceq x$인 모든 $x, y \in P$에서 구간 $[y, x]$가 사슬이라 하자. $G$는 덧셈 표기로 쓰는 아벨군이고 $f, g : P \to G$는 모든 $x \in P$에서 $g(x) = \sum_{y \preceq x} f(y)$인 함수이다.

1. 모든 $x \in P$에서 다음이 성립함을 보여라.
   $$
   f(x) = g(x) - \sum_{\substack{y \in P \\ y \lessdot x}} g(y)
   $$
2. 어느 회사에서 $B$와 $C$의 상사는 $A$, $D$와 $E$의 상사는 $B$, $F$의 상사는 $C$이다. 자기와 자기 아래의 모든 사람이 판 물건의 개수가 $A$, $B$, $C$, $D$, $E$, $F$에서 차례로 $30$, $14$, $8$, $4$, $7$, $5$이다. 저마다 스스로 판 개수를 구하라.
3. 구간이 모두 사슬이라는 가정을 빼면 1이 성립하지 않는 예를 하나 들어라.
:::

:::solution
**1.** [[mobius-inversion-on-a-poset|부분순서집합 위의 뫼비우스 반전]]의 (1)에 의해 $f(x) = \sum_{y \preceq x} \mu_P(y, x) \cdot g(y)$이다. $[y, x]$가 사슬이므로 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (4)에 의해 $\mu_P(y, x)$는 $y = x$일 때 $1$, $y \lessdot x$일 때 $-1$, 그 밖에는 $0$이다. $0$이 아닌 항만 남기면 주장하는 식이다.

**2.** 사람 $y$가 $x$이거나 $x$의 아래에 있을 때 $y \preceq x$로 정한다. $D \prec B \prec A$, $E \prec B \prec A$, $F \prec C \prec A$이고 이 밖에 비교 가능한 서로 다른 두 사람은 없다. 어느 사람에서 출발해도 위에 있는 사람들이 한 줄로 늘어서므로 모든 구간 $[y, x]$는 사슬이다. 주어진 수가 $g$이고 구하는 것이 $f$이므로 1에 의해
$$
\begin{aligned}
f(D) &= 4, \quad f(E) = 7, \quad f(F) = 5, \\
f(B) &= 14 - 4 - 7 = 3, \\
f(C) &= 8 - 5 = 3, \\
f(A) &= 30 - 14 - 8 = 8
\end{aligned}
$$
이다. 모두 더하면 $30$이 되어 $g(A)$와 맞는다.

**3.** $P = \mathscr{P}(\{1, 2\})$에 포함을 순서로 주고 $G = \mathbb{Z}$라 하며, $f$의 값을 모두 $1$이라 하자. $g(\emptyset) = 1$, $g(\{1\}) = g(\{2\}) = 2$, $g(\{1, 2\}) = 4$이다. $x = \{1, 2\}$에서 1의 오른쪽은 $4 - 2 - 2 = 0$이고 $f(x) = 1$과 다르다. 구간 $[\emptyset, \{1, 2\}]$이 사슬이 아니다.
:::

:::exercise[가로세로로 쌓은 합에서 한 칸 되찾기]
$m$, $n$이 자연수이고 $G$가 덧셈 표기로 쓰는 아벨군이며 $f : \{1, \dots, m\} \times \{1, \dots, n\} \to G$가 함수라 하자. $0 \le i \le m$, $0 \le j \le n$인 정수 $i$, $j$에 대하여 $g(i, j)$를 $1 \le k \le i$, $1 \le l \le j$인 모든 $(k, l)$에서의 $f(k, l)$의 합이라 하자. $i = 0$이거나 $j = 0$이면 $g(i, j) = 0$이다.

1. $\{1, \dots, m\} \times \{1, \dots, n\}$에 곱의 순서를 주고 뫼비우스 반전을 써서, $1 \le i \le m$, $1 \le j \le n$이면
   $$
   \begin{aligned}
   f(i, j) = {}& g(i, j) - g(i - 1, j) \\
   &- g(i, j - 1) \\
   &+ g(i - 1, j - 1)
   \end{aligned}
   $$
   임을 보여라.
2. $m = n = 3$이고 $G = \mathbb{Z}$이며 $g(i, j)$가 다음 표의 $i$행 $j$열의 수일 때 $f$의 값을 모두 구하라.
   $$
   \begin{array}{c|ccc}
    & 1 & 2 & 3 \\ \hline
   1 & 1 & 3 & 3 \\
   2 & 4 & 6 & 7 \\
   3 & 6 & 9 & 14
   \end{array}
   $$
:::

:::solution
**1.** $A = \{1, \dots, m\}$과 $B = \{1, \dots, n\}$에 수의 순서를 주고 $P = A \times B$에 곱의 순서를 준다. $(k, l) \preceq (i, j)$인 것은 정확히 $k \le i$이고 $l \le j$일 때이므로, $P$의 원소 $(i, j)$에서 $g(i, j)$는 $(k, l) \preceq (i, j)$인 $(k, l)$에서의 $f(k, l)$의 합이다. [[mobius-inversion-on-a-poset|부분순서집합 위의 뫼비우스 반전]]의 (1)과 [[mobius-function-of-a-product-poset|곱의 뫼비우스 함수]]의 (1)의 (ii)에 의해 $f(i, j)$는 $(k, l) \preceq (i, j)$인 $(k, l)$에서의
$$
\mu_A(k, i)\, \mu_B(l, j) \cdot g(k, l)
$$
의 합이다. $A$와 $B$는 사슬이므로 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (4)에 의해 $\mu_A(k, i)$는 $k = i$이면 $1$, $k = i - 1$이면 $-1$, 그 밖에는 $0$이고 $\mu_B(l, j)$도 같다. 따라서 $0$이 아닐 수 있는 항은 $k \in \{i, i - 1\}$, $l \in \{j, j - 1\}$인 것뿐이고, 계수는 $(i, j)$에서 $1$, $(i - 1, j)$와 $(i, j - 1)$에서 $-1$, $(i - 1, j - 1)$에서 $1$이다. $i = 1$이나 $j = 1$이어서 이 가운데 $P$에 없는 자리가 있으면 그 항은 합에 나오지 않는데, 그 자리의 $g$의 값을 $0$으로 정했으므로 식은 그대로 맞다.

**2.** 첫 행은 $1$, $3 - 1 = 2$, $3 - 3 = 0$이다. 둘째 행은
$$
\begin{aligned}
&4 - 1 = 3, \\
&6 - 3 - 4 + 1 = 0, \\
&7 - 3 - 6 + 3 = 1
\end{aligned}
$$
이고 셋째 행은
$$
\begin{aligned}
&6 - 4 = 2, \\
&9 - 6 - 6 + 4 = 1, \\
&14 - 7 - 9 + 6 = 4
\end{aligned}
$$
이다. 아홉 값을 더하면 $3 + 4 + 7 = 14 = g(3, 3)$이다.
:::

:::exercise[모든 길이의 사슬을 한꺼번에 세기]
$P$가 공집합이 아닌 유한 부분순서집합이고 $x \preceq y$라 하자. 길이 $k \ge 0$을 정하지 않고 $x = x_0 \prec x_1 \prec \dots \prec x_k = y$인 $P$의 원소의 열을 모두 센 개수를 $t(x, y)$라 하자.

1. $\operatorname{Inc}(P, \mathbb{Z})$에서 $\delta_P + (\delta_P - \zeta_P)$는 가역원이고 그 역원의 $(x, y)$에서의 값이 $t(x, y)$임을 보여라.
2. $x \prec y$이면 $t(x, y) = \sum_{z \in [x, y] - \{y\}} t(x, z)$임을 보여라.
3. $n \ge 1$이고 $x_0 \prec x_1 \prec \dots \prec x_n$이 사슬 $P$의 원소 전부일 때 $t(x_0, x_n)$을 구하라.
4. $P = \mathscr{P}(\{1, 2, 3\})$에 포함을 순서로 줄 때 $t(\emptyset, \{1, 2, 3\})$을 구하라.
:::

:::solution
**1.** $\nu = \delta_P - \zeta_P$라 하면 모든 $x \in P$에서 $\nu(x, x) = 0$이다. [[incidence-algebra|입사대수]]의 (2)의 (ii)에 의해 $\delta_P + \nu$는 가역원이고 그 역원은 $0 \le k \le |P|$인 정수 $k$에 대한 $(-1)^k \cdot \nu^k$의 합이다. $\nu = -(\zeta_P - \delta_P)$이므로 $(-1)^k \cdot \nu^k = (\zeta_P - \delta_P)^k$이다. 입사대수의 (4)의 (ii)에 의해 $(\zeta_P - \delta_P)^k(x, y)$는 길이가 $k$인 열의 개수이고, [[philip-hall-theorem|필립 홀의 정리]]의 진술에 의해 $k \ge |P|$이면 그런 열이 없다. 따라서 역원의 $(x, y)$에서의 값은 길이를 정하지 않고 센 열의 개수 $t(x, y)$이다.

**2.** $f = \delta_P + (\delta_P - \zeta_P)$라 하면 $f(y, y) = 1$이고 $z \prec y$이면 $f(z, y) = -1$이다. 1에 의해 $t$가 $f$의 역원이므로 입사대수의 (3)의 (iii)에 의해
$$
\begin{aligned}
t(x, y) &= -\sum_{\substack{z \in [x, y] \\ z \ne y}} t(x, z) \cdot (-1) \\
&= \sum_{\substack{z \in [x, y] \\ z \ne y}} t(x, z)
\end{aligned}
$$
이다.

**3.** $t(x_0, x_n) = 2^{n-1}$이다. $n$에 대한 귀납으로 보인다. $t(x_0, x_0) = 1$이므로 2에 의해 $t(x_0, x_1) = 1 = 2^0$이다. $n \ge 1$에서 성립하면, 2를 $x_{n+1}$에 쓴 합은 $x_n$에 쓴 합에 $t(x_0, x_n)$을 더한 것이므로
$$
\begin{aligned}
t(x_0, x_{n+1}) &= t(x_0, x_n) + t(x_0, x_n) \\
&= 2 \cdot 2^{n-1} = 2^n
\end{aligned}
$$
이다.

**4.** 2로 작은 집합부터 값을 구한다. $t(\emptyset, \emptyset) = 1$이고, 원소가 하나인 집합에서는 $1$이다. 원소가 둘인 집합에서는 $\emptyset$과 원소 하나짜리 둘에서의 값을 더해 $1 + 2 = 3$이다. $\{1, 2, 3\}$에서는 $1 + 3 \cdot 1 + 3 \cdot 3 = 13$이다. 따라서 답은 $13$이다.
:::

:::exercise[이어진 정수의 집합의 뫼비우스 함수]
$n$이 자연수이고 $X_n = \{1, \dots, n\}$이라 하자. $L_n$은 $\emptyset$과, $1 \le i \le j \le n$인 정수 $i$, $j$에 대한 $I_{i,j} = \{k \in \mathbb{Z} : i \le k \le j\}$ 전체의 집합에 포함 관계로 순서를 준 것이다. $L_n$은 교집합으로 닫혀 있고 $X_n$을 원소로 가지므로 순서격자이다([[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (2)). 바이스너의 정리에서 $a = \{1\}$로 두어, $\mu_{L_n}(\emptyset, X_n)$이 $n = 1$이면 $-1$, $n = 2$이면 $1$, $n \ge 3$이면 $0$임을 보여라.
:::

:::solution
$m_n = \mu_{L_n}(\emptyset, X_n)$으로 쓰자. $L_1 = \{\emptyset, X_1\}$에서 $\emptyset \lessdot X_1$이므로 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (2)에 의해 $m_1 = -1$이다.

$n \ge 2$라 하고 $a = \{1\}$이라 하자. $a \ne \emptyset$이므로 [[weisner-theorem|바이스너의 정리]]의 (2)를 쓸 수 있다. $D \ne X_n$이고 $D \vee a = X_n$인 $D \in L_n$을 찾는다. $n \in D$이면 $D \vee a$는 $1$과 $n$을 원소로 갖는 $L_n$의 원소이므로 $X_n$이다. $n \notin D$이면 $D \cup \{1\} \subseteq I_{1,n-1}$이고 $I_{1,n-1} \in L_n$이므로 $D \vee a \ne X_n$이다. 따라서 그런 $D$는 $2 \le i \le n$인 $I_{i,n}$ 전체이고
$$
m_n = -\sum_{i=2}^{n} \mu_{L_n}(\emptyset, I_{i,n})
$$
이다.

$I_{i,n}$은 원소가 $k = n - i + 1$개이다. 구간 $[\emptyset, I_{i,n}]$은 $\emptyset$과, $I_{i,n}$의 부분집합인 $I_{p,q}$ 전체로 되어 있고, 각 수에서 $i - 1$을 빼면 $L_k$로의 순서동형사상이 된다. 그러므로 뫼비우스 함수의 (3)의 (i)과 (ii)에 의해 $\mu_{L_n}(\emptyset, I_{i,n}) = m_k$이다. $i$가 $2$부터 $n$까지 움직이면 $k$는 $n - 1$부터 $1$까지 움직이므로
$$
m_n = -(m_1 + m_2 + \dots + m_{n-1})
$$
이다. 이것으로 $m_2 = 1$이고 $m_3 = -(-1 + 1) = 0$이다. $n \ge 4$이고 $3 \le k < n$인 모든 $k$에서 $m_k = 0$이면 $m_n = -(m_1 + m_2) = 0$이다. [[strong-induction|강한 귀납법]]에 의해 $n \ge 3$인 모든 $n$에서 $m_n = 0$이다.
:::

:::exercise[시작 마디의 순서격자의 뫼비우스 함수]
$P$가 유한 부분순서집합이고 $D, D' \in J(P)$, $D \subseteq D'$이라 하자. $Q = D' - D$에 $P$의 순서를 제한한 순서를 준다.

1. $S$를 $D \cup S$로 보내는 함수는 $J(Q)$에서 $J(P)$의 구간 $[D, D']$으로의 순서동형사상임을 보여라.
2. $Q$가 반사슬이면 $\mu_{J(P)}(D, D') = (-1)^{|Q|}$이고, 반사슬이 아니면 $\mu_{J(P)}(D, D') = 0$임을 보여라.
:::

:::solution
**1.** $S \in J(Q)$라 하자. $D \cup S$가 $P$의 시작 마디임을 보인다. $x \preceq y$이고 $y \in D \cup S$라 하자. $y \in D$이면 $x \in D$이다. $y \in S$이면 $y \in D'$이므로 $x \in D'$이고, $x \in D$이거나 $x \in Q$이다. 뒤의 경우에는 $S$가 $Q$의 시작 마디이므로 $x \in S$이다. 따라서 $D \cup S \in J(P)$이고 $D \subseteq D \cup S \subseteq D'$이다.

거꾸로 $H \in [D, D']$이면 $H - D \subseteq Q$이고, $x \in Q$, $y \in H - D$, $x \preceq y$이면 $x \in H$이고 $x \notin D$이므로 $H - D$는 $Q$의 시작 마디이다. $S \cap D = \emptyset$이므로 $S$를 $D \cup S$로 보내는 것과 $H$를 $H - D$로 보내는 것은 서로 역함수이다. $S \subseteq S'$인 것은 정확히 $D \cup S \subseteq D \cup S'$일 때이므로 순서동형사상이다.

**2.** 1과 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (3)의 (i), (ii)에 의해 $\mu_{J(P)}(D, D') = \mu_{J(Q)}(\emptyset, Q)$이다.

*$Q$가 반사슬일 때.* $Q$의 모든 부분집합이 시작 마디이므로 $J(Q) = \mathscr{P}(Q)$이고, [[mobius-function-of-a-product-poset|곱의 뫼비우스 함수와 부분집합의 뫼비우스 함수]]의 (2)에 의해 값은 $(-1)^{|Q|}$이다. $Q = \emptyset$이면 $1$이다.

*$Q$가 반사슬이 아닐 때.* $u \prec y$인 $u, y \in Q$가 있다. [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (1)의 (i)에 의해 $b \preceq u$인 $Q$의 극소 원소 $b$가 있고 $b \prec y$이다. $b$가 극소이므로 $a = \{b\}$는 $Q$의 시작 마디이고 $a \ne \emptyset$이다. $J(Q)$는 순서격자이고 $\vee$는 합집합이다([[lattice-of-down-sets|시작 마디의 순서격자]]의 (1)).

$S \in J(Q)$가 $S \ne Q$이고 $S \cup \{b\} = Q$를 만족한다고 하자. 그러면 $S = Q - \{b\}$이다. $y \ne b$이므로 $y \in S$이고, $b \prec y$이며 $S$가 시작 마디이므로 $b \in S$가 되어 모순이다. 곧 그런 $S$는 없다. [[weisner-theorem|바이스너의 정리]]의 (2)의 오른쪽이 빈 합이므로 $\mu_{J(Q)}(\emptyset, Q) = 0$이다.
:::

:::exercise[바이스너의 정리에서 순서격자라는 가정]
$P = \{0, a, b, c, d, 1\}$에서 $0$이 최소 원소, $1$이 최대 원소이고 나머지에서 $x \prec y$인 쌍은 $a \prec c$, $a \prec d$, $b \prec c$, $b \prec d$뿐이라 하자. $\{x, a\}$의 상한이 있고 그것이 $1$인 $x \in P - \{1\}$을 모두 찾고, 바이스너의 정리의 (2)의 식을 이 $P$에 그대로 쓰면 틀린 값이 나옴을 보여라.
:::

:::solution
$P - \{1\}$의 원소를 차례로 본다. $\{0, a\}$와 $\{a, a\}$의 상한은 $a$이고, $a \prec c$, $a \prec d$이므로 $\{c, a\}$의 상한은 $c$, $\{d, a\}$의 상한은 $d$이다. $\{b, a\}$의 상계는 $c$, $d$, $1$인데 $c$와 $d$가 비교 가능하지 않고 $1$은 $c$ 이하가 아니므로 이 가운데 최소 원소가 없다. 곧 $\{b, a\}$에는 상한이 없다. 따라서 찾는 $x$는 하나도 없고, [[weisner-theorem|바이스너의 정리]]의 (2)의 오른쪽을 이 $x$들 위의 합으로 읽으면 빈 합 $0$이다.

그러나 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)으로 구하면 $\mu_P(0, 0) = 1$, $\mu_P(0, a) = \mu_P(0, b) = -1$, $\mu_P(0, c) = \mu_P(0, d) = -(1 - 1 - 1) = 1$이므로
$$
\begin{aligned}
\mu_P(0, 1) &= -(1 - 1 - 1 + 1 + 1) \\
&= -1
\end{aligned}
$$
이다. $P$는 유한하고 최소 원소와 최대 원소가 있지만 $\{a, b\}$의 상한이 없어 순서격자가 아니다. 바이스너의 정리에서 순서격자라는 가정을 "최소 원소와 최대 원소가 있다"로 바꿀 수 없다.
:::
