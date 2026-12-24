---
title: 초입방체 그래프
title_en: The Hypercube Graph
aliases: [초입방체, n차원 초입방체, 초입방체의 고윳값, 정육면체 그래프, hypercube, cube graph, spectrum of the hypercube]
kind: definition
field: combinatorics
msc: ["05C50", "05C75"]
level: undergrad
summary: 0 과 1 로 이루어진 길이 n 인 열을 꼭짓점으로 하고 꼭 한 자리만 다른 두 열을 이은 그래프가 초입방체이다. 차수와 변의 개수, 거리와 지름, 이분할을 구하고, 자리의 집합 T 마다 부호 함수 하나가 고유함수라는 것에서 인접 사상과 라플라스 사상의 고윳값을 모두 얻는다.
requires: [set-operations, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, number-of-functions, number-of-subsets-of-given-size, binomial-coefficient, even-and-odd, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, function-space-on-a-finite-set, inner-product-space, orthonormal-list, eigenvalue-and-eigenvector, graph, degree-and-handshake-lemma, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, cartesian-product-of-graphs]
sources:
  - ref: nica-spectral-graph-theory
    loc: "1절 Graphs, pp.4, 6, 7(정의, 곱으로 보기, 이분할); 2절의 Diameter and girth 의 표, p.10; 8절 Example 8.10, p.50; 9절 Example 9.3, p.52"
    checked: original
    note: "p.4 가 정의와 꼭짓점의 개수, 차수이고, p.6 은 n개의 K₂ 의 곱이 초입방체라고 적으며, p.7 은 1 의 개수의 짝홀로 이분 그래프임을 보이면서 1 의 개수가 모든 항이 0 인 열까지의 거리라고 적는다. 이것은 (2)의 특수한 경우이고 확인 질문 '모든 항이 $0$인 열에서 거리가 $j$인 꼭짓점은 몇 개인가? 고윳값 $n - 2j$가 나오는 횟수와 견주어 보라.'에서 쓴다. p.10 의 표에 지름 n 이 있다. Example 8.10 은 곱의 고윳값으로, Example 9.3 은 아벨군의 케일리 그래프로 고윳값을 구한다. (5)의 함수는 9.3 의 χ_I 이고, 이 항목은 그것이 고유함수라는 것을 직접 셈한다. 출처의 기호는 Q_n 이고 이 항목은 다른 뜻의 Q 들과 겹치지 않게 바꿨다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.4 Hypercubes, Definition 2.14.7, p.71, Example 2.14.8, p.72; 2.14.5 Cartesian products, Proposition 2.14.12, p.75; 5장의 Exercise 5.29, pp.260–261"
    checked: original
    note: "같은 정의이고 n = 0 도 허락한다. Exercise 5.29 는 라플라스 행렬을 (−1)^⟨a,b⟩ 의 행렬로 대각화하는 문제이고, 그 (a)와 (b)가 (5)의 직교이고 (d)가 (6)의 라플라스 쪽이다. Proposition 2.14.12 가 (4)이며, 증명은 다른 강의의 과제로 미룬다. Example 2.14.8 은 n = 1, 2, 3 인 그림이다."
  - ref: mathlib4-spectral-graphs
    loc: "card, Sensitivity.lean:80; adjacent, Sensitivity.lean:99; adj_iff_proj_eq, Sensitivity.lean:106; adj_iff_proj_adj, Sensitivity.lean:121"
    checked: original
    note: "차례로 꼭짓점의 개수 2ⁿ, 자리가 꼭 하나 다르다는 인접의 정의, 첫 자리가 다른 두 꼭짓점과 같은 두 꼭짓점의 인접을 한 차원 낮은 초입방체로 판정하는 형식 증명이다. 뒤의 둘은 (4)와 같은 내용이고, 이 항목은 마지막 자리를 떼며 출처는 첫 자리를 뗀다."
  - ref: huang-sensitivity-conjecture
    loc: "2절, Theorem 1.1 의 증명의 첫 문단, p.4"
    checked: original
    note: "초입방체를 한 차원 낮은 초입방체 둘과 그 둘을 잇는 변들로 나누어 인접행렬을 블록으로 적는다. (4)를 행렬로 본 것이다."
  - ref: richey-shutty-stover-alon-boppana
    loc: "부록의 목록, p.21"
    checked: original
    note: "예시 '정육면체의 스펙트럼'의 인접 고윳값이 있다. 출처는 마지막 고윳값을 3 으로 인쇄했는데, 고윳값의 합이 0 이어야 하므로 −3 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, $K_2$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 동형은 [[graph-isomorphism|그래프의 동형]], 이분할은 [[bipartite-graph|이분 그래프]], 거리와 지름, $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $G \mathbin{\square} G'$은 [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]], 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이다. $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$와 $\mathbb{R}^V$의 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이고, 고윳값이 나오는 횟수는 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 뜻이다.

