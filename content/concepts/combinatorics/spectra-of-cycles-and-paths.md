---
title: 사이클 그래프와 경로 그래프의 스펙트럼
title_en: Spectra of Cycle Graphs and Path Graphs
aliases: [사이클 그래프의 고윳값, 경로 그래프, 경로 그래프의 고윳값, 경로 그래프의 라플라스 고윳값, eigenvalues of the cycle graph, eigenvalues of the path graph, path graph, discrete Neumann eigenvalues]
kind: theorem
field: combinatorics
msc: ["05C50", "05C38"]
level: undergrad
summary: 꼭짓점이 한 줄로 이어진 경로 그래프를 정의하고, 사이클 그래프와 경로 그래프의 인접 사상과 라플라스 사상의 고윳값을 코사인의 값으로 모두 구해 크기순으로 적는다. 사이클 그래프는 법 n 의 덧셈군의 지표로, 경로 그래프는 양 끝에 가상의 값을 덧붙인 사인과 코사인 함수로 구한다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, integers-modulo-n, real-number-arithmetic, order-properties-of-reals, square-root-exists, function-space-on-a-finite-set, inner-product-space, orthonormal-list, eigenvalue-and-eigenvector, eigenvectors-of-distinct-eigenvalues, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, inverse-cosine, graph, degree-and-handshake-lemma, graph-isomorphism, spanning-tree-count-examples, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, cayley-graph, spectra-of-abelian-cayley-graphs]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First examples, Example 8.8, p.50; 9절 Example 9.2, p.52; 10절 Largest eigenvalues 의 Largest eigenvalues of trees, Lemma 10.18 의 증명 뒤의 문단, p.73; 11절 Example 11.15 의 표, p.81"
    checked: original
    note: "Example 8.8 은 사이클 그래프의 고윳값을 값의 재귀식을 풀어서, Example 9.2 는 지표로 구한다. 경로 그래프의 두 스펙트럼은 p.73 에 식으로 적혀 있고, 나무의 고윳값을 다루는 자리의 한 경우로 얻는다. 이 항목은 고유함수를 사인과 코사인으로 적고 합 공식으로 확인한다. Example 8.8 과 9.2 는 사이클 그래프의 고윳값을 번호 k 의 순서로 적고 크기순으로 다시 적지는 않는다. Example 11.15 의 표는 꼭짓점이 10개인 경우의 고윳값을 겹친 것까지 크기순으로 적으며, (1)의 (ii)에서 n = 10 으로 둔 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.6.2 Path and cycle graphs, Definition 2.6.2, 2.6.3, p.29"
    checked: original
    note: "경로 그래프와 사이클 그래프의 정의이다. 출처의 기호 P_n, C_n 은 쓰지 않는다."
  - ref: sason-strongly-regular-friendship
    loc: "5절, Remark 5.1, p.20"
    checked: original
    note: "꼭짓점이 넷인 사이클 그래프와 경로 그래프의 인접 고윳값을 적는다. (6)의 표의 둘째 줄과, (3)에서 n = 4 인 경우이다."
  - ref: vaes-numerical-analysis
    loc: "Comparison between Jacobi and Gauss–Seidel for tridiagonal matrices, notes/mainmatter/linear_equations/linear_iterative.typ:511–527"
    checked: original
    note: "대각성분이 a, 바로 위와 아래의 성분이 b, c 로 일정한 삼중대각행렬의 고윳값 a + 2√(bc) cos(kπ/(n + 1)) 을 증명 없이 적는다. a = 0, b = c = 1 이면 (3)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], 꼭짓점 $n$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이다. 곧 $n \ge 3$이고 꼭짓점이 $1, \dots, n$이며 변이 $\{j, j + 1\}$($1 \le j \le n - 1$)과 $\{n, 1\}$인 그래프이다. $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

**경로 그래프.** $n$이 자연수라 하자. 꼭짓점이 $1, \dots, n$이고 변이 $1 \le j \le n - 1$인 정수 $j$에 대한 $\{j, j + 1\}$ 전체인 그래프를 **꼭짓점 $n$개인 경로 그래프**(path graph)라 한다. $n = 1$이면 변이 없다. 그래프 안의 걸음인 경로와 구별해 늘 "경로 그래프"라 쓴다.

다음이 성립한다.

