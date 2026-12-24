---
title: 부호 붙인 초입방체와 황의 정리
title_en: The Signed Hypercube and Huang's Theorem
aliases: [황의 정리, 초입방체의 유도 부분그래프의 최대 차수, Huang's theorem, signed hypercube]
kind: theorem
field: combinatorics
msc: ["05C50", "05C22", "05C35"]
level: undergrad
summary: n차원 초입방체의 변마다 부호 1 이나 −1 을 알맞게 붙이면 인접 사상의 제곱이 항등함수의 n배가 되어, 고윳값이 √n 과 −√n 만 똑같은 횟수로 나온다. 이것과 코시의 끼임 정리에서, 꼭짓점의 절반보다 하나라도 많이 고르면 고른 것들 사이에 이웃을 √n 개 이상 갖는 꼭짓점이 있다는 황의 정리를 얻는다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, sum-over-a-finite-set, inner-product-space, norm-in-inner-product-space, eigenvalue-and-eigenvector, determinant-and-trace-of-linear-map, graph, subgraph, degree-and-handshake-lemma, bounds-for-chromatic-number, symmetric-weight-operators, ordered-eigenvalues, cauchy-interlacing-theorem, spectrum-closed-walks-and-diameter, hypercube-graph, perron-theorem-for-symmetric-weights, largest-eigenvalue-and-degrees]
proof: full
sources:
  - ref: huang-sensitivity-conjecture
    loc: "1절 Introduction, Theorem 1.1 과 그 앞의 문단, p.1; 2절 Proof of the main theorem, Lemma 2.1, p.3, Lemma 2.2, Lemma 2.3 과 Theorem 1.1 의 증명, 뒤의 Remark, pp.4–5"
    checked: original
    note: "Theorem 1.1 이 이 항목의 (4)의 최대 차수에 관한 부분이다. Lemma 2.2 는 행렬 A_n 을 차원에 대한 점화식으로 정하고 제곱이 nI 라는 것을 귀납으로 보인다. 이 항목은 부호를 식으로 적고 두 자리를 바꾸는 두 순서의 부호를 견주어 (2)를 셈한다. 점화식의 행렬과 부호가 자리마다 같은지는 여기서 따지지 않는다. Lemma 2.3 은 가장 큰 고윳값의 고유벡터에서 절댓값이 가장 큰 성분을 보는 것이고, 이 항목은 이차식에 절댓값을 씌워 유도 부분그래프의 가장 큰 고윳값과 견준다. Remark 는 가장 큰 고윳값이 이미 √n 이상이고, 짝수 꼭짓점 전체에 홀수 꼭짓점 하나를 더하면 꼭 √n 이라고 한다. 이것이 (4)의 앞 부등식과 (5)의 (ii)이다. p.1 의 문단은 짝수 꼭짓점들이 변이 없는 부분그래프를 유도한다고 하고, (5)의 (i)이 이것이다. Theorem 1.1 은 n 이 제곱수일 때 부등식이 더 좋아질 수 없다고도 한다. 예시 '4차원에서 등호가 되는 아홉 점'이 n = 4 인 경우이다. p.4 의 증명은 A_n 의 −1 을 모두 1 로 바꾸면 초입방체 그래프의 인접행렬이 된다고 적고, 이것이 (1)에 해당한다."
  - ref: mathlib4-spectral-graphs
    loc: "f_squared, Archive/Sensitivity.lean:284; f_matrix, 같은 파일:295; exists_eigenvalue, 같은 파일:370; huang_degree_theorem, 같은 파일:403"
    checked: original
    note: "f_squared 가 (2)에, huang_degree_theorem 이 (4)의 최대 차수에 관한 부분에 해당한다. f_matrix 는 사상의 성분의 절댓값이 인접 여부에 따라 1 이나 0 이라는 것으로, (1)의 뒷말과 같은 역할을 한다. 형식 증명은 끼임 정리 대신 √n 의 고유공간과 고른 점들이 생성하는 부분공간의 차원을 세어 공통의 벡터를 찾는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]], 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]], $n$차원 초입방체 $\mathsf{Cu}_n$과 $\{0, 1\}^n$, $x^{(i)}$는 [[hypercube-graph|초입방체 그래프]]의 것이다. 대칭 무게와 그 인접 사상 $\mathrm{M}_a$, $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(\mathrm{M}_a)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. $i$번째 자리의 첨자와 헷갈리지 않도록 항등함수를 $\mathrm{id}$로 쓴다.