**초입방체.** $n$이 자연수라 하자. $0$과 $1$로 이루어진 길이 $n$인 열 $x = (x_1, \dots, x_n)$ 전체의 집합을 $\{0, 1\}^n$으로 쓴다. $1 \le i \le n$일 때 $x$의 $i$번째 항만 $1 - x_i$로 바꾼 열을 $x^{(i)}$로 쓴다. 꼭짓점 집합이 $\{0, 1\}^n$이고, $x$와 $y$가 인접한 것이 정확히 $x_i \ne y_i$인 $i$가 꼭 하나일 때, 곧 $y = x^{(i)}$인 $i$가 있을 때인 그래프를 **$n$차원 초입방체**(hypercube)라 하고 $\mathsf{Cu}_n$으로 쓴다.

**부호 함수.** $T \subseteq \{1, \dots, n\}$일 때 $\{0, 1\}^n$ 위의 함수 $f_T$를
$$
f_T(x) = (-1)^{\sum_{i \in T} x_i}
$$
로 정한다. $f_\emptyset$은 모든 값이 $1$인 함수이다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $\mathrm{M} = \mathrm{M}_{a^G}$, $\mathrm{L} = \mathrm{L}_{a^G}$, $G = \mathsf{Cu}_n$이다.

1. (크기) $\mathsf{Cu}_n$은 꼭짓점이 $2^n$개인 그래프이고, $x$의 이웃은 서로 다른 $n$개의 열 $x^{(1)}, \dots, x^{(n)}$이다. 모든 꼭짓점의 차수는 $n$이고 변은 $n 2^{n-1}$개이다.
2. (거리) $\mathsf{Cu}_n$은 연결 그래프이고, $\operatorname{dist}_{\mathsf{Cu}_n}(x, y)$는 $x_i \ne y_i$인 $i$의 개수이다. 지름은 $n$이다.
3. (이분할) $x_1 + \cdots + x_n$이 짝수인 $x$ 전체의 집합을 $A$, 홀수인 것 전체의 집합을 $B$라 하면 $(A, B)$는 $\mathsf{Cu}_n$의 이분할이고 $|A| = |B| = 2^{n-1}$이다.
4. (차원을 하나 올리기) $\mathsf{Cu}_1 \cong K_2$이고, $(x_1, \dots, x_{n+1})$을 $\bigl((x_1, \dots, x_n),\ x_{n+1} + 1\bigr)$로 보내는 함수는 $\mathsf{Cu}_{n+1}$에서 $\mathsf{Cu}_n \mathbin{\square} K_2$로의 동형사상이다.
5. (고유함수) $T \subseteq \{1, \dots, n\}$이면
   $$
   \begin{aligned}
   \mathrm{M} f_T &= (n - 2|T|)\, f_T, \\
   \mathrm{L} f_T &= 2|T|\, f_T
   \end{aligned}
   $$
   이다. $\langle f_T, f_T \rangle = 2^n$이고, $T \ne U$이면 $\langle f_T, f_U \rangle = 0$이다.
6. (스펙트럼) $0 \le j \le n$인 정수 $j$마다 $\mathrm{M}$의 고윳값 $n - 2j$와 $\mathrm{L}$의 고윳값 $2j$가 각각 $C(n, j)$번 나오고, 다른 고윳값은 없다. 특히
   $$
   \begin{gathered}
   \lambda^\downarrow_1(\mathsf{Cu}_n) = n, \\
   \lambda^\downarrow_2(\mathsf{Cu}_n) = n - 2, \\
   \lambda^\downarrow_{2^n}(\mathsf{Cu}_n) = -n, \\
   \lambda^\uparrow_2(\mathrm{L}) = 2
   \end{gathered}
   $$
   이다.
:::