1. (사이클 그래프의 인접 사상) $n \ge 3$이고 $G$가 꼭짓점 $n$개인 사이클 그래프라 하자.
   - (i) $k$가 정수이면 $j$에서의 값이 $\cos(2\pi kj / n)$인 함수와 $\sin(2\pi kj / n)$인 함수는 $\mathrm{M}_{a^G}$에 의해 $2\cos(2\pi k / n)$배가 된다.
   - (ii) $\lambda^\downarrow_1(G) = 2$이고, $1 \le j \le (n - 1)/2$인 정수 $j$마다
     $$
     \begin{aligned}
     \lambda^\downarrow_{2j}(G) &= \lambda^\downarrow_{2j+1}(G) \\
     &= 2\cos(2\pi j / n)
     \end{aligned}
     $$
     이며, $n$이 짝수이면 $\lambda^\downarrow_n(G) = -2$이다. $n$이 홀수이면 가장 작은 고윳값은 $\lambda^\downarrow_n(G) = -2\cos(\pi / n)$이고 $-2$보다 크다.
2. (사이클 그래프의 라플라스 사상) (1)의 $G$에서 모든 $k \in \{1, \dots, n\}$에 대하여 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - \lambda^\downarrow_k(G)$이다. 곧 $\lambda^\uparrow_1(\mathrm{L}_{a^G}) = 0$이고, $1 \le j \le (n - 1)/2$이면 $\lambda^\uparrow_{2j}(\mathrm{L}_{a^G}) = \lambda^\uparrow_{2j+1}(\mathrm{L}_{a^G}) = 2 - 2\cos(2\pi j / n)$이며, $n$이 짝수이면 $\lambda^\uparrow_n(\mathrm{L}_{a^G}) = 4$이다. 특히 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 2 - 2\cos(2\pi / n)$이다.
3. (경로 그래프의 인접 사상) $n$이 자연수이고 $G$가 꼭짓점 $n$개인 경로 그래프이면, $1 \le k \le n$인 정수 $k$마다
   $$
   \lambda^\downarrow_k(G) = 2\cos\Bigl(\frac{\pi k}{n + 1}\Bigr)
   $$
   이고, $j$에서의 값이 $\sin(\pi kj / (n + 1))$인 함수는 이 고윳값에 속하는 고유벡터이다. 이 $n$개의 고윳값은 서로 다르다.
4. (경로 그래프의 라플라스 사상) (3)의 $G$에서 $1 \le k \le n$인 정수 $k$마다
   $$
   \lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - 2\cos\Bigl(\frac{\pi (k - 1)}{n}\Bigr)
   $$
   이고, $j$에서의 값이 $\cos\bigl(\pi (k - 1)(2j - 1) / (2n)\bigr)$인 함수는 이 고윳값에 속하는 고유벡터이다. 이 $n$개의 고윳값은 서로 다르다. 특히 $n \ge 2$이면 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 2 - 2\cos(\pi / n)$이다.
5. (경로 그래프의 둘째 고유함수는 순감소한다) $n \ge 2$이고 $g(j) = \cos\bigl(\pi(2j - 1)/(2n)\bigr)$이면 $g(1) > g(2) > \cdots > g(n)$이고, 모든 $j \in \{1, \dots, n\}$에서 $g(n + 1 - j) = -g(j)$이다.
6. (작은 사이클 그래프) 꼭짓점이 $3$, $4$, $5$, $6$개인 사이클 그래프의 크기순 고윳값은 큰 것부터 차례로 다음과 같다.

   | $n$ | $\lambda^\downarrow_1(G), \dots, \lambda^\downarrow_n(G)$ |
   |---|---|
   | $3$ | $2,\ -1,\ -1$ |
   | $4$ | $2,\ 0,\ 0,\ -2$ |
   | $5$ | $2,\ \alpha,\ \alpha,\ \beta,\ \beta$ |
   | $6$ | $2,\ 1,\ 1,\ -1,\ -1,\ -2$ |

   여기서 $\alpha = 2\cos(2\pi / 5) = (\sqrt{5} - 1)/2$이고 $\beta = 2\cos(4\pi / 5) = -(\sqrt{5} + 1)/2$이다.
:::

