---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.4.2 Mantel's theorem, Exercise 2.4 와 Remark 2.4.10, p. 25 — 문제 '삼각형의 개수의 아래쪽 어림'과 같은 부등식. 출처의 힌트가 변마다 두 끝을 함께 갖는 삼각형을 세고 제곱의 합을 어림하는 것이고, 풀이도 이 길이다. 출처는 이 부등식을 'Moon–Moser inequality for triangles' 라 부른다"
  - ref: frankl-katona-circle
    loc: "4 Multiply intersecting families, Definition 4.1 과 Theorem 4.2, p. 8; Corollary 4.6 앞의 문장, p. 10 — 문제 '합집합이 전체가 되지 않는 집합족'의 조건은 Definition 4.1 의 r = 2 인 경우이다. 여집합으로 옮기면 만나는 집합족이 된다는 것은 p. 10 의 문장에 있다"
  - ref: frankl-katona-circle
    loc: "6 Excluded subposets, Definition 6.1, Example 6.2, Theorem 6.3, p. 14 — 문제 '차례로 들어가는 세 집합이 없는 집합족'은 길이가 정해진 사슬이 없는 집합족의 크기에 관한 Theorem 6.3 과 같은 주제이다. 가운데 두 크기의 부분집합을 모으는 예는 Example 6.2 의 집합족 가운데 하나이다"
added: 2026-12-23
---

:::exercise[꼭짓점이 열 개인 그래프에서 서로 인접한 꼭짓점]
$G = (V, E)$가 꼭짓점이 $10$개인 그래프라 하자.

1. $t_3(10)$과 $t_4(10)$을 구하라.
2. $|E| \ge 38$이면 원소가 $5$개인 서로 인접한 꼭짓점의 집합이 있음을 보여라. $|E| = 37$에서는 어떤가?
3. $|E| = 35$라는 것만 알 때, $\omega(G) \ge 4$라고 말할 수 있는가? $\omega(G) \ge 5$라고 말할 수 있는가?
:::

:::solution
1. [[turan-graph|투란 그래프]]의 (5)를 쓴다. $10 = 3 \cdot 3 + 1$이므로 $r = 3$, $s = 1$에서
   $$
   \begin{aligned}
   6 \cdot t_3(10) &= 2 \cdot 10^2 - 1 \cdot 2 \\
   &= 198
   \end{aligned}
   $$
   이고 $t_3(10) = 33$이다. $10 = 4 \cdot 2 + 2$이므로 $r = 4$, $s = 2$에서
   $$
   \begin{aligned}
   8 \cdot t_4(10) &= 3 \cdot 10^2 - 2 \cdot 2 \\
   &= 296
   \end{aligned}
   $$
   이고 $t_4(10) = 37$이다.

2. $|E| \ge 38 > t_4(10)$이므로 [[turan-theorem|투란 정리]]의 (1)에 의해 원소가 $5$개인 서로 인접한 꼭짓점의 집합이 있다. $|E| = 37$이면 그렇지 않을 수 있다. $T_4(10)$은 꼭짓점이 $10$개이고 변이 $37$개이며, 투란 그래프의 (3)에 의해 $\omega(T_4(10)) = 4$이다.

3. $35 > 33 = t_3(10)$이므로 투란 정리의 (1)에 의해 $\omega(G) \ge 4$이다. $\omega(G) \ge 5$라고는 말할 수 없다. $T_4(10)$에서 변 두 개를 지운 그래프 $H$는 변이 $35$개이다. $H$의 서로 인접한 꼭짓점의 집합은 $T_4(10)$에서도 서로 인접한 꼭짓점의 집합이므로 $\omega(H) \le 4$이다.
:::

:::exercise[삼각형이 없는 그래프의 이웃 집합]
$G = (V, E)$가 삼각형이 없는 그래프이고 $n = |V|$라 하자.