:::english
Graphs and $K_2$, degrees, isomorphisms, bipartitions, distances and diameters, $\lambda^\downarrow_k(G)$, the Cartesian product $G \mathbin{\square} G'$, and the binomial coefficient $C(n, j)$ are as in the entries on those notions. The weight $a^G$, the operators $\mathrm{M}_a$, $\mathrm{L}_a$ and the inner product on $\mathbb{R}^V$ are those of the entry on the two operators defined by a symmetric weight, $\lambda^\uparrow_k$ is that of the entry on ordered eigenvalues, and the number of times an eigenvalue occurs is meant as in the entry on the spectra of complete graphs and complements.

**Hypercube.** Let $n$ be a natural number. The set of all sequences $x = (x_1, \dots, x_n)$ of length $n$ consisting of $0$s and $1$s is written $\{0, 1\}^n$. For $1 \le i \le n$, the sequence obtained from $x$ by changing only the $i$th term to $1 - x_i$ is written $x^{(i)}$. The graph with vertex set $\{0, 1\}^n$ in which $x$ and $y$ are adjacent exactly when there is exactly one $i$ with $x_i \ne y_i$, that is, when $y = x^{(i)}$ for some $i$, is called the **$n$-dimensional hypercube** and is written $\mathsf{Cu}_n$.

**Sign functions.** For $T \subseteq \{1, \dots, n\}$, define the function $f_T$ on $\{0, 1\}^n$ by
$$
f_T(x) = (-1)^{\sum_{i \in T} x_i}.
$$
The function $f_\emptyset$ has all values equal to $1$.

The following hold. Below, $n$ is a natural number, $\mathrm{M} = \mathrm{M}_{a^G}$, $\mathrm{L} = \mathrm{L}_{a^G}$ and $G = \mathsf{Cu}_n$.

1. (Size) $\mathsf{Cu}_n$ is a graph with $2^n$ vertices, and the neighbours of $x$ are the $n$ distinct sequences $x^{(1)}, \dots, x^{(n)}$. Every vertex has degree $n$, and there are $n 2^{n-1}$ edges.
2. (Distance) $\mathsf{Cu}_n$ is a connected graph, and $\operatorname{dist}_{\mathsf{Cu}_n}(x, y)$ is the number of $i$ with $x_i \ne y_i$. The diameter is $n$.
3. (Bipartition) If $A$ is the set of all $x$ for which $x_1 + \cdots + x_n$ is even and $B$ the set of those for which it is odd, then $(A, B)$ is a bipartition of $\mathsf{Cu}_n$ and $|A| = |B| = 2^{n-1}$.
4. (Raising the dimension by one) $\mathsf{Cu}_1 \cong K_2$, and the function sending $(x_1, \dots, x_{n+1})$ to $\bigl((x_1, \dots, x_n),\ x_{n+1} + 1\bigr)$ is an isomorphism from $\mathsf{Cu}_{n+1}$ to $\mathsf{Cu}_n \mathbin{\square} K_2$.
5. (Eigenfunctions) If $T \subseteq \{1, \dots, n\}$, then
   $$
   \begin{aligned}
   \mathrm{M} f_T &= (n - 2|T|)\, f_T, \\
   \mathrm{L} f_T &= 2|T|\, f_T.
   \end{aligned}
   $$
   Moreover $\langle f_T, f_T \rangle = 2^n$, and $\langle f_T, f_U \rangle = 0$ if $T \ne U$.
6. (Spectrum) For each integer $j$ with $0 \le j \le n$, the eigenvalue $n - 2j$ of $\mathrm{M}$ and the eigenvalue $2j$ of $\mathrm{L}$ each occur $C(n, j)$ times, and there are no other eigenvalues. In particular
   $$
   \begin{gathered}
   \lambda^\downarrow_1(\mathsf{Cu}_n) = n, \\
   \lambda^\downarrow_2(\mathsf{Cu}_n) = n - 2, \\
   \lambda^\downarrow_{2^n}(\mathsf{Cu}_n) = -n, \\
   \lambda^\uparrow_2(\mathrm{L}) = 2.
   \end{gathered}
   $$
:::

## 직관

$n = 2$이면 정사각형, $n = 3$이면 정육면체의 꼭짓점과 모서리입니다. 일반의 $n$에서는 켜고 끄는 단추 $n$개의 상태를 꼭짓점으로 보면 됩니다. 단추를 하나 누르는 것이 변 하나를 따라가는 것이고, 두 상태 사이의 거리는 서로 다른 단추의 개수입니다.