:::english
Graphs are those of the entry on graphs, and the cycle graph with $n$ vertices is that of the entry on examples of numbers of spanning trees: here $n \ge 3$, the vertices are $1, \dots, n$, and the edges are $\{j, j + 1\}$ ($1 \le j \le n - 1$) and $\{n, 1\}$. The weight $a^G$ and the operators $\mathrm{M}_a$, $\mathrm{L}_a$ are those of the entry on the two operators defined by a symmetric weight, $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$ those of the entry on ordered eigenvalues, $\lambda^\downarrow_k(G)$ that of the entry on closed walks, diameter, and the spectrum, and $\cos$, $\sin$, $\pi$ are as in the entries on those notions.

**Path graph.** Let $n$ be a natural number. The graph with vertices $1, \dots, n$ whose edges are all the $\{j, j + 1\}$ for integers $j$ with $1 \le j \le n - 1$ is called the **path graph** with $n$ vertices. If $n = 1$, it has no edges. To distinguish it from a path, which is a walk in a graph, we always say path graph.

The following hold.

1. (The adjacency operator of a cycle graph) Let $n \ge 3$ and let $G$ be the cycle graph with $n$ vertices.
   - (i) If $k$ is an integer, then $\mathrm{M}_{a^G}$ multiplies the function with value $\cos(2\pi kj / n)$ at $j$, and also the function with value $\sin(2\pi kj / n)$ at $j$, by $2\cos(2\pi k / n)$.
   - (ii) We have $\lambda^\downarrow_1(G) = 2$; for every integer $j$ with $1 \le j \le (n - 1)/2$,
     $$
     \begin{aligned}
     \lambda^\downarrow_{2j}(G) &= \lambda^\downarrow_{2j+1}(G) \\
     &= 2\cos(2\pi j / n);
     \end{aligned}
     $$
     and if $n$ is even, then $\lambda^\downarrow_n(G) = -2$. If $n$ is odd, the smallest eigenvalue is $\lambda^\downarrow_n(G) = -2\cos(\pi / n)$, which is greater than $-2$.
2. (The Laplacian operator of a cycle graph) For $G$ as in (1), $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - \lambda^\downarrow_k(G)$ for every $k \in \{1, \dots, n\}$. That is, $\lambda^\uparrow_1(\mathrm{L}_{a^G}) = 0$; if $1 \le j \le (n - 1)/2$, then $\lambda^\uparrow_{2j}(\mathrm{L}_{a^G}) = \lambda^\uparrow_{2j+1}(\mathrm{L}_{a^G}) = 2 - 2\cos(2\pi j / n)$; and if $n$ is even, then $\lambda^\uparrow_n(\mathrm{L}_{a^G}) = 4$. In particular $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 2 - 2\cos(2\pi / n)$.
3. (The adjacency operator of a path graph) If $n$ is a natural number and $G$ is the path graph with $n$ vertices, then for every integer $k$ with $1 \le k \le n$
   $$
   \lambda^\downarrow_k(G) = 2\cos\Bigl(\frac{\pi k}{n + 1}\Bigr),
   $$
   and the function with value $\sin(\pi kj / (n + 1))$ at $j$ is an eigenvector belonging to this eigenvalue. These $n$ eigenvalues are distinct.
4. (The Laplacian operator of a path graph) For $G$ as in (3) and every integer $k$ with $1 \le k \le n$
   $$
   \lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - 2\cos\Bigl(\frac{\pi (k - 1)}{n}\Bigr),
   $$
   and the function with value $\cos\bigl(\pi (k - 1)(2j - 1) / (2n)\bigr)$ at $j$ is an eigenvector belonging to this eigenvalue. These $n$ eigenvalues are distinct. In particular $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = 2 - 2\cos(\pi / n)$ if $n \ge 2$.
5. (The second eigenfunction of a path graph is strictly decreasing) If $n \ge 2$ and $g(j) = \cos\bigl(\pi(2j - 1)/(2n)\bigr)$, then $g(1) > g(2) > \cdots > g(n)$, and $g(n + 1 - j) = -g(j)$ for every $j \in \{1, \dots, n\}$.
6. (Small cycle graphs) The ordered eigenvalues, from the largest, of the cycle graphs with $3$, $4$, $5$, $6$ vertices are as follows.

   | $n$ | $\lambda^\downarrow_1(G), \dots, \lambda^\downarrow_n(G)$ |
   |---|---|
   | $3$ | $2,\ -1,\ -1$ |
   | $4$ | $2,\ 0,\ 0,\ -2$ |
   | $5$ | $2,\ \alpha,\ \alpha,\ \beta,\ \beta$ |
   | $6$ | $2,\ 1,\ 1,\ -1,\ -1,\ -2$ |

   Here $\alpha = 2\cos(2\pi / 5) = (\sqrt{5} - 1)/2$ and $\beta = 2\cos(4\pi / 5) = -(\sqrt{5} + 1)/2$.