1. 모든 $v \in V$에서 $\Gamma_G(v)$가 안정집합임을 보이고, $\Delta(G) \le \alpha(G)$를 보여라.
2. $2|E| \le n \cdot \alpha(G)$를 보여라.
3. 변이 하나 이상 있고 2의 등호가 성립하는 그래프의 예를 하나 들어라.
4. 꼭짓점이 $10$개이고 변이 $21$개인 삼각형 없는 그래프에는 원소가 $5$개인 안정집합이 있음을 보여라.
:::

:::solution
1. $u$, $w$가 $\Gamma_G(v)$의 서로 다른 두 원소이고 인접한다고 하자. $u$와 $w$는 모두 $v$와 인접하므로 $\{u, v, w\}$는 서로 인접한 세 꼭짓점의 집합, 곧 삼각형이다. 이것은 가정에 어긋난다. 따라서 $\Gamma_G(v)$의 서로 다른 두 원소는 인접하지 않고, $\Gamma_G(v)$는 안정집합이다($\Gamma_G(v) = \emptyset$이어도 그렇다). [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)에 의해 $|\Gamma_G(v)| \le \alpha(G)$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = |\Gamma_G(v)| \le \alpha(G)$이다. $v$는 아무 꼭짓점이었으므로 $\Delta(G) \le \alpha(G)$이다.

2. 차수와 악수 보조정리의 (2)와 1에 의해
   $$
   \begin{aligned}
   2|E| &= \sum_{v \in V} \deg_G(v) \\
   &\le n \cdot \alpha(G)
   \end{aligned}
   $$
   이다.

3. $V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프를 보자. 이웃 집합은 $\{2, 5\}$, $\{1, 3\}$, $\{2, 4\}$, $\{3, 5\}$, $\{1, 4\}$이고 어느 것도 변이 아니므로 삼각형이 없다. $\{1, 3\}$은 안정집합이다. $S$가 안정집합이면 $S$의 원소마다 붙은 변이 두 개 있고, 한 변이 $S$의 두 원소에 함께 붙어 있을 수는 없으므로 $2|S| \le 5$이고 $|S| \le 2$이다. 따라서 $\alpha(G) = 2$이고 $2|E| = 10 = 5 \cdot 2$이다.

4. 2에 의해 $42 \le 10 \cdot \alpha(G)$이다. $\alpha(G)$는 정수이므로 $\alpha(G) \ge 5$이고, 동질 부분집합의 (1)의 (iii)에 의해 원소가 $5$개인 안정집합이 있다.
:::

:::exercise[원소가 하나인 집합을 품는 반사슬]
$X$가 원소를 $n$개 갖는 집합이고 $n \ge 1$이라 하자. $x \in X$이고, $X$의 집합족 $\mathcal{F}$가 반사슬이며 $\{x\} \in \mathcal{F}$라 하자. $n - 1$을 $2$로 나눈 몫을 $m$이라 하자.

1. $|\mathcal{F}| \le 1 + C(n - 1, m)$임을 보여라.
2. $n \ge 2$이면 등호가 성립하는 $\mathcal{F}$가 있음을 보여라.
3. $n = 1$이면 등호가 성립하는 $\mathcal{F}$가 있는가?
:::

:::solution
1. $F \in \mathcal{F}$이고 $F \ne \{x\}$라 하자. $x \in F$이면 $\{x\} \subseteq F$이고 [[lym-inequality|반사슬과 LYM 부등식]]의 (1)의 (i)에 의해 $F = \{x\}$가 되므로 모순이다. 따라서 $x \notin F$이고 $F \subseteq X - \{x\}$이다. 곧 $\mathcal{F} - \{\{x\}\}$는 원소가 $n - 1$개인 집합 $X - \{x\}$의 집합족이고, 그 항목의 (1)의 (ii)에 의해 반사슬이다. [[sperner-theorem|스퍼너 정리]]의 (2)에 의해 이 집합족의 원소는 $C(n - 1, m)$개 이하이다. $\{x\}$ 하나를 더하면 구하는 부등식이다.

