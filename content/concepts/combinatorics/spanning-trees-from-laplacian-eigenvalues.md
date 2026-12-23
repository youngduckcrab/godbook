---
title: 라플라스 고윳값과 생성나무의 개수
title_en: Laplacian Eigenvalues and the Number of Spanning Trees
aliases: [생성나무의 개수와 고윳값, 행렬-나무 정리의 고윳값 꼴, 초입방체의 생성나무의 개수, 완전 이분 그래프의 생성나무의 개수, spanning trees from Laplacian eigenvalues, eigenvalue form of the matrix-tree theorem, number of spanning trees of the hypercube]
kind: theorem
field: combinatorics
msc: ["05C50", "05C05", "05C30"]
level: undergrad
summary: 꼭짓점이 n개인 그래프의 생성나무의 개수에 n을 곱하면 둘째부터 끝까지의 라플라스 고윳값의 곱이 된다는 것을 행렬-나무 정리에서 증명한다. 이것으로 완전 이분 그래프와 초입방체의 생성나무를 세고, 경로 그래프에서는 거꾸로 코사인으로 된 곱의 값을 얻는다.
requires: [set-operations, function, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, power-of-a-real-number, square-root-exists, finite-product-of-reals, sum-over-a-finite-set, binomial-coefficient, number-of-subsets-of-given-size, dimension, basis, linear-map, matrix, minor-matrix, matrix-vector-product, matrix-in-bases, determinant, determinant-of-transpose, determinant-of-triangular-matrix, determinant-and-trace-of-linear-map, inner-product-space, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, orthogonal-complement, cosine-and-sine, definition-of-pi, graph, degree-and-handshake-lemma, graph-isomorphism, bipartite-graph, subgraph, components-of-a-graph, tree, spanning-tree, laplacian-matrix-of-a-graph, matrix-tree-theorem, cayley-formula, spanning-tree-count-examples, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, hypercube-graph, spectra-of-cycles-and-paths, laplacian-eigenvalues-of-a-graph]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.15.1 The theorem, Theorem 5.15.1 (b), (c), pp.252–253 과 그 증명, pp.253–254; 5.15.2 Application: counting spanning trees of K_{n,m}, Exercise 5.25 와 풀이, pp.255–258, Theorem 5.15.3, p.258, Exercise 5.26, pp.258–259, Exercise 5.27, p.259, Exercise 5.29, pp.260–261; 5.14.5 Application: Counting the spanning trees of K_n, Theorem 5.14.8, p.234; 5.16.3 Counting de Bruijn sequences, Theorem 5.16.5 (c), p.269, 식 (38)과 그 뒤 문단, p.272"
    checked: original
    note: "Theorem 5.15.1 (c)가 이 항목의 (1)이다. 출처는 겹친 변과 고리를 허락하는 다중그래프에서 진술하고, λ_n = 0 이 되게 늘어놓은 고윳값의 곱 λ_1 ⋯ λ_{n−1} 을 n 으로 나눈 수가 생성나무의 개수라고 적는다. 증명은 다항식 det(tI_n + L) 의 t 의 계수가 소행렬식 n 개의 합이라는 (32)를 거친다. 이 항목은 모든 성분이 1 인 행렬을 L 에 더해 행렬식을 두 가지로 계산한다. Theorem 5.16.5 (c)는 균형 잡힌 방향 다중그래프에서의 같은 식이다. p.272 는 나가는 차수가 모두 k 인 방향그래프에서 라플라스 행렬의 고윳값이 k 에서 인접행렬의 고윳값을 뺀 것임을 써서 그 곱을 구하며, 이 항목의 (3)과 같은 길이다. (4)의 (i)은 Exercise 5.25 의 답인 Theorem 5.15.3 과 같고, Exercise 5.26 (a)는 한쪽의 꼭짓점이 둘인 경우를 행렬-나무 정리 없이 세게 한다. 출처의 풀이는 고윳값 대신 소행렬식을 직접 계산한다. (4)의 (ii)는 Exercise 5.29 (e)와 같은 결과이다. 출처는 고윳값을 (−1)^{⟨a,b⟩} 를 성분으로 하는 행렬로 구하고 개수를 k = 1, …, n 에 걸친 (2k)^{\\binom{n}{k}} 의 곱을 2^n 으로 나눈 꼴로 적으며, 이 항목은 2 의 거듭제곱을 한데 모은 꼴로 적는다. Exercise 5.27 은 대각성분이 2 이고 그 바로 옆의 성분이 −1 인 (n − 1) × (n − 1) 행렬의 행렬식이 n 임을 보이게 한다. 이 행렬의 고윳값이 (4)의 (iii)의 인수들이므로 두 결과는 같은 등식이다. 예시 '완전그래프'는 출처 Theorem 5.14.8(케일리 공식)와 같은 개수이다."
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 첫 소절의 Notes, p.47"
    checked: original
    note: "Notes 는 라플라스 사상의 유래를 1847년 키르히호프의 전기회로망 연구에서 찾고, 오늘날의 꼴로 적은 행렬-나무 정리가 생성나무의 개수를 라플라스 고윳값으로 나타내는 식을 준다고 적는다. 식 자체는 적지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 완전그래프는 [[graph|그래프]], 완전 이분 그래프는 [[bipartite-graph|이분 그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 생성나무의 개수는 [[matrix-tree-theorem|행렬-나무 정리]]의 것이다. $\mathrm{L}_a$와 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], 초입방체 $\mathsf{Cu}_m$은 [[hypercube-graph|초입방체]], 이항계수 $C(m, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 실수의 열의 곱과 빈 곱 $1$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$이며 $\lambda_k = \lambda^\uparrow_k(\mathrm{L}_{a^G})$라 하자. $G$의 생성나무의 개수를 $t$로 쓴다. 다음이 성립한다.