:::

## 직관

줄에 매달린 구슬이 떨리는 모습을 떠올리면 됩니다. 이웃 두 점의 값을 더하는 일은 사인이나 코사인에는 상수를 곱하는 일입니다. $\cos((j+1)t) + \cos((j-1)t) = 2\cos t \cos(jt)$이기 때문입니다. 남는 문제는 어떤 $t$가 끝에서도 맞는지뿐입니다.

- 사이클 그래프에서는 한 바퀴 돌아 같은 값이 나와야 하므로 $nt$가 $2\pi$의 정수배입니다.
- 경로 그래프의 인접 사상에서는 양 끝 바깥의 자리 $0$과 $n + 1$에서 값이 $0$이라고 보면 이웃이 하나뿐인 끝점에서도 같은 식을 쓸 수 있습니다. 양 끝을 붙잡은 줄이고, 사인이 맞습니다.
- 경로 그래프의 라플라스 사상에서는 바깥 자리의 값이 끝점의 값과 같다고 봅니다. 그러면 없는 이웃과의 차가 $0$이 되어 식이 맞습니다. 양 끝이 자유로운 줄이고, 반 칸 옮긴 코사인이 맞습니다.

긴 경로 그래프의 $\lambda^\uparrow_2$가 $2 - 2\cos(\pi/n)$이라 $n$이 커지면 $0$에 가까워진다는 것도 줄로 읽힙니다. 길게 늘어진 줄은 아주 천천히 떨립니다.

## 증명

:::idea
덧셈정리에서 $\cos((j \pm 1)t)$, $\sin((j \pm 1)t)$의 합을 구하고, 끝점에서도 같은 식이 되도록 가상의 값을 확인한다. 크기순은 코사인이 $[0, \pi]$에서 순감소한다는 것에서 나온다.
:::

:::hint
(3)에서 $h(j) = \sin(\pi kj/(n+1))$로 두면 $h(0)$과 $h(n + 1)$은 얼마입니까?
:::

:::hint
(4)에서 $t = \pi(k-1)/n$, $g(j) = \cos((j - \tfrac{1}{2})t)$로 두고 $g(0) = g(1)$, $g(n + 1) = g(n)$을 확인하십시오.
:::

:::proof
$s$와 $t$가 실수이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에서
$$
\begin{aligned}
&\cos(s + t) + \cos(s - t) \\
&\quad = 2\cos t \cos s, \\
&\sin(s + t) + \sin(s - t) \\
&\quad = 2\cos t \sin s
\end{aligned}
$$
이다. 이 두 식을 ($*$)라 하자.

**(1).** (i) $t = 2\pi k/n$이라 하자. 함수 $f(j) = \cos(jt)$를 모든 정수 $j$에서 생각하면 $nt = 2\pi k$이므로 $f(0) = f(n)$이고 $f(n + 1) = f(1)$이다. $j \in \{1, \dots, n\}$의 두 이웃에서의 값의 합은 $f(j - 1) + f(j + 1)$이고($j = 1$이면 이웃 $n$에서의 값은 $f(0)$, $j = n$이면 이웃 $1$에서의 값은 $f(n + 1)$이다. $n \ge 3$이므로 두 이웃은 서로 다르다), ($*$)에 의해 $2\cos t \cdot f(j)$이다. 사인도 똑같이 둘째 식을 쓴다.