고유함수도 단추로 읽을 수 있습니다. $f_T$는 $T$에 드는 단추 가운데 켜진 것이 짝수 개인지 홀수 개인지를 $\pm 1$로 적은 것입니다. $T$ 밖의 단추를 누르면 값이 그대로이고 $T$ 안의 단추를 누르면 부호가 바뀝니다. 그래서 이웃 $n$개의 값을 더하면 $n - |T|$개는 $f_T(x)$, $|T|$개는 $-f_T(x)$이고, 합은 $(n - 2|T|) f_T(x)$입니다. $T$의 개수와 꼭짓점의 개수가 둘 다 $2^n$이라 이것으로 고유함수가 모두 채워집니다.

(4)를 되풀이하면 $\mathsf{Cu}_n$은 $K_2$를 $n$번 곱한 그래프이고, 고윳값 $n - 2j$는 $1$을 $n - j$번, $-1$을 $j$번 고른 합으로도 보입니다.

## 성질의 증명

:::idea
이웃이 $x^{(1)}, \dots, x^{(n)}$이라는 것에서 모두 나온다. (5)의 직교는 한 자리를 뒤집어 합의 부호를 바꾸는 것이고, (6)은 서로 직교하는 고유함수가 꼭짓점의 개수만큼 있다는 것이다.
:::

:::hint
$i \in T$일 때와 $i \notin T$일 때 $f_T(x^{(i)})$를 $f_T(x)$로 나타내 보십시오.
:::

:::hint
$T \ne U$이면 둘 가운데 하나에만 드는 $i$가 있습니다. $x$를 $x^{(i)}$로 바꾸면 $f_T(x) f_U(x)$는 어떻게 됩니까?
:::

:::proof
**(1).** $\{0, 1\}^n$의 원소는 $2^n$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 인접의 조건은 $x$와 $y$를 바꾸어도 같고 $x$는 자신과 인접하지 않으므로 이런 그래프가 있다. $x^{(i)}$는 $x$와 $i$번째 자리에서만 다르므로 $i$가 다르면 서로 다르고, 이웃은 이 $n$개뿐이다. 변의 개수의 $2$배는 차수의 합 $n 2^n$이다.

**(2).** $x_i \ne y_i$인 $i$의 개수를 $d$라 하자. $x$에서 시작해 그런 자리를 하나씩 뒤집으면 $y$로 가는 길이 $d$인 걸음이므로 연결 그래프이고 거리는 $d$ 이하이다. 거꾸로 걸음의 한 단계는 한 자리만 바꾸므로, 길이 $m$인 걸음의 두 끝이 다른 자리는 $m$개 이하이다. 곧 거리는 $d$ 이상이다. $d \le n$이고, 모든 항이 $0$인 열과 모든 항이 $1$인 열에서 $d = n$이므로 지름은 $n$이다.

**(3).** $x^{(i)}$의 항의 합은 $x$의 것과 $1$만큼 다르므로 인접한 두 꼭짓점의 하나는 $A$에, 하나는 $B$에 있다. $x$를 $x^{(1)}$로 보내는 함수는 두 번 쓰면 제자리로 돌아오므로 $A$와 $B$ 사이의 전단사를 준다. $|A| + |B| = 2^n$이므로 둘 다 $2^{n-1}$이다.

**(4).** $\mathsf{Cu}_1$은 꼭짓점이 $2$개이고 그 둘이 인접하므로 완전그래프이다. $K_2$의 꼭짓점은 $1$, $2$이므로 적은 함수는 $\{0, 1\}^{n+1}$에서 $\{0, 1\}^n \times \{1, 2\}$로의 전단사이다. $x, y \in \{0, 1\}^{n+1}$이 꼭 한 자리에서 다른 것은 정확히, 처음 $n$개의 자리에서 꼭 하나 다르고 $x_{n+1} = y_{n+1}$이거나, 처음 $n$개의 자리가 모두 같고 $x_{n+1} \ne y_{n+1}$일 때이다. 이것은 데카르트 곱의 두 조건이다.

