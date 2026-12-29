---
title: 엥겔 정리
title_en: Engel's Theorem
aliases: [엥겔의 정리, 멱영 리 대수의 판정, Engel's theorem, Engel theorem on nilpotent Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B30"]
level: undergrad
summary: 멱영사상들로 이루어진 리 대수는 어떤 기저에서 모든 원소의 행렬이 순위삼각이고 따라서 멱영이다. 유한차원 리 대수가 멱영인 것은 정확히 모든 원소의 딸림 표현의 값이 멱영사상일 때이다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, polynomial-of-linear-map-over-a-field, invariant-subspace-over-a-field, quotient-module, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, mathematical-induction, lie-algebra, nilpotent-lie-algebra, triangular-matrix-lie-algebras, common-kernel-of-nilpotent-maps]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.5 Engel's theorem, Theorem 15.24, Definition 15.25, Corollary 15.26, p.81"
    checked: original
    note: "출처 Corollary 15.26 이 (4)의 (i)이다. Theorem 15.24 는 공통으로 0 이 되는 벡터를 주는 정리이고, 거기서 모든 원소의 행렬이 순위삼각인 기저를 얻는 것((1))은 Corollary 15.26 의 증명 안에 한 문장으로 있다. 이 항목은 그 단계를 (1)로 진술하고 증명한다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Exercise 1.2.4, p.9, Exercise 1.2.5 의 (b), p.10; 1.3 Solvable and semisimple Lie algebras, Exercise 1.3.4, p.16"
    checked: original
    note: "출처 Exercise 1.2.5 의 (b)가 (3)의 내용을 묻는다. 예 '기저의 원소만 보고는 알 수 없는 경우' 의 3차원 리 대수는 Exercise 1.3.4 의 n = 1 인 경우이고, 반례 '한 원소의 ad 만 멱영사상인 경우' 의 리 대수는 Exercise 1.2.4 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]라 하자. [[lie-algebra|리 대수]], 부분 리 대수, 딸림 표현 $\operatorname{ad}$, 리 대수 $L(V, V)$는 그 항목의 것이고, 멱영 리 대수는 [[nilpotent-lie-algebra|멱영 리 대수]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 순위삼각행렬은 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]]의 것이다. 멱영 리 대수라는 말은 리 대수 전체에 대한 것이고 멱영사상이라는 말은 사상 하나에 대한 것이다.

$V$가 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $n = \dim_F V$라 하자. $V = \{0_V\}$도 허락한다. $L(V, V)$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $M$이 $L(V, V)$의 부분 리 대수이고 **$M$의 모든 원소가 멱영사상**이라 하자.

1. (순위삼각으로 만드는 기저) $n \ge 1$이면, $V$의 기저 $b_1, \dots, b_n$이 있어 모든 $N \in M$과 모든 $k \in \{1, \dots, n\}$에서
   $$
   Nb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1})
   $$
   이다. 곧 이 기저에 관한 $M$의 모든 원소의 행렬이 순위삼각이다.
2. (따름) $M$은 멱영 리 대수이다. $M$의 원소의 길이 $n$인 모든 열 $N_1, \dots, N_n$에서 $N_1 \circ \cdots \circ N_n = o$이고($n = 0$이면 빈 합성은 $i_V = o$로 읽는다), 모든 $N \in M$에서 $\operatorname{tr} N = 0$이다.

다음 둘은 $M$과 무관하다.

3. (사상 하나) $N \in L(V, V)$가 멱영사상이면 $N^n = o$이고 $\operatorname{tr} N = 0$이다.
4. (엥겔 정리) $L$이 $F$ 위의 유한차원 리 대수라 하자.
   - (i) $L$이 멱영 리 대수인 것은 정확히 모든 $x \in L$에서 $\operatorname{ad}(x) \in L(L, L)$이 멱영사상일 때이다.
   - (ii) $K$가 $L$의 부분 리 대수이고 모든 $x \in K$에서 $L$ 위의 $\operatorname{ad}(x)$가 멱영사상이면 $K$는 멱영 리 대수이다.
:::

:::english
Let $F$ be a field. Lie algebras, Lie subalgebras, the adjoint representation $\operatorname{ad}$ and the Lie algebra $L(V, V)$ are those of that entry; nilpotent Lie algebras are those of the entry on nilpotent Lie algebras, nilpotent maps those of the entry on the common kernel of nilpotent maps, and strictly upper triangular matrices those of the entry on Lie algebras of triangular matrices. Nilpotent Lie algebra is said of a whole Lie algebra, and nilpotent map of a single map.