(ii) [[cayley-graph|케일리 그래프]]의 (6)의 (ii)에 의해 $G$는 $\operatorname{Cay}(\mathbb{Z}_n, \{[1], [-1]\})$과 동형이고, 대칭 무게가 정하는 두 사상의 (6)과 크기순 고윳값의 (2)의 (ii)에 의해 두 그래프의 크기순 고윳값은 같다. $[-1] = [n - 1]$이고 $\cos(2\pi (n-1)k/n) = \cos(2\pi k / n)$이므로, [[spectra-of-abelian-cayley-graphs|아벨군의 케일리 그래프의 스펙트럼]]의 (4)에 의해 $G$의 크기순 고윳값은 $c_k = 2\cos(2\pi k/n)$($0 \le k \le n - 1$)을 늘어놓은 것이다. $1 \le j \le (n-1)/2$이면 $n - j \ne j$이고 $c_{n-j} = c_j$이므로, 이 $n$개의 수는 $c_0 = 2$, 이런 $j$마다 두 번씩의 $c_j$, 그리고 $n$이 짝수일 때의 $c_{n/2} = 2\cos \pi = -2$이다. $0 \le j \le n/2$이면 $2\pi j/n \in [0, \pi]$이고 $\cos$는 거기서 순감소하므로([[inverse-cosine|아크코사인]]의 (1)의 (i)) $c_0 > c_1 > c_2 > \cdots$이고, 큰 것부터 늘어놓으면 적은 식이 된다. $n$이 홀수이면 마지막은 $j = (n - 1)/2$이고 $2\pi j / n = \pi - \pi/n$이므로 값은 $-2\cos(\pi/n)$이다. $0 < \pi/n \le \pi$에서 $\cos(\pi/n) < 1$이므로 이 값은 $-2$보다 크다.

**(2).** 모든 꼭짓점의 차수가 $2$이므로 크기순 고윳값의 (4)의 (iii)에 의해 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - \lambda^\downarrow_k(G)$이다. (1)의 값을 넣는다. $n \ge 3$이면 $j = 1$이 $1 \le j \le (n-1)/2$를 만족하므로 마지막 식이 나온다.