1. (고윳값의 곱) 길이 $n - 1$인 열 $\lambda_2, \dots, \lambda_n$에 대하여
   $$
   n\,t = \lambda_2 \lambda_3 \cdots \lambda_n
   $$
   이다. $n = 1$이면 오른쪽은 빈 곱 $1$이다. 연결 그래프가 아니면 양쪽이 모두 $0$이다.
2. (같은 값을 모으기) $p \ge 0$이 정수이고 $\nu_1, \dots, \nu_p$가 실수의 열, $r_1, \dots, r_p$가 $0$ 이상인 정수의 열이며, 열 $\lambda_2, \dots, \lambda_n$이 $r_1$개의 $\nu_1$, 그 뒤에 $r_2$개의 $\nu_2$, 이렇게 해서 끝에 $r_p$개의 $\nu_p$를 차례로 이어 적은 것이면
   $$
   n\,t = \nu_1^{r_1} \nu_2^{r_2} \cdots \nu_p^{r_p}
   $$
   이다.
3. (차수가 일정할 때) $d$가 $0$ 이상인 정수이고 $G$의 모든 꼭짓점의 차수가 $d$이면, $n\,t$는 $k$번째 항이 $d - \lambda^\downarrow_{k+1}(G)$인 길이 $n - 1$인 열의 곱이다.
4. (세 그래프)
   - (i) $p$, $q$가 자연수이고 $A$, $B$가 $|A| = p$, $|B| = q$인 서로소인 집합이면, $A$와 $B$ 위의 완전 이분 그래프의 생성나무의 개수는 $p^{q-1} q^{p-1}$이다.
   - (ii) $m$이 자연수이면 $\mathsf{Cu}_m$의 생성나무의 개수는
     $$
     \begin{aligned}
     &2^{2^m - m - 1} \\
     &\cdot 1^{C(m, 1)}\, 2^{C(m, 2)} \cdots m^{C(m, m)}
     \end{aligned}
     $$
     이다.
   - (iii) $m$이 자연수이면 $k$번째 항이 $2 - 2\cos(\pi k / m)$인 길이 $m - 1$인 열의 곱은 $m$이다.
:::

:::english
Graphs and complete graphs are as in the entry on graphs, complete bipartite graphs as in the entry on bipartite graphs, degrees as in the entry on degrees and the handshake lemma, and the number of spanning trees as in the entry on the matrix-tree theorem. The map $\mathrm{L}_a$ and the weight $a^G$ are as in the entry on the two maps of a symmetric weight, $\lambda^\uparrow_k$ as in the entry on ordered eigenvalues, $\lambda^\downarrow_k(G)$ as in the entry on closed walks, diameter and the spectrum, the hypercube $\mathsf{Cu}_m$ as in the entry on hypercubes, and the binomial coefficient $C(m, k)$ as in the entry on binomial coefficients. The product of a sequence of real numbers and the empty product $1$ are as in the entry on finite products of real numbers.