Let $V$ be a finite-dimensional vector space over $F$ and $n = \dim_F V$. $V = \{0_V\}$ is allowed. $L(V, V)$ and the zero map $o$ are those of the entry on matrices and linear maps over a field, and the trace is that of the entry on traces of linear maps over a field. Let $M$ be a Lie subalgebra of $L(V, V)$ and suppose **every element of $M$ is a nilpotent map**.

1. (A basis making everything strictly upper triangular) If $n \ge 1$, there is a basis $b_1, \dots, b_n$ of $V$ such that for every $N \in M$ and every $k \in \{1, \dots, n\}$
   $$
   Nb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1}).
   $$
   That is, the matrix of every element of $M$ with respect to this basis is strictly upper triangular.
2. (Consequences) $M$ is a nilpotent Lie algebra. For every sequence $N_1, \dots, N_n$ of length $n$ of elements of $M$ we have $N_1 \circ \cdots \circ N_n = o$ (for $n = 0$ the empty composition is read as $i_V = o$), and $\operatorname{tr} N = 0$ for every $N \in M$.

The following two do not involve $M$.

3. (A single map) If $N \in L(V, V)$ is a nilpotent map, then $N^n = o$ and $\operatorname{tr} N = 0$.
4. (Engel's theorem) Let $L$ be a finite-dimensional Lie algebra over $F$.
   - (i) $L$ is a nilpotent Lie algebra exactly when $\operatorname{ad}(x) \in L(L, L)$ is a nilpotent map for every $x \in L$.
   - (ii) If $K$ is a Lie subalgebra of $L$ and $\operatorname{ad}(x)$ on $L$ is a nilpotent map for every $x \in K$, then $K$ is a nilpotent Lie algebra.
:::

## 직관

멱영 리 대수에서는 어떤 원소들을 어떤 순서로 골라 괄호를 되풀이해도 정해진 횟수 안에 $0$이 됩니다. 엥겔 정리의 조건은 훨씬 약해 보입니다. **같은 원소 $x$만** 되풀이할 때 $0$이 되면 된다는 것이고, 그 횟수가 $x$마다 달라도 됩니다. 그런데 유한차원에서는 이 약한 조건이 센 조건을 함의합니다.

이 정리가 쓸모 있는 까닭은 확인할 거리가 줄기 때문입니다. 여러 원소를 섞은 괄호를 모두 따지는 대신 원소를 하나씩 집어 $\operatorname{ad}(x)$만 보면 됩니다. $\operatorname{ad}(x)$는 선형사상 하나이므로 선형대수로 다룰 수 있습니다.

증명은 앞 항목이 준 벡터 하나를 기저 전체로 늘리는 일입니다. 모든 원소가 $0$으로 보내는 $b_1$을 바닥에 놓습니다. $b_1$ 방향을 무시한 공간 $V/\operatorname{span}_F(b_1)$에서도 사상들은 여전히 멱영이므로 다시 공통으로 $0$이 되는 벡터가 있습니다. 그것이 $b_2$입니다. $b_2$는 $0$으로 가지는 않더라도 $b_1$ 방향으로만 갑니다. 이렇게 한 층씩 쌓으면 모든 사상이 층을 적어도 하나씩 내려가게 됩니다.

## 증명

:::idea
(1)은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (4)로 $b_1$을 얻고 $V/\operatorname{span}_F(b_1)$에 귀납 가정을 쓴다. (4)는 딸림 표현의 상에 (2)를 쓴 뒤 $\operatorname{Ran} \operatorname{ad}$가 멱영이면 $L$이 멱영이라는 것으로 맺는다.
:::

:::hint
$M$의 원소들이 $V/\operatorname{span}_F(b_1)$에 유도하는 사상 전체도 멱영사상들로 이루어진 부분 리 대수이다.
:::

:::hint
(4)의 (i)에서 $\operatorname{Ran} \operatorname{ad}$는 $L(L, L)$의 부분 리 대수이고, 그 원소는 가정에 의해 모두 멱영사상이다.
:::

:::proof
**쓰는 사실.** "핵의 (n)"은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], "삼각의 (n)"은 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]], "멱영의 (n)"은 [[nilpotent-lie-algebra|멱영 리 대수]]의 (n)이다.