2. *$n \ge 3$인 경우.* $n - 1 \ge 2$이므로 $m \ge 1$이다.
   $$
   \mathcal{F} = \{\{x\}\} \cup \mathscr{P}_m(X - \{x\})
   $$
   로 두자. $x$를 원소로 갖는 것은 $\{x\}$뿐이므로 두 부분은 서로소이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]에 의해 $|\mathcal{F}| = 1 + C(n - 1, m)$이다. 반사슬인지 보자. $\mathscr{P}_m(X - \{x\})$는 반사슬과 LYM 부등식의 (1)의 (iv)에 의해 반사슬이다. $A \in \mathscr{P}_m(X - \{x\})$이면 $x \notin A$이므로 $\{x\} \subseteq A$가 아니고, $A \subseteq \{x\}$라면 $x \notin A$에서 $A = \emptyset$인데 $|A| = m \ge 1$이므로 이것도 아니다. 따라서 $\mathcal{F}$는 반사슬이다.

   *$n = 2$인 경우.* $m = 0$이고 $C(1, 0) = 1$이다. $X = \{x, y\}$라 하면 $\mathcal{F} = \{\{x\}, \{y\}\}$는 원소가 둘인 반사슬이고 $2 = 1 + C(1, 0)$이다. (이때 $\{x\}$에 $\mathscr{P}_0(\{y\}) = \{\emptyset\}$을 더하면 $\emptyset \subseteq \{x\}$여서 반사슬이 되지 않는다.)

3. 없다. $n = 1$이면 $m = 0$이고 1의 오른쪽은 $1 + C(0, 0) = 2$이다. 그런데 $X = \{x\}$이므로 $\{x\} = X \in \mathcal{F}$이고, 반사슬과 LYM 부등식의 (1)의 (iii)에 의해 $\mathcal{F} = \{\{x\}\}$이다. 곧 $|\mathcal{F}| = 1$이다.
:::

:::exercise[길이가 1 이상인 벡터들의 짧은 합]
$W$가 내적공간([[inner-product-space|내적과 내적공간]])이고 $n$이 자연수이며, $v_1, \dots, v_n \in W$가 모든 $i$에서 $\lVert v_i \rVert \ge 1$인 벡터라 하자. 같은 벡터가 여러 번 나와도 된다.

1. $u, v, w \in W$이면
   $$
   \begin{aligned}
   &\lVert u + v \rVert^2 + \lVert v + w \rVert^2 \\
   &\qquad + \lVert u + w \rVert^2 \\
   &\quad = \lVert u + v + w \rVert^2 \\
   &\qquad + \lVert u \rVert^2 + \lVert v \rVert^2 + \lVert w \rVert^2
   \end{aligned}
   $$
   임을 보여라.
2. $i < j$이고 $\lVert v_i + v_j \rVert < 1$인 순서쌍 $(i, j)$의 개수를 $N$이라 하면 $4N \le n^2$임을 보여라.
3. $W \ne \{0_W\}$라 하자. $n = 2m$이면 $N = m^2$이고 $n = 2m + 1$이면 $N = m(m + 1)$인 벡터들을 찾아라.
:::

:::solution
1. [[norm-in-inner-product-space|내적공간의 노름]]의 (5)에 의해 왼쪽은
   $$
   \begin{aligned}
   &2\lVert u \rVert^2 + 2\lVert v \rVert^2 + 2\lVert w \rVert^2 \\
   &\quad + 2\langle u, v \rangle + 2\langle v, w \rangle \\
   &\quad + 2\langle u, w \rangle
   \end{aligned}
   $$
   이다. 같은 (5)를 $u + v$와 $w$에, 다시 $u$와 $v$에 쓰면
   $$
   \begin{aligned}
   &\lVert u + v + w \rVert^2 \\
   &\quad = \lVert u \rVert^2 + \lVert v \rVert^2 + \lVert w \rVert^2 \\
   &\qquad + 2\langle u, v \rangle + 2\langle u, w \rangle \\
   &\qquad + 2\langle v, w \rangle
   \end{aligned}
   $$
   이므로 두 식을 견주면 된다.