Let $G = (V, E)$ be a graph, $n = |V|$ and $\lambda_k = \lambda^\uparrow_k(\mathrm{L}_{a^G})$. Write $t$ for the number of spanning trees of $G$. The following hold.

1. (Product of eigenvalues) For the sequence $\lambda_2, \dots, \lambda_n$ of length $n - 1$,
   $$
   n\,t = \lambda_2 \lambda_3 \cdots \lambda_n.
   $$
   If $n = 1$, the right-hand side is the empty product $1$. If the graph is not connected, both sides are $0$.
2. (Collecting equal values) Let $p \ge 0$ be an integer, $\nu_1, \dots, \nu_p$ a sequence of real numbers and $r_1, \dots, r_p$ a sequence of nonnegative integers, and suppose that the sequence $\lambda_2, \dots, \lambda_n$ consists of $r_1$ copies of $\nu_1$ followed by $r_2$ copies of $\nu_2$ and so on, ending with $r_p$ copies of $\nu_p$. Then
   $$
   n\,t = \nu_1^{r_1} \nu_2^{r_2} \cdots \nu_p^{r_p}.
   $$
3. (Constant degree) If $d$ is a nonnegative integer and every vertex of $G$ has degree $d$, then $n\,t$ is the product of the sequence of length $n - 1$ whose $k$-th term is $d - \lambda^\downarrow_{k+1}(G)$.
4. (Three graphs)
   - (i) If $p$ and $q$ are positive integers and $A$ and $B$ are disjoint sets with $|A| = p$ and $|B| = q$, then the complete bipartite graph on $A$ and $B$ has $p^{q-1} q^{p-1}$ spanning trees.
   - (ii) If $m$ is a positive integer, the number of spanning trees of $\mathsf{Cu}_m$ is
     $$
     \begin{aligned}
     &2^{2^m - m - 1} \\
     &\cdot 1^{C(m, 1)}\, 2^{C(m, 2)} \cdots m^{C(m, m)}.
     \end{aligned}
     $$
   - (iii) If $m$ is a positive integer, the product of the sequence of length $m - 1$ whose $k$-th term is $2 - 2\cos(\pi k / m)$ is $m$.
:::

## 직관

행렬-나무 정리는 라플라스 행렬에서 행과 열을 하나씩 지운 행렬의 행렬식이 생성나무의 개수라고 말합니다. 그런데 행렬식은 고윳값의 곱이기도 합니다. 라플라스 행렬 자신은 고윳값 $0$이 있어서 곱이 $0$이고, 행과 열을 지우면 고윳값이 바뀌어 버립니다. $0$만 빼고 나머지를 곱한 수가 필요한데, 그것이 생성나무의 개수의 $n$배라는 것이 (1)입니다.

$0$을 치우는 방법은 모든 성분이 $1$인 행렬 $J$를 더하는 것입니다. $J$는 상수함수에는 $n$을 곱하고, 값의 합이 $0$인 함수는 $0$으로 보냅니다. 그래서 $L_G + J$에서는 고윳값 $0$만 $n$으로 바뀌고 다른 고윳값은 그대로입니다. 한편 $L_G + J$의 행렬식은 행과 열을 더하고 빼는 것만으로 $n^2$과 소행렬식의 곱이 됩니다. 두 계산을 견주면 $n$이 한 번 약분됩니다.

이 식은 고윳값을 이미 아는 그래프에서 힘을 냅니다. 초입방체의 생성나무를 직접 세기는 어렵지만 고윳값은 $0, 2, 4, \dots, 2m$뿐이고 몇 번씩 나오는지도 압니다. 거꾸로 생성나무의 개수를 아는 그래프에서는 고윳값의 곱을 알게 됩니다. (4)의 (iii)은 경로 그래프가 나무라서 생성나무가 하나뿐이라는 말을 코사인으로 옮긴 것입니다.

## 증명

:::idea
모든 성분이 $1$인 행렬을 라플라스 행렬에 더한 행렬의 행렬식을, 고유벡터 기저로 한 번, 행과 열의 연산으로 한 번 계산한다.
:::