**1의 증명.** $n$에 관한 [[mathematical-induction|귀납법]]으로, $n$차원인 모든 $V$와 이런 모든 $M$에 대하여 보인다. 핵의 (4)에 의해 $b_1 \ne 0_V$이고 모든 $N \in M$에서 $Nb_1 = 0_V$인 $b_1 \in V$가 있다. $n = 1$이면 $b_1$이 기저이고 끝난다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $W = \operatorname{span}_F(b_1)$은 모든 $N \in M$에 대하여 불변이다. $N$이 $V/W$에 유도하는 사상을 $\bar{N}$이라 하면 $\bar{N}(v + W) = Nv + W$이므로, $N$을 $\bar{N}$으로 보내는 함수는 $M$에서 $L(V/W, V/W)$로의 선형사상이고 합성을 보존하는 식 $\overline{[N, N']} = [\bar{N}, \bar{N'}]$이 성립한다. 따라서 그 상 $\bar{M}$은 $L(V/W, V/W)$의 부분 리 대수이고, 핵의 (1)의 (iii)에 의해 그 원소는 모두 멱영사상이다. $\dim_F V/W = n - 1$이다([[quotient-module|몫가군]]의 표준 준동형은 전사이고 핵이 $1$차원이다). 귀납 가정에 의해 $V/W$의 기저 $c_2, \dots, c_n$이 있어 모든 $N \in M$과 $k \in \{2, \dots, n\}$에서 $\bar{N}c_k \in \operatorname{span}_F(c_2, \dots, c_{k-1})$이다. $k$마다 $b_k + W = c_k$인 $b_k \in V$를 잡는다. 핵의 (3)에 의해 $b_1, \dots, b_n$은 $V$의 기저이고, $Nb_k + W = \bar{N}c_k$이므로 같은 (3)을 $m = k - 1$에 써서 $Nb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1})$이다. 행렬에 관한 말은 삼각의 (6)의 (i)이다.

**2의 증명.** $n = 0$이면 $L(V, V) = \{o\}$이고 $i_V = o$, $\operatorname{tr} o = 0$이므로 모두 성립한다. $n \ge 1$이면 (1)의 기저를 $\mathcal{B}$라 하자. 삼각의 (6)의 (iii)에 의해 $M$은 멱영이고 원소 $n$개의 합성은 $o$이다. $\operatorname{tr} N = \operatorname{tr} [N]_{\mathcal{B}}$는 순위삼각행렬의 대각합이므로 $0$이다(삼각의 (2)).

**3의 증명.** $M = \operatorname{span}_F(N)$으로 둔다. $[N, N] = o$이므로 $M$은 부분 리 대수이다([[lie-algebra|리 대수]]의 (5)의 (iii)). $N^k = o$이면 $(\alpha N)^k = \alpha^k N^k = o$이므로 $M$의 모든 원소가 멱영사상이다. (2)에서 모든 $N_i$를 $N$으로 두면 된다.

**4의 증명.** (i) $L$이 멱영이면 멱영의 (6)에 의해 모든 $x$에서 $\operatorname{ad}(x)$는 멱영사상이다. 거꾸로 모든 $\operatorname{ad}(x)$가 멱영사상이라 하자. $L$은 유한차원 벡터공간이고 $\operatorname{Ran} \operatorname{ad}$는 리 대수 $L(L, L)$의 부분 리 대수이므로([[lie-algebra|리 대수]]의 (7)의 (ii), (9)의 (ii)) (2)에 의해 $\operatorname{Ran} \operatorname{ad}$는 멱영이다. 멱영의 (4)에 의해 $L$은 멱영이다.

(ii) $x \in K$이면 $K$는 $L$ 위의 $\operatorname{ad}(x)$에 대하여 불변이고, 제한한 사상은 리 대수 $K$의 $\operatorname{ad}(x)$이다. 핵의 (1)의 (iii)에 의해 이것은 멱영사상이다. $K$는 유한차원이므로([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)) (i)을 $K$에 쓴다.
:::

## 예시와 반례