**(5).** $i \notin T$이면 $f_T(x^{(i)}) = f_T(x)$이다. $i \in T$이면 지수가 $1$만큼 변하므로 $f_T(x^{(i)}) = -f_T(x)$이다. 따라서
$$
\begin{aligned}
&\mathrm{M} f_T(x) \\
&= \sum_{i=1}^{n} f_T(x^{(i)}) \\
&= (n - |T|) f_T(x) - |T| f_T(x)
\end{aligned}
$$
이다. 모든 차수가 $n$이므로 $\mathrm{L} f_T = n f_T - \mathrm{M} f_T = 2|T| f_T$이다([[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2)의 (ii)).

$f_T(x)^2 = 1$이므로 $\langle f_T, f_T \rangle = 2^n$이다. $T \ne U$이면 $T$와 $U$ 가운데 꼭 하나에만 드는 $i$가 있다. 그 $i$에서 $f_T(x^{(i)}) f_U(x^{(i)}) = -f_T(x) f_U(x)$이다. $x$를 $x^{(i)}$로 보내는 함수는 전단사이므로 $\langle f_T, f_U \rangle = -\langle f_T, f_U \rangle$이고, 이 값은 $0$이다.

**(6).** $\{1, \dots, n\}$의 부분집합은 $2^n$개이고 $f_T$들은 $0$이 아니며 서로 직교한다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (1)에 의해 $\mathrm{M}$의 크기순 고윳값은 $n - 2|T|$들을, $\mathrm{L}$의 것은 $2|T|$들을 늘어놓은 것이다. $|T| = j$인 $T$는 $C(n, j)$개이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)). $j = 0$과 $j = n$에서 $C(n, j) = 1$이고, $j = 1$에서 $C(n, 1) = n \ge 1$이므로 마지막 네 값을 얻는다($n = 1$이면 $n - 2 = -n$이고 둘째 값과 셋째 값은 같은 항이다).
:::

## 예시와 반례

:::example[정육면체의 스펙트럼]
$n = 3$이면 $\mathrm{M}$의 고윳값은 $3, 1, 1, 1, -1, -1, -1, -3$이고 $\mathrm{L}$의 고윳값은 $0, 2, 2, 2, 4, 4, 4, 6$입니다. 제곱의 합 $9 + 3 + 3 + 9 = 24$는 변의 개수 $12$의 $2$배입니다. 서로 다른 고윳값이 $4$개이고 지름 $3$보다 꼭 $1$이 많습니다. 일반의 $n$에서도 서로 다른 고윳값은 $n + 1$개이고 지름은 $n$입니다.
:::

:::example[자리 두 개를 함께 보는 부호 함수]
$n = 3$, $T = \{1, 3\}$이면 $f_T(x) = (-1)^{x_1 + x_3}$입니다. $x = (1, 0, 0)$에서 값은 $-1$이고, 이웃 $(0, 0, 0)$, $(1, 1, 0)$, $(1, 0, 1)$에서의 값은 차례로 $1$, $-1$, $1$입니다. 합 $1$은 $(3 - 2 \cdot 2) \cdot (-1)$입니다.
:::

:::counterexample[값이 $\pm 1$이 아닌 고유함수]
$n = 2$에서 $g = f_{\{1\}} + f_{\{2\}}$는 $(0, 0)$에서 $2$, $(1, 1)$에서 $-2$, 나머지 두 점에서 $0$입니다. $f_{\{1\}}$과 $f_{\{2\}}$가 같은 고윳값 $0$에 속하므로 $g$도 고윳값 $0$에 속하는 고유함수이지만 어떤 $f_T$의 상수배도 아닙니다. $f_T$들은 고유함수로 된 기저 하나를 이룰 뿐, 고유함수를 모두 적은 것이 아닙니다.
:::

## 확인 질문

:::check[$\mathsf{Cu}_n$의 고윳값에 $0$이 있는 것은 언제이고 몇 번 나오는가?]
$n - 2j = 0$인 정수 $j$가 있어야 하므로 $n$이 짝수일 때이고, 그때 $j = n/2$라 $C(n, n/2)$번 나옵니다. $n = 4$이면 $6$번입니다.
:::

:::check[모든 항이 $0$인 열에서 거리가 $j$인 꼭짓점은 몇 개인가? 고윳값 $n - 2j$가 나오는 횟수와 견주어 보라.]
(2)에 의해 $1$이 꼭 $j$개인 열의 개수이고 $C(n, j)$입니다. (6)의 횟수와 같은 수입니다. 앞의 것은 $1$이 있는 자리의 집합을, 뒤의 것은 $f_T$의 $T$를 세므로 둘 다 $\{1, \dots, n\}$의 원소 $j$개인 부분집합의 개수입니다.
:::