2. $V = \{1, \dots, n\}$이고, 서로 다른 $i$, $j$가 인접하는 것이 정확히 $\lVert v_i + v_j \rVert < 1$일 때인 그래프 $G$를 생각하자. 변의 개수가 $N$이다.

   $G$에 삼각형 $\{i, j, l\}$이 있다고 하자. $u = v_i$, $v = v_j$, $w = v_l$로 두면 1의 왼쪽은 $3$보다 작다. 그런데 오른쪽은 $\lVert u \rVert^2 + \lVert v \rVert^2 + \lVert w \rVert^2 \ge 3$ 이상이므로 모순이다. 따라서 $G$에는 삼각형이 없고, [[mantel-theorem|만텔 정리]]의 (2)에 의해 $4N \le n^2$이다.

3. $0_W$가 아닌 벡터를 정규화한 단위벡터 $u$를 잡자(내적공간의 노름의 (4)). $n = 2m$이면 $v_1, \dots, v_n$ 가운데 $m$개를 $u$, 나머지 $m$개를 $-u$로 두고, $n = 2m + 1$이면 $m$개를 $u$, 나머지 $m + 1$개를 $-u$로 둔다. $u + (-u) = 0_W$의 노름은 $0$이고, $\lVert u + u \rVert = \lVert (-u) + (-u) \rVert = 2$이다. 따라서 합의 노름이 $1$보다 작은 쌍은 $u$와 $-u$를 하나씩 고른 쌍이고, 그 개수는 각각 $m^2$, $m(m + 1)$이다.
:::

:::exercise[삼각형의 개수의 아래쪽 어림]
$G = (V, E)$가 그래프이고 $n = |V|$이며, $G$의 삼각형의 개수를 $t$라 하자.

1. $\{u, v\} \in E$이면 $u$와 $v$를 원소로 갖는 삼각형이 $\deg_G(u) + \deg_G(v) - n$개 이상 있음을 보여라.
2. $n \sum_{v \in V} \deg_G(v)^2 \ge 4|E|^2$임을 보여라.
3. $3nt \ge |E|\,(4|E| - n^2)$임을 보여라.
4. 꼭짓점이 $10$개이고 변이 $26$개인 그래프에는 삼각형이 $4$개 이상 있음을 보여라.
:::

:::solution
1. $u$, $v$를 원소로 갖는 삼각형은 $\{u, v, w\}$이고 $w \in \Gamma_G(u) \cap \Gamma_G(v)$인 것이다. $w$마다 다른 삼각형이 나오므로 그 개수는 $|\Gamma_G(u) \cap \Gamma_G(v)|$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)과 $\Gamma_G(u) \cup \Gamma_G(v) \subseteq V$에 의해
   $$
   \begin{aligned}
   &|\Gamma_G(u) \cap \Gamma_G(v)| \\
   &\quad = \deg_G(u) + \deg_G(v) \\
   &\qquad - |\Gamma_G(u) \cup \Gamma_G(v)| \\
   &\quad \ge \deg_G(u) + \deg_G(v) - n
   \end{aligned}
   $$
   이다.

2. $k = |E|$로 두면 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해 $\sum_{v \in V} \deg_G(v) = 2k$이다. 따라서
   $$
   \begin{aligned}
   0 &\le \sum_{v \in V} \bigl(n \deg_G(v) - 2k\bigr)^2 \\
   &= n^2 \sum_{v \in V} \deg_G(v)^2 \\
   &\qquad - 4nk \cdot 2k + n \cdot 4k^2 \\
   &= n^2 \sum_{v \in V} \deg_G(v)^2 - 4nk^2
   \end{aligned}
   $$
   이고, $n \ge 1$로 나누면 된다.

3. $e \in E$이고 $T$가 $e \subseteq T$인 삼각형인 순서쌍 $(e, T)$를 두 가지로 세자([[double-counting|두 가지로 세기 (곱의 원리)]]의 (3)). 삼각형 하나에 들어 있는 변은 $3$개이므로 이런 순서쌍은 $3t$개이다. 한편 1에 의해
   $$
   \begin{aligned}
   &3t \ge \\
   &\sum_{\{u, v\} \in E} \bigl(\deg_G(u) + \deg_G(v)\bigr) \\
   &\quad - n|E|
   \end{aligned}
   $$
   이다. 오른쪽의 합에서 $\deg_G(v)$는 $v$에 붙은 변마다 한 번씩, 모두 $\deg_G(v)$번 나오므로 그 합은 $\sum_{v \in V} \deg_G(v)^2$이다. 2를 쓰면
   $$
   \begin{aligned}
   3nt &\ge n \sum_{v \in V} \deg_G(v)^2 - n^2|E| \\
   &\ge 4|E|^2 - n^2|E|
   \end{aligned}
   $$
   이다.