:::hint
상수함수를 단위벡터로 만든 것과, 그것에 직교하는 고유벡터들로 $\mathbb{R}^n$의 기저를 만드십시오. 이 기저에서 $L_G + J$는 대각행렬입니다.
:::

:::hint
$L_G + J$의 첫 행에 다른 행을 모두 더하면 첫 행의 성분이 모두 $n$이 됩니다. $L_G$의 열의 합이 $0$이기 때문입니다.
:::

:::proof
**(1).** $n = 1$이면 행렬-나무 정리의 (2)에 의해 $t = 1$이고 오른쪽은 빈 곱 $1$이다. $n \ge 2$라 하자.

*이름 바꾸기.* [[graph-isomorphism|그래프의 동형]]의 (5)에 의해 $G$에서 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프 $G'$으로의 동형사상 $\varphi$가 있다. 대칭 무게가 정하는 두 사상의 (6)과 크기순 고윳값의 (2)의 (ii)에 의해 두 그래프의 라플라스 사상의 크기순 고윳값은 같다. $\varphi$와 그 역함수로 생성 부분그래프를 옮기면 [[subgraph|부분그래프]]의 (7)과 [[tree|나무와 숲]]의 (2)에 의해 $G$의 생성나무와 $G'$의 생성나무가 하나씩 짝지어지므로 생성나무의 개수도 같다. 따라서 $V = \{1, \dots, n\}$이라 해도 된다. $L = L_G$는 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]이고, 대칭 무게가 정하는 두 사상의 (4)의 (ii)에 의해 $\mathrm{L}_{a^G} = T_L$이다. $J$를 모든 성분이 $1$인 $n \times n$ 행렬, $A = L + J$라 하자. $f \in \mathbb{R}^n$이면
$$
T_A f = T_L f + \langle f, e_V \rangle e_V
$$
이다.