**부호 붙인 초입방체의 무게.** $n$이 자연수라 하자. $x \in \{0, 1\}^n$이고 $1 \le i \le n$일 때 $s_i(x) = x_1 + \cdots + x_{i-1}$로 둔다. $s_1(x) = 0$이다. $V = \{0, 1\}^n$ 위의 함수 $\varepsilon : V \times V \to \mathbb{R}$를, $y = x^{(i)}$인 $i$가 있으면
$$
\varepsilon(x, y) = (-1)^{s_i(x)}
$$
로, 그런 $i$가 없으면 $\varepsilon(x, y) = 0$으로 정한다. $x^{(1)}, \dots, x^{(n)}$은 서로 다르므로 그런 $i$는 많아야 하나이다. 이 $\varepsilon$을 **부호 붙인 초입방체의 무게**라 한다.

다음이 성립한다. $\mathrm{M} = \mathrm{M}_\varepsilon$으로 줄여 쓴다.

1. (대칭 무게) $\varepsilon$은 $V$ 위의 대칭 무게이고, 모든 $x, y \in V$에서 $|\varepsilon(x, y)| = a^{\mathsf{Cu}_n}(x, y)$이다. $f \in \mathbb{R}^V$이고 $x \in V$이면 $\mathrm{M} f(x) = \sum_{i=1}^{n} (-1)^{s_i(x)} f(x^{(i)})$이다.
2. (제곱) $\mathrm{M} \circ \mathrm{M} = n\, \mathrm{id}$이다.
3. (고윳값) $1 \le k \le 2^{n-1}$이면 $\lambda^\downarrow_k(\mathrm{M}) = \sqrt{n}$이고, $2^{n-1} + 1 \le k \le 2^n$이면 $\lambda^\downarrow_k(\mathrm{M}) = -\sqrt{n}$이다.
4. (**황의 정리**, Huang's theorem) $S \subseteq V$이고 $|S| \ge 2^{n-1} + 1$이면
   $$
   \sqrt{n} \le \lambda^\downarrow_1(\mathsf{Cu}_n[S]) \le \Delta(\mathsf{Cu}_n[S])
   $$
   이다. 곧 $S$의 원소를 이웃으로 $\sqrt{n}$개 이상 갖는 $x \in S$가 있다.
5. (줄일 수 없는 것) $A$를 $x_1 + \cdots + x_n$이 짝수인 $x \in V$ 전체의 집합이라 하자.
   - (i) $|A| = 2^{n-1}$이고 $\Delta(\mathsf{Cu}_n[A]) = 0$이다.
   - (ii) $z \in V - A$이고 $S = A \cup \{z\}$이면 $|S| = 2^{n-1} + 1$이고 $\lambda^\downarrow_1(\mathsf{Cu}_n[S]) = \sqrt{n}$이다.
:::

:::english
Graphs, induced subgraphs $G[S]$ and the maximum degree $\Delta(G)$ are as defined in the corresponding entries; the $n$-dimensional hypercube $\mathsf{Cu}_n$, the set $\{0, 1\}^n$ and $x^{(i)}$ are those of "The Hypercube Graph". Symmetric weights, their adjacency operators $\mathrm{M}_a$, and $a^G$ are those of "Two Operators Defined by a Symmetric Weight"; $\lambda^\downarrow_k(\mathrm{M}_a)$ is that of "Ordered Eigenvalues", and $\lambda^\downarrow_k(G)$ that of "Closed Walks, Diameter, and the Spectrum". The identity map is written $\mathrm{id}$ to avoid confusion with the index $i$ of a coordinate.

(The weight of the signed hypercube) Let $n$ be a positive integer. For $x \in \{0, 1\}^n$ and $1 \le i \le n$ put $s_i(x) = x_1 + \cdots + x_{i-1}$, so $s_1(x) = 0$. On $V = \{0, 1\}^n$ define $\varepsilon : V \times V \to \mathbb{R}$ by $\varepsilon(x, y) = (-1)^{s_i(x)}$ if $y = x^{(i)}$ for some $i$, and $\varepsilon(x, y) = 0$ if there is no such $i$. Since $x^{(1)}, \dots, x^{(n)}$ are distinct, there is at most one such $i$. This $\varepsilon$ is called the weight of the signed hypercube.

Write $\mathrm{M} = \mathrm{M}_\varepsilon$. Then the following hold.

1. (Symmetric weight) $\varepsilon$ is a symmetric weight on $V$, and $|\varepsilon(x, y)| = a^{\mathsf{Cu}_n}(x, y)$ for all $x, y \in V$. For $f \in \mathbb{R}^V$ and $x \in V$, $\mathrm{M} f(x) = \sum_{i=1}^{n} (-1)^{s_i(x)} f(x^{(i)})$.
2. (Square) $\mathrm{M} \circ \mathrm{M} = n\, \mathrm{id}$.
3. (Eigenvalues) $\lambda^\downarrow_k(\mathrm{M}) = \sqrt{n}$ for $1 \le k \le 2^{n-1}$, and $\lambda^\downarrow_k(\mathrm{M}) = -\sqrt{n}$ for $2^{n-1} + 1 \le k \le 2^n$.
4. (Huang's theorem) If $S \subseteq V$ and $|S| \ge 2^{n-1} + 1$, then $\sqrt{n} \le \lambda^\downarrow_1(\mathsf{Cu}_n[S]) \le \Delta(\mathsf{Cu}_n[S])$. That is, some $x \in S$ has at least $\sqrt{n}$ neighbours in $S$.
5. (What cannot be improved) Let $A$ be the set of all $x \in V$ with $x_1 + \cdots + x_n$ even.
   - (i) $|A| = 2^{n-1}$ and $\Delta(\mathsf{Cu}_n[A]) = 0$.
   - (ii) If $z \in V - A$ and $S = A \cup \{z\}$, then $|S| = 2^{n-1} + 1$ and $\lambda^\downarrow_1(\mathsf{Cu}_n[S]) = \sqrt{n}$.
:::

## 직관

초입방체에서 $1$의 개수가 짝수인 꼭짓점만 고르면 정확히 절반인데 서로 인접한 것이 하나도 없습니다. 그런데 하나만 더 골라도 사정이 갑자기 달라져서, 고른 것들 가운데 고른 이웃을 $\sqrt{n}$개 이상 갖는 꼭짓점이 반드시 생깁니다. 이것이 (4)입니다.

고른 점들만 남긴 무게의 가장 큰 고윳값은 최대 차수 이하이므로, 그 고윳값을 아래에서 어림하면 됩니다. 끼임 정리에 의해 꼭짓점을 절반보다 적게 지우면 가장 큰 고윳값은 원래의 $2^{n-1}$번째 고윳값보다 작아지지 않습니다. 보통의 인접 사상에서는 그 자리의 고윳값이 $1$ 이하라 얻는 것이 거의 없습니다.

여기서 부호가 들어옵니다. 변의 무게를 $1$ 대신 $-1$로 바꾸어도 "최대 차수 이하"라는 말은 그대로입니다. 그러니 부호를 마음대로 골라 한가운데의 고윳값을 되도록 크게 만들면 됩니다. 두 자리 $i$, $j$를 바꾸어 만나는 점으로 가는 길은 $i$를 먼저 바꾸는 것과 $j$를 먼저 바꾸는 것 둘이고, 위의 부호는 두 길의 부호의 곱이 서로 반대가 되게 정한 것입니다. 그래서 두 걸음 걸으면 제자리로 돌아온 것만 남아 제곱이 $n\,\mathrm{id}$가 되고, 고윳값은 $\sqrt{n}$과 $-\sqrt{n}$뿐입니다. 대각의 무게가 $0$이라 합이 $0$이어야 하니 꼭 절반씩입니다.

## 증명

:::idea
(2)는 $\mathrm{M}$을 두 번 적용해 나오는 항을 $(i, j)$와 $(j, i)$끼리 짝지어 지운다. (3)은 (2)와 대각합이 $0$이라는 것이다. (4)는 코시의 끼임 정리로 $S$에 남긴 무게의 가장 큰 고윳값이 $\sqrt{n}$ 이상임을 보이고, 그 고유벡터에 절댓값을 씌워 그래프의 가장 큰 고윳값과 견준다.
:::

:::hint
$i < j$일 때 $s_j(x^{(i)})$와 $s_j(x)$, $s_i(x^{(j)})$와 $s_i(x)$를 견주어 보십시오.
:::

:::hint
(4)에서 $m = |S|$이면 코시의 끼임 정리가 주는 첨자는 $1 + 2^n - m$입니다. 이것은 $2^{n-1}$ 이하입니까?
:::

:::proof
**(1).** $y = x^{(i)}$이면 $x = y^{(i)}$이고, $x$와 $y$의 처음 $i - 1$개 항은 같으므로 $s_i(x) = s_i(y)$이다. 따라서 $\varepsilon(x, y) = \varepsilon(y, x)$이다. $x$와 $y$가 $\mathsf{Cu}_n$에서 인접하는 것은 정확히 $y = x^{(i)}$인 $i$가 있을 때이므로 둘째 말이 성립한다. $x$를 고정하면 $\varepsilon(x, y) \ne 0$인 $y$는 서로 다른 $n$개의 점 $x^{(1)}, \dots, x^{(n)}$이므로 셋째 말은 $\mathrm{M}$의 정의이다.

**(2).** $f \in \mathbb{R}^V$, $x \in V$라 하자. (1)을 두 번 쓰면
$$
\begin{aligned}
&\mathrm{M}(\mathrm{M} f)(x) \\
&= \sum_{i=1}^{n} \sum_{j=1}^{n} (-1)^{s_i(x) + s_j(x^{(i)})} f\bigl((x^{(i)})^{(j)}\bigr)
\end{aligned}
$$
이다. $i = j$인 항에서는 $s_i(x^{(i)}) = s_i(x)$이고 $(x^{(i)})^{(i)} = x$이므로 항이 $f(x)$이고, 이런 항이 $n$개이다. $i < j$라 하자. $(x^{(i)})^{(j)} = (x^{(j)})^{(i)}$이다. $x^{(i)}$는 $j$보다 앞의 자리 $i$에서만 $x$와 다르므로 $s_j(x^{(i)})$는 $s_j(x)$보다 $1$이 크거나 $1$이 작다. $x^{(j)}$는 $i$보다 앞의 자리에서 $x$와 같으므로 $s_i(x^{(j)}) = s_i(x)$이다. 따라서 $(i, j)$의 항의 부호 $(-1)^{s_i(x) + s_j(x^{(i)})}$과 $(j, i)$의 항의 부호 $(-1)^{s_j(x) + s_i(x^{(j)})}$은 서로 반대이고, 두 항의 합은 $0$이다. 그러므로 전체의 합은 $n f(x)$이다.

**(3).** $\mu$가 $\mathrm{M}$의 고윳값이고 $f$가 그에 속하는 고유벡터이면 (2)에 의해 $\mu^2 f = n f$이므로 $\mu = \sqrt{n}$이거나 $\mu = -\sqrt{n}$이다. $2^n$개의 크기순 고윳값 가운데 $\sqrt{n}$이 $p$개라 하자. 모든 $\varepsilon(x, x) = 0$이므로 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (7)과 [[ordered-eigenvalues|크기순 고윳값]]의 (5)에 의해 $p \sqrt{n} - (2^n - p)\sqrt{n} = \operatorname{tr} \mathrm{M} = 0$이다. $\sqrt{n} > 0$이므로 $p = 2^{n-1}$이다.

**(4).** $m = |S|$, $H = \mathsf{Cu}_n[S]$, $b = \varepsilon|_{S \times S}$라 하자. [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (2)에 의해 $\lambda^\downarrow_1(\mathrm{M}_b) \ge \lambda^\downarrow_{1 + 2^n - m}(\mathrm{M})$이다. $m \ge 2^{n-1} + 1$이므로 $1 + 2^n - m \le 2^{n-1}$이고, (3)에 의해 오른쪽은 $\sqrt{n}$이다. $\varphi \in \mathbb{R}^S$를 $\lambda^\downarrow_1(\mathrm{M}_b)$에 속하고 노름이 $1$인 고유벡터라 하자. (1)과 대칭 무게가 정하는 두 사상의 (5)의 (iii)에 의해 $x, y \in S$에서 $|b(x, y)| = a^H(x, y)$이다. $x$에서의 값이 $|\varphi(x)|$인 함수를 $|\varphi|$로 쓰면
$$
\begin{aligned}
\sqrt{n} &\le \langle \mathrm{M}_b \varphi, \varphi \rangle \\
&= \sum_{x \in S} \sum_{y \in S} b(x, y) \varphi(x) \varphi(y) \\
&\le \sum_{x \in S} \sum_{y \in S} a^H(x, y)\, |\varphi(x)|\, |\varphi(y)| \\
&= \langle \mathrm{M}_{a^H} |\varphi|, |\varphi| \rangle \\
&\le \lambda^\downarrow_1(H)
\end{aligned}
$$
이다. 마지막 부등식은 $|\varphi|$의 노름도 $1$이라는 것과 크기순 고윳값의 (3)이다. $\lambda^\downarrow_1(H) \le \Delta(H)$는 [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)이다.

**(5).** $B = V - A$라 하자. [[hypercube-graph|초입방체 그래프]]의 (3)에 의해 $(A, B)$는 $\mathsf{Cu}_n$의 이분할이고 $|A| = |B| = 2^{n-1}$이다. 그래서 $A$의 두 점은 인접하지 않고, (i)이 성립한다. (ii) $z \in B$의 이웃 $n$개는 모두 $A$에 속한다. 따라서 $H = \mathsf{Cu}_n[S]$의 변은 $z$와 이 $n$개의 점을 잇는 것뿐이다. $h \in \mathbb{R}^S$를 $z$에서 $\sqrt{n}$, $z$의 이웃에서 $1$, 나머지 점에서 $0$인 함수라 하면 $\mathrm{M}_{a^H} h = \sqrt{n}\, h$이므로 $\lambda^\downarrow_1(H) \ge \sqrt{n}$이다. 또 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (3)의 (ii)를, 나머지 점에서의 값만 $1$로 바꾼 함수 $h'$에 쓰자. $h'$의 값은 모두 양수이고, $z$와 그 이웃에서 $\mathrm{M}_{a^H} h' = \sqrt{n}\, h'$이며 나머지 점에서 $\mathrm{M}_{a^H} h' = 0 \le \sqrt{n}\, h'$이다. 따라서 $\lambda^\downarrow_1(H) \le \sqrt{n}$이다.
:::

## 예시와 반례

:::example[2차원의 부호]
$n = 2$이면 네 점이 사이클을 이룹니다. $\varepsilon$은 변 $\{(1, 0), (1, 1)\}$에서만 $-1$이고 나머지 세 변에서 $1$입니다. $(0, 0)$에서 $(1, 1)$로 가는 두 길의 부호의 곱은 $1 \cdot (-1)$과 $1 \cdot 1$이라 서로 지워집니다. 고윳값은 $\sqrt{2}, \sqrt{2}, -\sqrt{2}, -\sqrt{2}$입니다. 세 점을 고르면 어떻게 골라도 가운데 점이 나머지 둘과 인접하므로 최대 차수는 $2$이고, 이것은 $\sqrt{2}$ 이상인 가장 작은 정수입니다.
:::

:::example[4차원에서 등호가 되는 아홉 점]
$n = 4$이면 $2^{n-1} + 1 = 9$이고 $\sqrt{n} = 2$입니다. 괄호와 쉼표를 빼고 적은 아홉 점
$$
\begin{gathered}
0000,\ 0001,\ 0010, \\
0101,\ 0110,\ 1011, \\
1100,\ 1101,\ 1110
\end{gathered}
$$
을 고릅시다. $0000 - 0001 - 0101 - 1101 - 1100 - 1110 - 0110 - 0010 - 0000$이 사이클이고, $1011$은 고른 점 가운데 이웃이 없습니다. 사이클 위의 여덟 점은 사이클에서 이웃한 둘 말고는 고른 이웃이 없습니다. 그래서 최대 차수가 $2$이고 (4)의 두 부등호가 모두 등호입니다.
:::

:::counterexample[부호를 모두 1로 두면]
부호를 붙이지 않은 $a^{\mathsf{Cu}_n}$에 같은 논법을 쓰면 $2^{n-1}$번째 고윳값이 필요합니다. 초입방체 그래프의 (6)에 의해 $n = 3$이면 고윳값이 $3, 1, 1, 1, -1, -1, -1, -3$이라 넷째가 $1$이고, $n = 4$이면 여덟째가 $0$입니다. 다섯 점이나 아홉 점을 고른 부분그래프의 가장 큰 고윳값이 $1$이나 $0$ 이상이라는 것만 나와서 (4)에 미치지 못합니다. 무게에 음수를 허락한 것이 증명의 핵심입니다.
:::

## 역사와 맥락

황의 논문에 따르면 1988년에 Chung, Füredi, Graham, Seymour 는 절반보다 많이 고르면 최대 차수가 적어도 $\log_2 n$의 절반쯤 된다는 것을 보였습니다. 또 $2^{n-1} + 1$개의 점을 잘 골라 최대 차수를 $\sqrt{n}$ 이상인 가장 작은 정수로 만들었습니다. 황은 2019년에 쓴 이 논문에서 아래쪽 한계를 그 구성과 맞는 $\sqrt{n}$으로 끌어올렸습니다.

## 확인 질문

:::check[$n = 5$이고 $17$개의 점을 고르면 최대 차수는 적어도 얼마인가?]
$2^{4} + 1 = 17$이므로 (4)에 의해 최대 차수는 $\sqrt{5}$ 이상이고, 정수이므로 $3$ 이상입니다. $16$개라면 (5)의 (i)처럼 $0$일 수도 있습니다.
:::

:::check[(2)의 증명에서 $\varepsilon$의 식을 그대로 쓰지 않고 성질 하나만 쓴다면 그것은 무엇인가?]
값이 인접한 두 점에서 $1$이나 $-1$이고 나머지에서 $0$인 대칭 무게라는 것 말고는, $i \ne j$일 때 $x$에서 $i$, $j$의 순서로 바꾸는 길과 $j$, $i$의 순서로 바꾸는 길의 부호의 곱이 서로 반대라는 것입니다. 네 점 $x$, $x^{(i)}$, $(x^{(i)})^{(j)}$, $x^{(j)}$를 도는 사이클의 네 부호를 모두 곱하면 $-1$이라는 말과 같습니다. 이 성질을 갖는 다른 부호 붙이기로도 (2)–(4)의 증명이 그대로 됩니다.
:::