4. 3에 의해 $30t \ge 26 \cdot (104 - 100) = 104$이다. $t$는 정수이고 $30 \cdot 3 = 90 < 104$이므로 $t \ge 4$이다.

$4|E| > n^2$이면 3의 오른쪽이 양수이므로 삼각형이 있다. 이것은 만텔 정리의 (2)의 대우이다. $4|E| \le n^2$이면 3은 $t \ge 0$보다 더 말해 주는 것이 없다. $n \ge 3$이고 $G$가 완전그래프이면 $t = C(n, 3)$, $|E| = C(n, 2)$이고 3의 양쪽은 모두 $\frac{n^2(n - 1)(n - 2)}{2}$이므로 등호가 성립한다.
:::

:::exercise[합집합이 전체가 되지 않는 집합족]
$X$가 원소를 $n$개 갖는 집합이고 $n \ge 1$이라 하자. $\mathcal{F} \subseteq \mathscr{P}(X)$이고, 모든 $F, G \in \mathcal{F}$에서 $F \cup G \ne X$라 하자($F = G$인 경우도 포함한다).

1. $|\mathcal{F}| \le 2^{n - 1}$이고, 등호가 성립하는 $\mathcal{F}$가 있음을 보여라.
2. $k$가 $n \le 2k$이고 $k \le n - 1$인 정수이며 $\mathcal{F} \subseteq \mathscr{P}_k(X)$라 하자. $|\mathcal{F}| \le C(n - 1, k)$이고, 등호가 성립하는 $\mathcal{F}$가 있음을 보여라.
3. 2에서 가정 $n \le 2k$를 빼면 결론이 거짓일 수 있음을 보여라.
:::

:::solution
$\mathcal{G} = \{X - F : F \in \mathcal{F}\}$로 두자. $F$를 $X - F$로 보내는 것은 $\mathscr{P}(X)$에서 자신으로의 전단사이므로 $|\mathcal{G}| = |\mathcal{F}|$이다. $F, G \in \mathcal{F}$이면
$$
\begin{aligned}
&(X - F) \cap (X - G) \\
&\quad = X - (F \cup G) \ne \emptyset
\end{aligned}
$$
이므로 $\mathcal{G}$는 [[intersecting-family|만나는 집합족]]이다.

1. 만나는 집합족의 (2)에 의해 $|\mathcal{F}| = |\mathcal{G}| \le 2^{n - 1}$이다. $x \in X$를 하나 잡고 $\mathcal{F} = \mathscr{P}(X - \{x\})$로 두면 어느 두 원소의 합집합에도 $x$가 없으므로 조건이 성립하고, $|\mathcal{F}| = 2^{n - 1}$이다.

2. $l = n - k$로 두면 $\mathcal{G} \subseteq \mathscr{P}_l(X)$이고, 가정에 의해 $1 \le l$이고 $2l = 2n - 2k \le n$이다. [[erdos-ko-rado-theorem|에르되시–고–라도 정리]]의 (2)에 의해 $|\mathcal{G}| \le C(n - 1, l - 1)$이다. $(n - 1) - (l - 1) = k$이므로 [[binomial-coefficient|이항계수]]의 (3)에 의해 이 수는 $C(n - 1, k)$이다. $x \in X$를 잡고 $\mathcal{F} = \mathscr{P}_k(X - \{x\})$로 두면 1에서처럼 조건이 성립하고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]에 의해 $|\mathcal{F}| = C(n - 1, k)$이다.

3. $n = 3$, $k = 1$이라 하자. $\mathcal{F} = \mathscr{P}_1(X)$의 두 원소의 합집합은 원소가 많아야 $2$개이므로 $X$가 아니다. 그런데 $|\mathcal{F}| = 3 > 2 = C(2, 1)$이다. 일반으로 $2k < n$이면 $\mathscr{P}_k(X)$ 전체가 조건을 만족한다.