*고윳값으로 계산하기.* $u = \frac{1}{\sqrt{n}} e_V$라 하자. $\lVert u \rVert = 1$이고 $T_L u = 0$이다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (1)에 의해 $0 = \lambda_1 = \lambda^\downarrow_n(T_L)$이다. $U = \operatorname{span}(u)^\perp$, $T' = T_L|_U$라 하면 크기순 고윳값의 (6)에 의해 $\dim U = n - 1$이고 $T'$은 자기수반이며, 그 (ii)를 $j = n$으로 쓰면 $1 \le k \le n - 1$에서 $\lambda^\downarrow_k(T') = \lambda^\downarrow_k(T_L)$이다. 작은 것부터 세면 $\lambda^\uparrow_k(T') = \lambda_{k+1}$이다. $T'$의 크기순 고윳값 기저를 거꾸로 늘어놓은 것을 $w_1, \dots, w_{n-1}$이라 하면 이것은 $U$의 정규직교 기저이고 $T_L w_k = \lambda_{k+1} w_k$이다. [[orthonormal-list|직교하는 열과 정규직교 열]]의 (5)에 의해 $\mathcal{B} = u, w_1, \dots, w_{n-1}$은 길이 $n$인 정규직교 열이고, [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 $\mathbb{R}^n$의 기저이다. $\langle u, e_V \rangle = \sqrt{n}$이고 $\langle w_k, e_V \rangle = 0$이므로
$$
\begin{aligned}
T_A u &= \sqrt{n}\, e_V = n u, \\
T_A w_k &= \lambda_{k+1} w_k
\end{aligned}
$$
이다. [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해 $[T_A]_{\mathcal{B}}$는 대각성분이 차례로 $n, \lambda_2, \dots, \lambda_n$인 대각행렬이다. [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (1), (2)와 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (5), 실수의 유한 곱의 (2)에 의해
$$
\det A = \det [T_A]_{\mathcal{B}} = n\,(\lambda_2 \cdots \lambda_n)
$$
이다.

*행과 열의 연산으로 계산하기.* 라플라스 행렬의 (1)과 (3)에 의해 $L$의 각 행의 합과 각 열의 합은 $0$이다. $A$의 첫 행에 $2$번째부터 $n$번째까지의 행을 차례로 더하면 [[determinant|행렬식]]의 (5)에 의해 행렬식은 그대로이고, 첫 행의 성분은 $A$의 열의 합, 곧 모두 $n$이 된다. 같은 항목의 (7)의 (b)에 의해, 첫 행의 성분이 모두 $1$이고 나머지 행이 $A$와 같은 행렬을 $B$라 하면 $\det A = n \det B$이다. $B$의 $2$번째부터 $n$번째까지의 행에서 첫 행을 빼도 행렬식은 그대로이고, 그 결과는 첫 행의 성분이 모두 $1$이고 $i \ge 2$인 $i$번째 행이 $L$의 $i$번째 행인 행렬이다. 이 행렬의 첫 열에 다른 열을 모두 더하면 [[determinant-of-transpose|전치행렬의 행렬식]]의 (7)에 의해 행렬식은 그대로이다. 새 첫 열의 성분은 첫 행에서 $n$, 다른 행에서는 $L$의 행의 합인 $0$이다. 첫 행과 첫 열을 지운 소행렬은 $L^{(1,1)}$이므로 삼각행렬의 행렬식의 (1)에 의해 $\det B = n \det L^{(1,1)}$이다. 행렬-나무 정리의 (1)에 의해 $\det L^{(1,1)} = t$이므로
$$
\det A = n^2\, t
$$
이다.

두 식을 견주고 $n$으로 나누면 $n\,t = \lambda_2 \cdots \lambda_n$이다. $G$가 연결 그래프가 아니면 [[spanning-tree|생성나무]]의 (1)에 의해 $t = 0$이다.

**(2).** $p$에 대한 귀납법으로, 이렇게 이어 적은 열의 곱이 $\nu_1^{r_1} \cdots \nu_p^{r_p}$임을 보인다. $p = 0$이면 빈 열이고 두 곱이 모두 $1$이다. $p$에서 $p + 1$로 갈 때, 전체 열은 처음 $p$ 묶음의 열에 $r_{p+1}$개의 $\nu_{p+1}$을 이어 붙인 것이므로 실수의 유한 곱의 (2)와 (4)에 의해 그 곱은 $(\nu_1^{r_1} \cdots \nu_p^{r_p})\, \nu_{p+1}^{r_{p+1}}$이다. 이제 (1)을 쓴다.

**(3).** 대칭 무게가 정하는 두 사상의 (4)의 (i)에 의해 모든 $x$에서 $a^G_x = d$이므로 크기순 고윳값의 (4)의 (iii)에 의해 $\lambda_{k+1} = d - \lambda^\downarrow_{k+1}(G)$이다. (1)에 넣는다.

**(4)의 (i).** $A$와 $B$의 이름을 바꾸면 $p$와 $q$가 바뀌고 $p^{q-1} q^{p-1}$은 그대로이므로 $p \le q$라 해도 된다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (ii)에 의해 크기순 고윳값은 $0$과 $p + q$ 하나씩, $q - 1$개의 $p$, $p - 1$개의 $q$를 늘어놓은 것이다. $0 < p \le q < p + q$이므로 $\lambda_2, \dots, \lambda_{p+q}$는 $q - 1$개의 $p$, $p - 1$개의 $q$, 한 개의 $p + q$를 차례로 적은 것이다. (2)에 의해
$$
(p + q)\,t = p^{q-1} q^{p-1} (p + q)
$$
이고 $p + q > 0$으로 나누면 된다.

**(4)의 (ii).** 초입방체의 (1)과 (6)에 의해 꼭짓점은 $2^m$개이고, 크기순 고윳값은 $0$ 하나 뒤에 $C(m, 1)$개의 $2$, $C(m, 2)$개의 $4$, 이렇게 해서 $C(m, m)$개의 $2m$을 차례로 적은 것이다. (2)에 의해 $2^m t$는 $k$번째 항이 $(2k)^{C(m, k)} = 2^{C(m, k)} k^{C(m, k)}$인 길이 $m$인 열의 곱이다. 실수의 유한 곱의 (3)에 의해 이것은 $k$번째 항이 $2^{C(m, k)}$인 열의 곱과 $k$번째 항이 $k^{C(m, k)}$인 열의 곱을 곱한 것이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i)을 되풀이하면 앞의 것은 $2$의 $C(m, 1) + \cdots + C(m, m)$제곱이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (3)과 $C(m, 0) = 1$에 의해 지수는 $2^m - 1$이다. $2^m - 1 = m + (2^m - m - 1)$이고 $2^m \ge m + 1$이므로 $2^m$으로 나누면 적은 식이 된다.

**(4)의 (iii).** $G$가 꼭짓점 $m$개인 경로 그래프라 하자. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (4)에 의해 $\lambda_{k+1} = 2 - 2\cos(\pi k / m)$이므로, (1)에 의해 $G$의 생성나무의 개수가 $1$임을 보이면 된다. $m = 1$이면 행렬-나무 정리의 (2)이고, $m = 2$이면 나무와 숲의 (4)에 의해 $G$는 나무이다. $m \ge 3$이면 $G$는 꼭짓점 $m$개인 사이클 그래프에서 변 $\{m, 1\}$을 지운 것이므로 [[spanning-tree-count-examples|생성나무 개수의 예]]의 (2)에 의해 나무이다. 나무의 생성나무는 같은 항목의 (1)에 의해 자신 하나뿐이다.
:::

## 예시와 반례

:::example[완전그래프]
$n \ge 2$일 때 $K_n$의 라플라스 고윳값은 $0$ 하나와 $n - 1$개의 $n$입니다. (2)에 의해 $n\,t = n^{n-1}$이므로 $t = n^{n-2}$이고, [[cayley-formula|케일리 공식]]의 값과 같습니다. $n = 1$이면 곱이 비어 $t = 1$입니다.
:::

:::example[삼차원 초입방체]
$\mathsf{Cu}_3$의 라플라스 고윳값은 $0$이 한 번, $2$가 세 번, $4$가 세 번, $6$이 한 번입니다. 곱은 $8 \cdot 64 \cdot 6 = 3072$이고 꼭짓점의 개수 $8$로 나누면 생성나무는 $384$개입니다. (4)의 (ii)의 식으로는 $2^{8 - 3 - 1} \cdot 1^3 \cdot 2^3 \cdot 3^1 = 16 \cdot 24 = 384$입니다. $m = 2$이면 $2^1 \cdot 1^2 \cdot 2^1 = 4$이고, 꼭짓점이 넷인 사이클에서 변 하나를 지우는 방법의 수와 맞습니다.
:::

:::example[꼭짓점 넷의 완전그래프에서 변 하나를 지운 그래프]
$V = \{1, 2, 3, 4\}$에서 $\{3, 4\}$만 변이 아닌 그래프의 라플라스 고윳값은 $0, 2, 4, 4$입니다. $(0, 0, 1, -1)$이 $2$에, $(1, -1, 0, 0)$과 $(1, 1, -1, -1)$이 $4$에 속합니다. 곱이 $32$이므로 생성나무는 $8$개입니다. $K_4$의 생성나무 $16$개 가운데 $\{3, 4\}$를 쓰는 것이 $8$개라는 말이기도 합니다.
:::

:::counterexample[인접 고윳값이 같고 생성나무의 개수가 다른 두 그래프]
꼭짓점 $0$이 $1, 2, 3, 4$와 인접한 별 모양의 그래프와, $1, 2, 3, 4$가 사이클을 이루고 $0$이 고립된 그래프는 인접 고윳값이 모두 $2, 0, 0, 0, -2$입니다. 앞의 것은 나무라서 생성나무가 $1$개이고, 뒤의 것은 연결 그래프가 아니라서 $0$개입니다. (3)에서 차수가 일정하다는 가정을 빼면 인접 고윳값만으로는 생성나무의 개수를 알 수 없습니다.
:::

## 확인 질문

:::check[라플라스 고윳값이 $0, 1, 3, 4$인 그래프의 생성나무는 몇 개인가?]
고윳값이 넷이므로 $n = 4$이고 $4t = 1 \cdot 3 \cdot 4 = 12$에서 $t = 3$입니다. 삼각형에 꼭짓점 하나를 변 하나로 매단 그래프가 이런 그래프이고, 삼각형의 세 변 가운데 하나를 지운 것이 생성나무입니다.
:::

:::check[라플라스 고윳값이 $0, 1, 2, 3$인 그래프가 있는가?]
없습니다. 있다면 $n = 4$이고 $4t = 1 \cdot 2 \cdot 3 = 6$인데, $t$가 정수라서 그럴 수 없습니다. 고윳값의 합은 $6 = 2|E|$로 변이 셋인 그래프에서 나올 수 있는 값이므로, 합만 보아서는 걸러지지 않습니다.
:::