**(3).** $t = \pi k/(n + 1)$, $h(j) = \sin(jt)$라 하자. $h(0) = 0$이고 $h(n + 1) = \sin(\pi k) = 0$이다. 그러므로 $j \in \{1, \dots, n\}$에서 이웃의 값의 합은 $j = 1$이나 $j = n$일 때도 $h(j - 1) + h(j + 1)$과 같고, ($*$)에 의해 $\mathrm{M}_{a^G} h = 2\cos t \cdot h$이다. $0 < t < \pi$이므로 $h(1) = \sin t > 0$이고 $h$는 $0$이 아니다. $k$가 $1$부터 $n$까지 커지면 $t$는 $(0, \pi)$ 안에서 커지고 $\cos$는 순감소하므로 $n$개의 고윳값은 큰 것부터 서로 다르다. 서로 다른 고윳값에 속하는 고유벡터의 열은 일차독립이므로([[eigenvectors-of-distinct-eigenvalues|서로 다른 고윳값의 고유벡터]]), [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (1)에 의해 이것이 크기순 고윳값의 전부이다.

**(4).** $t = \pi(k - 1)/n$이라 하고 모든 정수 $j$에서 $g(j) = \cos\bigl((j - \tfrac{1}{2})t\bigr)$로 둔다. $\cos$는 짝함수이므로 $g(0) = \cos(-t/2) = \cos(t/2) = g(1)$이다. $\sin(nt) = \sin(\pi(k-1)) = 0$이므로 $g(n + 1) = \cos(nt + t/2)$와 $g(n) = \cos(nt - t/2)$는 둘 다 $\cos(nt)\cos(t/2)$이고 서로 같다. 따라서 모든 $j \in \{1, \dots, n\}$에서
$$
\begin{aligned}
&\mathrm{L}_{a^G} g(j) \\
&= \bigl(g(j) - g(j-1)\bigr) \\
&\quad + \bigl(g(j) - g(j+1)\bigr) \\
&= (2 - 2\cos t)\, g(j)
\end{aligned}
$$
이다. $j - 1 = 0$이나 $j + 1 = n + 1$인 항은 실제 이웃이 없는 대신 값이 $0$이고, 둘째 등식은 ($*$)이다. $0 \le t < \pi$이므로 $0 \le t/2 < \pi/2$이고 $g(1) = \cos(t/2) > 0$이라 $g$는 $0$이 아니다. $k$가 커지면 $t$는 $[0, \pi)$ 안에서 커지고 $2 - 2\cos t$도 커지므로 $n$개의 고윳값은 작은 것부터 서로 다르다. (3)과 같은 까닭으로 이것이 전부이다.

**(5).** $1 \le j \le n$이면 $\pi(2j - 1)/(2n) \in (0, \pi)$이고 $j$와 함께 커지므로 $g$는 순감소한다. $2(n + 1 - j) - 1 = 2n - (2j - 1)$이므로 $g(n + 1 - j) = \cos\bigl(\pi - \pi(2j-1)/(2n)\bigr) = -g(j)$이다.

**(6).** $\cos(\pi/3) = 1/2$이고 $\cos(\pi - x) = -\cos x$이므로 $2\cos(2\pi/3) = -1$이다. (1)의 (ii)에서 $n = 3$이면 $2, -1, -1$이고, $n = 4$이면 $2\cos(\pi/2) = 0$, $n = 6$이면 $2\cos(\pi/3) = 1$과 $2\cos(2\pi/3) = -1$을 쓴다. $n = 5$이면 $\alpha = 2\cos(2\pi/5)$, $\beta = 2\cos(4\pi/5)$이다. 고윳값의 합은 $\mathrm{M}_{a^G}$의 대각합 $0$이므로 $2 + 2\alpha + 2\beta = 0$이고, 배각 공식에서 $\beta = \alpha^2 - 2$이다. 따라서 $\alpha^2 + \alpha - 1 = 0$이고, $0 < 2\pi/5 < \pi/2$에서 $\alpha > 0$이므로 $\alpha = (\sqrt{5} - 1)/2$, $\beta = -1 - \alpha = -(\sqrt{5} + 1)/2$이다.
:::

## 예시와 반례

:::example[꼭짓점 셋인 경로 그래프]
(3)에서 $n = 3$이면 고윳값은 $2\cos(\pi/4) = \sqrt{2}$, $2\cos(\pi/2) = 0$, $2\cos(3\pi/4) = -\sqrt{2}$입니다. 이 그래프는 가운데 점과 나머지 두 점을 이은 완전 이분 그래프이기도 해서 $\pm\sqrt{1 \cdot 2}$와 $0$이 나와야 하고, 실제로 같습니다. (4)에서 라플라스 고윳값은 $2 - 2\cos 0 = 0$, $2 - 2\cos(\pi/3) = 1$, $2 - 2\cos(2\pi/3) = 3$입니다.
:::

:::example[꼭짓점이 하나이거나 둘인 경로 그래프]
$n = 1$이면 (3)은 $2\cos(\pi/2) = 0$, (4)는 $2 - 2\cos 0 = 0$을 줍니다. 변이 없으니 두 사상이 모두 영사상인 것과 맞습니다. $n = 2$이면 (3)은 $2\cos(\pi/3) = 1$과 $2\cos(2\pi/3) = -1$, (4)는 $0$과 $2 - 2\cos(\pi/2) = 2$를 주고, 꼭짓점 둘인 완전그래프의 값과 같습니다.
:::

:::counterexample[라플라스 사상의 값을 인접 사상의 값에서 빼서 얻기]
경로 그래프에서 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = 2 - \lambda^\downarrow_k(G)$라고 하면 $n = 3$에서 $2 - \sqrt{2}, 2, 2 + \sqrt{2}$가 되어 실제의 $0, 1, 3$과 다릅니다. 끝점의 차수가 $1$이라 $\mathrm{L} = 2i - \mathrm{M}$이 아니기 때문입니다. (2)는 사이클 그래프의 차수가 모두 $2$라는 데 기대고 있습니다.
:::

## 확인 질문

:::check[꼭짓점 $n$개인 사이클 그래프에서 고윳값 $0$은 언제 나오고 몇 번 나오는가?]
$2\cos(2\pi k/n) = 0$이고 $0 \le k \le n/2$이면 $2\pi k/n = \pi/2$, 곧 $n = 4k$입니다. 그러므로 $n$이 $4$의 배수일 때만 나오고, 이때 $1 \le k = n/4 \le (n-1)/2$이므로 두 번 나옵니다.
:::

:::check[꼭짓점 $n$개인 경로 그래프에서 고윳값 $0$은 언제 나오는가?]
$\pi k/(n+1) = \pi/2$인 정수 $k$가 있어야 하므로 $n + 1$이 짝수, 곧 $n$이 홀수일 때이고 한 번 나옵니다. 고유함수는 $\sin(\pi j/2)$이고 값이 $1, 0, -1, 0, 1, \dots$입니다. $n$이 짝수이면 $\mathrm{M}_{a^G}$는 전단사입니다.
:::