:::example[기저의 원소만 보고는 알 수 없는 경우]
$F$ 위의 $3$차원 리 대수가 기저 $p, q, z$에서 $[p, q] = z$이고 $z$와의 괄호는 모두 $0$이라 합시다. $x = \alpha p + \beta q + \gamma z$이면 $\operatorname{ad}(x)$의 값은 모두 $\operatorname{span}_F(z)$에 들고 $\operatorname{ad}(x)z = 0$이므로 $\operatorname{ad}(x)^2 = o$입니다. (4)의 (i)에 의해 이 리 대수는 멱영입니다. 여기서는 일반 원소 $x$에 대해 확인했습니다. 기저의 원소만 보는 것으로는 모자랍니다. $\mathfrak{sl}_2(\mathbb{C})$에서
$$
\begin{gathered}
\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \\
\begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}
\end{gathered}
$$
은 기저이고 셋의 제곱은 모두 $O$이므로 셋의 $\operatorname{ad}$는 멱영사상입니다([[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (2)). 그러나 [[triangular-matrix-lie-algebras|삼각행렬의 리 대수]]의 (5)에 의해 $\mathfrak{sl}_2(\mathbb{C})$는 가해가 아니고, 따라서 멱영도 아닙니다.
:::

:::example[기저를 바꾸어 순위삼각으로 만들기]
$\mathbb{R}^2$ 위에서
$$
N = \begin{pmatrix} 1 & -1 \\ 1 & -1 \end{pmatrix}
$$
이라 하면 $N^2 = O$입니다. $M = \operatorname{span}_{\mathbb{R}}(T_N)$에 (1)을 쓰면, $b_1 = (1, 1)$은 $T_N$이 $0$으로 보내는 벡터이고 $b_2 = (1, 0)$은 $T_N b_2 = (1, 1) = b_1$입니다. 이 기저에서 $T_N$의 행렬은 $(1, 2)$ 성분만 $1$인 순위삼각행렬입니다. 대각합은 처음부터 $1 - 1 = 0$입니다.
:::

:::counterexample[멱영 리 대수라고 (1)의 기저가 있지는 않다]
$2 \times 2$ 대각행렬이 정하는 사상 전체는 $L(F^2, F^2)$의 가환인 부분 리 대수이므로 멱영 리 대수입니다. 그러나 항등함수가 들어 있고 그것은 어떤 기저에서도 행렬이 단위행렬이므로 순위삼각으로 만들 수 없습니다. (1)의 가정은 리 대수가 멱영이라는 것이 아니라 원소가 멱영사상이라는 것입니다. (4)의 (i)에서 멱영사상이어야 하는 것도 $x$가 아니라 $\operatorname{ad}(x)$입니다.
:::

:::counterexample[한 원소의 ad 만 멱영사상인 경우]
$[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수에서 $\operatorname{ad}(y)$는 $x$를 $-y$로, $y$를 $0$으로 보내므로 $\operatorname{ad}(y)^2 = o$입니다. 그러나 $\operatorname{ad}(x)y = y$이므로 $\operatorname{ad}(x)$는 멱영사상이 아니고, 이 리 대수는 멱영이 아닙니다.
:::

## 확인 질문

:::check[$L$이 유한차원 리 대수이고 모든 $x \in L$에서 $\operatorname{ad}(x)^2 = o$이면 $L$은 멱영인가?]
그렇습니다. 모든 $\operatorname{ad}(x)$가 멱영사상이므로 (4)의 (i)을 쓸 수 있습니다. 반대로 멱영 리 대수라고 모든 $\operatorname{ad}(x)^2$이 $o$인 것은 아닙니다. $4 \times 4$ 순위삼각행렬의 리 대수에서 $x = E_{1,2} + E_{2,3}$, $y = E_{3,4}$라 하면($E_{i,j}$는 $(i, j)$ 성분만 $1$인 [[matrix-over-a-ring|행렬]]) $[x, y] = E_{2,4}$이고 $[x, [x, y]] = E_{1,4} \ne O$입니다.
:::

:::check[$n$차원 공간 위의 멱영사상 $N$에서 $N^{n-1} = o$라고 할 수 있는가?]
없습니다. $n \times n$ 행렬 가운데 $1 \le k \le n - 1$인 $k$마다 $(k, k+1)$ 성분이 $1$이고 나머지가 $0$인 것이 정하는 사상은 $e_n$을 $e_{n-1}$로, 이어서 $e_{n-2}$로 보내 $n - 1$번 뒤에 $e_1 \ne 0$이 됩니다. $n$번이 필요합니다.
:::