$k = n$이면 $\mathscr{P}_n(X) = \{X\}$이고 $X \cup X = X$이므로 $\mathcal{F} = \emptyset$이다. 이때도 $C(n - 1, n) = 0$이어서 2의 부등식은 참이지만, $l = 0$이 되어 위의 증명은 쓸 수 없다.
:::

:::exercise[차례로 들어가는 세 집합이 없는 집합족]
$X$가 원소를 $n$개 갖는 집합이고 $n$을 $2$로 나눈 몫을 $m$이라 하자. $\mathcal{F} \subseteq \mathscr{P}(X)$이고, $\mathcal{F}$의 서로 다른 세 원소 $A$, $B$, $C$로서 $A \subseteq B \subseteq C$인 것이 없다고 하자.

1. $|\mathcal{F}| \le 2 \cdot C(n, m)$임을 보여라.
2. $n$이 홀수이면 등호가 성립하는 $\mathcal{F}$가 있음을 보여라.
3. $n = 2$이면 등호가 성립하는 $\mathcal{F}$가 없음을 보이고, 이때 $|\mathcal{F}|$의 최댓값을 구하라.
:::

:::solution
1. $\mathcal{M}$을, $F' \subseteq F$이고 $F' \ne F$인 $F' \in \mathcal{F}$가 없는 $F \in \mathcal{F}$ 전체의 집합이라 하고 $\mathcal{N} = \mathcal{F} - \mathcal{M}$으로 두자.

   *$\mathcal{M}$은 반사슬.* $F, G \in \mathcal{M}$이고 $F \subseteq G$이면, $G \in \mathcal{M}$이므로 $F \ne G$일 수 없고 $F = G$이다.

   *$\mathcal{N}$은 반사슬.* $B, C \in \mathcal{N}$이고 $B \subseteq C$, $B \ne C$라 하자. $B \notin \mathcal{M}$이므로 $A \subseteq B$이고 $A \ne B$인 $A \in \mathcal{F}$가 있다. $A = C$라면 $B \subseteq C = A \subseteq B$에서 $A = B$가 되므로 $A \ne C$이다. 따라서 $A$, $B$, $C$는 서로 다르고 $A \subseteq B \subseteq C$가 되어 가정에 어긋난다. 그러므로 $B, C \in \mathcal{N}$이고 $B \subseteq C$이면 $B = C$이다.

   [[lym-inequality|반사슬과 LYM 부등식]]의 (1)의 (i)에 의해 둘 다 반사슬이므로 [[sperner-theorem|스퍼너 정리]]의 (2)를 각각에 쓰면
   $$
   |\mathcal{F}| = |\mathcal{M}| + |\mathcal{N}| \le 2 \cdot C(n, m)
   $$
   이다.

2. $n = 2m + 1$이라 하고 $\mathcal{F} = \mathscr{P}_m(X) \cup \mathscr{P}_{m + 1}(X)$로 두자. 서로 다른 세 집합이 $A \subseteq B \subseteq C$이면 원소의 개수가 $|A| < |B| < |C|$로 서로 다른 세 수인데, $\mathcal{F}$의 원소의 크기는 두 가지뿐이므로 이런 세 원소가 없다. 두 부분은 서로소이고, [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, m + 1) = C(n, m)$이므로 $|\mathcal{F}| = 2 \cdot C(n, m)$이다.

3. $n = 2$이면 $m = 1$이고 1의 오른쪽은 $4 = |\mathscr{P}(X)|$이다. 등호가 성립하면 $\mathcal{F} = \mathscr{P}(X)$인데, $X = \{x, y\}$라 하면 $\emptyset \subseteq \{x\} \subseteq X$이고 이 셋은 서로 다르므로 조건에 어긋난다. 따라서 $|\mathcal{F}| \le 3$이고, $\{\emptyset, \{x\}, \{y\}\}$는 조건을 만족하므로 최댓값은 $3$이다.
:::
