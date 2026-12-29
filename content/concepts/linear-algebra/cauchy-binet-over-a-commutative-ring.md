---
title: 가환환 위의 코시–비네와 라플라스 전개
title_en: The Cauchy–Binet Formula and Laplace Expansion over a Commutative Ring
aliases: [가환환 위의 코시-비네 공식, 비네-코시 공식, 라플라스 전개, 곱의 소행렬식, 소행렬식 아이디얼의 불변성, 블록 대각행렬의 소행렬식 아이디얼, Binet-Cauchy formula, Laplace expansion, determinantal ideals]
kind: theorem
field: linear-algebra
msc: ["15A15", "13C99"]
level: undergrad
summary: "가환환 위의 두 행렬의 곱의 소행렬식을 두 행렬의 소행렬식의 곱의 합으로 나타내고, 행렬식을 고른 여러 행을 따라 한꺼번에 전개한다. 이로부터 소행렬식 아이디얼이 가역행렬을 곱하거나 전치해도 바뀌지 않음을 보이고, 블록 대각행렬의 소행렬식 아이디얼을 구한다."
requires: [set-operations, finite-set, function-composition, injective-surjective-bijective, inverse-function, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, pigeonhole-principle, mathematical-induction, number-of-functions, number-of-subsets-of-given-size, increasing-listing-of-finite-set, ring, ring-examples, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, symmetric-group, cycle-permutation, parity-of-a-permutation, sign-of-a-permutation, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, invertible-matrix-over-a-domain, minors-of-a-matrix, minor-ideals-over-a-domain, determinant-product-and-transpose-over-a-commutative-ring]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "II장 5절 A little exterior algebra, Definition 5.3, Fact 5.4 와 식 (5), (6), p.42; Fact 5.5, Fact 5.6 과 증명, 식 (7), (8) p.43; II장 연습문제 Exercise 25 (Binet-Cauchy formula) p.70"
    checked: original
    note: "출처도 0 차 이하의 소행렬식 아이디얼을 환 전체로, 크기를 넘는 차수의 것을 영 아이디얼로 둔다. 식 (6)은 (7)이고, 출처는 라플라스 전개로 얻는다고 적는다. Fact 5.5 의 1 은 (5)의 (iii), 2 는 (4)에서 나오는 포함이며, 출처는 열의 일차결합과 행렬식의 다중선형성으로 증명한다. 이 항목은 코시–비네 공식을 거친다. Fact 5.6 의 식 (7)은 (4)의 첫째 포함이고, 출처는 외거듭제곱의 행렬이 곱을 보존한다는 데서 얻는다. 식 (8)은 (8)이고 출처는 증명 없이 적는다. Exercise 25 는 코시–비네 공식을 증명하라는 문제이고, 거기 적힌 첫 두 방침은 다항식 행렬의 행렬식과 외거듭제곱을 쓴다. 이 항목의 (2)는 행의 결합을 전개해 증명한다."
  - ref: stacks-project-algebra
    loc: "Commutative Algebra 장 Basic notions 절, item-cauchy-binet(태그 0F0K), algebra.tex:281–288"
    checked: original
    note: "출처는 (2)의 등식을 기본 사실의 목록에 증명 없이 적는다. 출처의 m × n 행렬과 n × m 행렬이 이 항목의 k × n 행렬과 n × k 행렬이다."
  - ref: stacks-project-more-algebra
    loc: "Fitting ideals 절, Lemma 07Z7, more-algebra.tex:1325–1353"
    checked: original
    note: "소행렬식 아이디얼의 성질을 모은 보조정리이다. (3)은 (4)에서 나오는 포함이고, (4)는 블록 대각행렬에 대한 (8)이다. 출처는 증명을 생략하고 행이나 열을 따른 전개를 쓰라는 힌트만 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $m$, $n$, $r$이 자연수라 하자. 행렬과 $M_{m \times n}(R)$는 [[matrix-over-a-ring|환 위의 행렬]], 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 자연수 $k$에 대한 $A[\sigma, \tau]$, $k$차 소행렬식, 소행렬식 아이디얼 $\mathfrak{d}_k(A)$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이고, $0$ 이하인 정수 $k$에 대한 $\mathfrak{d}_k(A) = R$와 열의 결합은 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 것이다. 이 둘은 모든 $R$에서 정해져 있다. $S_k$, $\operatorname{sgn}$과 그것을 $R$의 원소로 읽는 약속은 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 것이다. 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]], 아이디얼의 열의 합은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4), 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**번호의 집합으로 고르기.** 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$는 [[number-of-subsets-of-given-size|원소의 개수를 정한 부분집합의 개수]]의 것이다. $k$가 자연수이고 $I \in \mathscr{P}_k(\{1, \dots, m\})$이면, $I$의 [[increasing-listing-of-finite-set|크기순 나열]]을 $\{1, \dots, k\}$에서 $\{1, \dots, m\}$으로의 순증가 함수로 본 것을 $u_I$로 쓴다. $A \in M_{m \times n}(R)$이고 $J \in \mathscr{P}_k(\{1, \dots, n\})$이면
$$
A[I, J] = A[u_I, u_J]
$$
로 쓴다. $A$에서 번호가 $I$에 속하는 행과 $J$에 속하는 열만 남긴 $k$차 부분행렬이다. $k = 0$일 때는 행렬 $A[\emptyset, \emptyset]$를 두지 않고, 기호 $\det A[\emptyset, \emptyset]$만 $1$로 정한다. $I \subseteq \{1, \dots, n\}$이면 $I^c = \{1, \dots, n\} - I$이고, $I$의 원소의 합을 $\operatorname{sum} I$로 쓴다($\operatorname{sum} \emptyset = 0$).

다음이 성립한다. $A \in M_{m \times n}(R)$이고, $\sum_{J}$는 $J \in \mathscr{P}_k(\{1, \dots, n\})$ 전체에 걸친 합이다.

1. (번호의 재배열) $k$가 자연수이고 $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$이 함수라 하자. $\sigma$와 $\tau$가 단사이고 치역이 $I$, $J$이면 $\sigma = u_I \circ \sigma'$, $\tau = u_J \circ \tau'$인 $\sigma', \tau' \in S_k$가 하나씩 있고
   $$
   \begin{aligned}
   &\det A[\sigma, \tau] \\
   &\ = \operatorname{sgn} \sigma' \cdot \operatorname{sgn} \tau' \cdot \det A[I, J]
   \end{aligned}
   $$
   이다. $\sigma$나 $\tau$가 단사가 아니면 $\det A[\sigma, \tau] = 0$이다. 따라서 언제나 $\det A[\sigma, \tau] \in \mathfrak{d}_k(A)$이다.
2. (코시–비네 공식) $k$가 자연수이고 $C \in M_{k \times n}(R)$, $D \in M_{n \times k}(R)$이면
   $$
   \begin{aligned}
   &\det(CD) \\
   &\ = \sum_{J} \det C[\{1, \dots, k\}, J] \\
   &\qquad \cdot \det D[J, \{1, \dots, k\}]
   \end{aligned}
   $$
   이다. 특히 $k > n$이면 $\det(CD) = 0$이다.
3. (곱의 소행렬식) $B \in M_{n \times r}(R)$, $k \ge 0$이고 $I \in \mathscr{P}_k(\{1, \dots, m\})$, $L \in \mathscr{P}_k(\{1, \dots, r\})$이면
   $$
   \begin{aligned}
   &\det (AB)[I, L] \\
   &\ = \sum_{J} \det A[I, J] \det B[J, L]
   \end{aligned}
   $$
   이다.
4. (곱의 소행렬식 아이디얼) $B \in M_{n \times r}(R)$이면 모든 정수 $k$에서
   $$
   \begin{aligned}
   \mathfrak{d}_k(AB) &\subseteq \mathfrak{d}_k(A)\,\mathfrak{d}_k(B) \\
   &\subseteq \mathfrak{d}_k(A) \cap \mathfrak{d}_k(B)
   \end{aligned}
   $$
   이다.
5. (바뀌지 않는 경우) 모든 정수 $k$에서 다음이 성립한다.
   - (i) $\mathfrak{d}_k(A^T) = \mathfrak{d}_k(A)$이다.
   - (ii) $P \in GL_m(R)$, $Q \in GL_n(R)$([[invertible-matrix-over-a-domain|가역행렬]])이면 $\mathfrak{d}_k(PAQ) = \mathfrak{d}_k(A)$이다.
   - (iii) $B \in M_{m \times r}(R)$의 모든 열이 $A$의 열의 결합이면 $\mathfrak{d}_k(B) \subseteq \mathfrak{d}_k(A)$이다. $A$의 모든 열도 $B$의 열의 결합이면 두 아이디얼은 같다.
6. (라플라스 전개) $m = n$이고 $0 \le k \le n$이며 $I \in \mathscr{P}_k(\{1, \dots, n\})$이면
   $$
   \begin{aligned}
   &\det A \\
   &\ = \sum_{J} (-1)^{\operatorname{sum} I + \operatorname{sum} J} \det A[I, J] \\
   &\qquad \cdot \det A[I^c, J^c]
   \end{aligned}
   $$
   이다. $J \in \mathscr{P}_k(\{1, \dots, n\})$를 고정하고 오른쪽을 $I$에 걸쳐 더한 것도 $\det A$이다.
7. (차수를 나누기) $k$, $l$이 $0$ 이상인 정수이면 $\mathfrak{d}_{k+l}(A) \subseteq \mathfrak{d}_k(A)\,\mathfrak{d}_l(A)$이다.
8. (블록 대각행렬) $m'$, $n'$이 자연수이고 $B \in M_{m' \times n'}(R)$라 하자. $(p, q)$ 성분이 $p \le m$, $q \le n$이면 $a_{p,q}$, $p > m$, $q > n$이면 $b_{p-m,q-n}$이고 나머지는 $0$인 $M_{(m+m') \times (n+n')}(R)$의 원소를 $A \oplus B$로 쓴다. $k$가 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   \mathfrak{d}_k(A \oplus B) ={} &\mathfrak{d}_0(A)\,\mathfrak{d}_k(B) \\
   &+ \mathfrak{d}_1(A)\,\mathfrak{d}_{k-1}(B) \\
   &+ \cdots + \mathfrak{d}_k(A)\,\mathfrak{d}_0(B)
   \end{aligned}
   $$
   이다. 오른쪽은 $i$번째 항이 $\mathfrak{d}_{i-1}(A)\,\mathfrak{d}_{k-i+1}(B)$인 길이 $k + 1$인 아이디얼의 열의 합이다.
:::

:::english
Let $R$ be a commutative ring with identity and $m$, $n$, $r$ natural numbers. Matrices and $M_{m \times n}(R)$, products and transposes, and the determinant are as in the corresponding entries. For natural numbers $k$, the matrices $A[\sigma, \tau]$, minors of order $k$ and the ideals of minors $\mathfrak{d}_k(A)$ are those of the entry on minors; for integers $k \le 0$ the convention $\mathfrak{d}_k(A) = R$, and combinations of columns, are those of the entry on ideals of minors over an integral domain. Both are defined there for every $R$. The groups $S_k$, the sign $\operatorname{sgn}$ and the convention for reading it as an element of $R$ are those of the entry on products and transposes of determinants. The product $IJ$ of two ideals, the sum of a sequence of ideals, and the sum over a finite set are as in the corresponding entries.

**Choosing by sets of indices.** The set $\mathscr{P}_k(X)$ of all subsets with $k$ elements is that of the entry on the number of subsets of given size. If $k$ is a natural number and $I \in \mathscr{P}_k(\{1, \dots, m\})$, the listing of $I$ in increasing order, regarded as a strictly increasing function from $\{1, \dots, k\}$ to $\{1, \dots, m\}$, is written $u_I$. If $A \in M_{m \times n}(R)$ and $J \in \mathscr{P}_k(\{1, \dots, n\})$, we write
$$
A[I, J] = A[u_I, u_J].
$$
It is the submatrix of order $k$ obtained from $A$ by keeping only the rows with index in $I$ and the columns with index in $J$. For $k = 0$ there is no matrix $A[\emptyset, \emptyset]$; only the symbol $\det A[\emptyset, \emptyset]$ is defined, to be $1$. If $I \subseteq \{1, \dots, n\}$, then $I^c = \{1, \dots, n\} - I$, and the sum of the elements of $I$ is written $\operatorname{sum} I$ (with $\operatorname{sum} \emptyset = 0$).

The following hold. Here $A \in M_{m \times n}(R)$, and $\sum_{J}$ is the sum over all $J \in \mathscr{P}_k(\{1, \dots, n\})$.

1. (Rearranging indices) Let $k$ be a natural number and $\sigma : \{1, \dots, k\} \to \{1, \dots, m\}$, $\tau : \{1, \dots, k\} \to \{1, \dots, n\}$ functions. If $\sigma$ and $\tau$ are injective with ranges $I$, $J$, there are unique $\sigma', \tau' \in S_k$ with $\sigma = u_I \circ \sigma'$, $\tau = u_J \circ \tau'$, and
   $$
   \begin{aligned}
   &\det A[\sigma, \tau] \\
   &\ = \operatorname{sgn} \sigma' \cdot \operatorname{sgn} \tau' \cdot \det A[I, J].
   \end{aligned}
   $$
   If $\sigma$ or $\tau$ is not injective, then $\det A[\sigma, \tau] = 0$. Hence always $\det A[\sigma, \tau] \in \mathfrak{d}_k(A)$.
2. (Cauchy–Binet formula) If $k$ is a natural number and $C \in M_{k \times n}(R)$, $D \in M_{n \times k}(R)$, then
   $$
   \begin{aligned}
   &\det(CD) \\
   &\ = \sum_{J} \det C[\{1, \dots, k\}, J] \\
   &\qquad \cdot \det D[J, \{1, \dots, k\}].
   \end{aligned}
   $$
   In particular $\det(CD) = 0$ if $k > n$.
3. (Minors of a product) If $B \in M_{n \times r}(R)$, $k \ge 0$, $I \in \mathscr{P}_k(\{1, \dots, m\})$ and $L \in \mathscr{P}_k(\{1, \dots, r\})$, then
   $$
   \begin{aligned}
   &\det (AB)[I, L] \\
   &\ = \sum_{J} \det A[I, J] \det B[J, L].
   \end{aligned}
   $$
4. (Ideals of minors of a product) If $B \in M_{n \times r}(R)$, then for every integer $k$
   $$
   \begin{aligned}
   \mathfrak{d}_k(AB) &\subseteq \mathfrak{d}_k(A)\,\mathfrak{d}_k(B) \\
   &\subseteq \mathfrak{d}_k(A) \cap \mathfrak{d}_k(B).
   \end{aligned}
   $$
5. (Cases without change) For every integer $k$ the following hold.
   - (i) $\mathfrak{d}_k(A^T) = \mathfrak{d}_k(A)$.
   - (ii) If $P \in GL_m(R)$ and $Q \in GL_n(R)$ (invertible matrices), then $\mathfrak{d}_k(PAQ) = \mathfrak{d}_k(A)$.
   - (iii) If every column of $B \in M_{m \times r}(R)$ is a combination of the columns of $A$, then $\mathfrak{d}_k(B) \subseteq \mathfrak{d}_k(A)$. If moreover every column of $A$ is a combination of the columns of $B$, the two ideals are equal.
6. (Laplace expansion) If $m = n$, $0 \le k \le n$ and $I \in \mathscr{P}_k(\{1, \dots, n\})$, then
   $$
   \begin{aligned}
   &\det A \\
   &\ = \sum_{J} (-1)^{\operatorname{sum} I + \operatorname{sum} J} \det A[I, J] \\
   &\qquad \cdot \det A[I^c, J^c].
   \end{aligned}
   $$
   If instead $J \in \mathscr{P}_k(\{1, \dots, n\})$ is fixed and the right-hand side is summed over $I$, the result is also $\det A$.
7. (Splitting the order) If $k$, $l$ are integers with $k, l \ge 0$, then $\mathfrak{d}_{k+l}(A) \subseteq \mathfrak{d}_k(A)\,\mathfrak{d}_l(A)$.
8. (Block diagonal matrices) Let $m'$, $n'$ be natural numbers and $B \in M_{m' \times n'}(R)$. Write $A \oplus B$ for the element of $M_{(m+m') \times (n+n')}(R)$ whose $(p, q)$ entry is $a_{p,q}$ if $p \le m$, $q \le n$, is $b_{p-m,q-n}$ if $p > m$, $q > n$, and is $0$ otherwise. If $k$ is an integer with $k \ge 0$, then
   $$
   \begin{aligned}
   \mathfrak{d}_k(A \oplus B) ={} &\mathfrak{d}_0(A)\,\mathfrak{d}_k(B) \\
   &+ \mathfrak{d}_1(A)\,\mathfrak{d}_{k-1}(B) \\
   &+ \cdots + \mathfrak{d}_k(A)\,\mathfrak{d}_0(B).
   \end{aligned}
   $$
   The right-hand side is the sum of the sequence of ideals of length $k + 1$ whose $i$th term is $\mathfrak{d}_{i-1}(A)\,\mathfrak{d}_{k-i+1}(B)$.
:::

## 직관

$C$가 가로로 긴 $k \times n$ 행렬이고 $D$가 세로로 긴 $n \times k$ 행렬이면, $C$와 $D$에는 행렬식이 없지만 $CD$에는 있습니다. $CD$의 각 행은 $D$의 $n$개의 행의 결합입니다. 이것을 한 행씩 펴면 "$D$의 어느 행을 차례로 골랐는가"마다 항이 생기고, 같은 행을 두 번 고른 항은 $0$입니다. 서로 다른 $k$개를 고른 항을, 고른 행의 집합 $J$가 같은 것끼리 모읍니다. 한 묶음 안에서는 고른 차례만 다르므로 $D$ 쪽에서는 $\det D[J, \{1, \dots, k\}]$가 부호를 달고 되풀이되고, 그 계수를 모으면 라이프니츠 공식이 $C$의 소행렬식을 만들어 줍니다.

$k = n$이면 $J$는 하나뿐이고 곱 공식 $\det(CD) = \det C \det D$가 됩니다. $k > n$이면 $n$개의 행에서 서로 다른 $k$개를 고를 수 없으므로 합할 것이 없습니다.

라플라스 전개는 한 열이나 한 행을 따라 전개하던 것을 여러 행으로 넓힌 것입니다. $I$에 속하는 행이 어느 열들을 쓰는지를 $J$로 적으면, 나머지 행은 나머지 열을 씁니다. $k = 1$이면 한 행을 따르는 전개이고, 부호 $(-1)^{\operatorname{sum} I + \operatorname{sum} J}$는 $(-1)^{p+q}$입니다.

소행렬식 아이디얼에 관한 결과는 모두 이 두 공식을 읽은 것입니다. 곱의 $k$차 소행렬식은 $A$의 것과 $B$의 것을 곱해 더한 것이므로 두 아이디얼의 곱에 듭니다. 가역행렬을 곱한 것은 그 역을 곱해 되돌릴 수 있으니, 포함이 양쪽으로 성립해 같은 아이디얼이 됩니다. 정역에서는 이 불변성을 분수체를 거쳐 얻을 수 있었지만, 여기서는 $R$에 영인자가 있어도 됩니다.

## 증명

:::idea
(1)은 행과 열의 재배열이 부호만 바꾼다는 것이다. (2)는 행의 결합을 전개한 식에서 단사가 아닌 함수를 버리고, 남은 함수를 치역 $J$와 치환으로 나눈다. (6)은 라이프니츠 공식의 치환 $\sigma$를 $J = \sigma(I)$가 같은 것끼리 모은다. (4), (5), (7), (8)은 이 공식들에서 나온다.
:::

:::hint
$\{1, \dots, k\}$에서 $\{1, \dots, n\}$으로의 단사는 그 치역 $J$와, $J$의 원소를 어떤 차례로 나열하는지를 정하는 치환 하나로 정해진다.
:::

:::hint
(6)의 부호는 행의 순서를 "$I$를 크기순으로, 이어서 $I^c$를 크기순으로" 바꾸는 치환의 부호에서 나온다. $I$에 없는 $p$와 $I$에 있는 $p + 1$을 맞바꾸면 $\operatorname{sum} I$가 $1$ 줄어든다.
:::

:::hint
(8)에서 $A$ 쪽의 행의 개수와 열의 개수가 다르게 고른 소행렬식은 $0$이다. 많은 쪽의 행들을 따라 라플라스 전개를 해 본다.
:::

:::proof
[[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]를 "행렬식 항목", [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]을 "소행렬식 항목", [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 "합 항목"이라 부른다.

**(가) 소행렬식과 번호의 집합.** 크기순 나열의 (1)에 의해, 자연수 $k$에 대하여 $I$에 $u_I$를 대응시키는 것은 $\mathscr{P}_k(\{1, \dots, m\})$에서 순증가 함수 $\{1, \dots, k\} \to \{1, \dots, m\}$ 전체의 집합으로의 전단사이다. 따라서 $A$의 $k$차 소행렬식은 정확히 $\det A[I, J]$들이다. 이것과 소행렬식 항목의 (2)에서 다음을 얻는다. $k \ge 0$이고 $L$이 $R$의 아이디얼일 때, $\mathfrak{d}_k(A) \subseteq L$인 것은 정확히 모든 $I \in \mathscr{P}_k(\{1, \dots, m\})$, $J \in \mathscr{P}_k(\{1, \dots, n\})$에서 $\det A[I, J] \in L$일 때이다. $k > m$이거나 $k > n$이면 그런 $I$, $J$의 쌍이 없고 $\mathfrak{d}_k(A) = \{0\}$이며, $k = 0$이면 $\det A[\emptyset, \emptyset] = 1$이고 $\mathfrak{d}_0(A) = R$이므로 이때도 맞다. $L = \mathfrak{d}_k(A)$로 두면 $\det A[I, J] \in \mathfrak{d}_k(A)$이다.

**(1)의 증명.** $\sigma$가 단사이면 $u_I : \{1, \dots, k\} \to I$는 전단사이므로 $\sigma' = u_I^{-1} \circ \sigma$가 $\sigma = u_I \circ \sigma'$인 하나뿐인 함수이고, 두 전단사의 합성이므로 $\sigma' \in S_k$이다. $\tau$도 같다. $M = A[I, J]$로 두면 $A[\sigma, \tau]$의 $(i, l)$ 성분은 $a_{u_I(\sigma'(i)), u_J(\tau'(l))}$, 곧 $M$의 $(\sigma'(i), \tau'(l))$ 성분이므로 $A[\sigma, \tau] = M[\sigma', \tau']$이다. 행렬식 항목의 (5)의 (iii)을 쓴다. $\sigma$가 단사가 아니면 $A[\sigma, \tau]$에 같은 두 행이, $\tau$가 단사가 아니면 같은 두 열이 있으므로 행렬식은 $0$이다. 마지막 문장은 (가)이다.

**(2)의 증명.** $K = \{1, \dots, k\}$라 하고, $K$에서 $\{1, \dots, n\}$으로의 함수 전체의 집합을 $\mathcal{F}$, 그 가운데 단사인 것 전체의 집합을 $\mathcal{E}$라 하자. $\det$에 행렬식 항목의 (2)를 쓰고, (1)에 의해 $f \notin \mathcal{E}$이면 $\det D[f, i_k] = 0$임을 쓰면
$$
\begin{aligned}
\det(CD) = \sum_{f \in \mathcal{E}} &c_{1,f(1)} \cdots c_{k,f(k)} \\
&\cdot \det D[f, i_k]
\end{aligned}
$$
이다(합 항목의 (7)의 (iii)). $k > n$이면 [[pigeonhole-principle|비둘기집 원리]]에 의해 $\mathcal{E} = \emptyset$이고 $\mathscr{P}_k(\{1, \dots, n\}) = \emptyset$이므로 양변이 $0$이다. $k \le n$이라 하자. $f \in \mathcal{E}$에 그 치역을 대응시키는 함수 $\mathcal{E} \to \mathscr{P}_k(\{1, \dots, n\})$로 합을 나눈다(합 항목의 (8)). (1)의 증명에서 본 것처럼 치역이 $J$인 $f$는 $\sigma \in S_k$에 대한 $u_J \circ \sigma$들이고, $\sigma$마다 하나씩 정해진다. 이때 (1)에 의해 $\det D[u_J \circ \sigma, i_k] = \operatorname{sgn} \sigma \cdot \det D[J, K]$이므로 치역이 $J$인 $f$에 대한 합은
$$
\begin{aligned}
&\Bigl(\sum_{\sigma \in S_k} \operatorname{sgn} \sigma \cdot c_{1,u_J(\sigma(1))} \cdots c_{k,u_J(\sigma(k))}\Bigr) \\
&\quad \cdot \det D[J, K]
\end{aligned}
$$
이다. $K$의 크기순 나열은 항등함수이므로 $C[K, J]$의 $(i, l)$ 성분은 $c_{i,u_J(l)}$이고, 라이프니츠 공식(행렬식 항목의 (3))에 의해 괄호 안은 $\det C[K, J]$이다.

**(3)의 증명.** $k = 0$이면 양변이 $1$이다. $k \ge 1$이면 $(i, l)$ 성분이 $a_{u_I(i), l}$인 $C \in M_{k \times n}(R)$와 $(l, j)$ 성분이 $b_{l, u_L(j)}$인 $D \in M_{n \times k}(R)$에 대하여 $CD = (AB)[I, L]$이고, $C[\{1, \dots, k\}, J] = A[I, J]$, $D[J, \{1, \dots, k\}] = B[J, L]$이다. (2)를 쓴다.

**(4)의 증명.** $k < 0$이면 세 집합이 모두 $R$이다([[product-of-ideals|아이디얼의 곱]]의 (4)의 (iv)). $k \ge 0$이면 (3)과 (가)에 의해 $\det (AB)[I, L]$은 $\mathfrak{d}_k(A)$의 원소와 $\mathfrak{d}_k(B)$의 원소의 곱의 합이므로 $\mathfrak{d}_k(A)\,\mathfrak{d}_k(B)$에 속한다. (가)를 $AB$에 쓰면 첫 포함이다. 둘째 포함은 아이디얼의 곱의 (1)이다.

**(5)의 증명.** $k \le 0$이면 모두 $R$이므로 $k \ge 1$이라 하자. (i) 소행렬식 항목의 (7)과 행렬식 항목의 (4)에 의해 $\det A^T[J, I] = \det (A[I, J])^T = \det A[I, J]$이므로 $\mathfrak{d}_k(A^T) \subseteq \mathfrak{d}_k(A)$이다. $A^T$에 이것을 쓰면 $(A^T)^T = A$이므로 반대 포함도 성립한다. (ii) (4)에 의해 $\mathfrak{d}_k(PAQ) \subseteq \mathfrak{d}_k(PA) \subseteq \mathfrak{d}_k(A)$이다. $A = P^{-1}(PAQ)Q^{-1}$이므로 같은 포함에 의해 $\mathfrak{d}_k(A) \subseteq \mathfrak{d}_k(PAQ)$이다. (iii) $B$의 $l$번째 열이 $\sum_{j=1}^{n} x_{j,l} \mathbf{a}_j$이면, $(j, l)$ 성분이 $x_{j,l}$인 $X \in M_{n \times r}(R)$에 대하여 $B = AX$이므로(환 위의 행렬의 곱과 전치의 (1)) (4)에서 나온다. 둘째 문장은 두 번 쓴 것이다.

**(6)의 증명.** $k = 0$이면 $I = J = \emptyset$이고 $\det A[I^c, J^c] = \det A$이므로 등식은 $\det A = \det A$이다. $k = n$이면 $I = J = \{1, \dots, n\}$이고 부호는 $(-1)^{2 \operatorname{sum} I} = 1$이므로 역시 그렇다. $1 \le k \le n - 1$이라 하고 $l = n - k$라 하자.

*(ㄱ) 치환 $\rho_I$.* $I \in \mathscr{P}_k(\{1, \dots, n\})$마다 $i \le k$에서 $\rho_I(i) = u_I(i)$, $1 \le i \le l$에서 $\rho_I(k + i) = u_{I^c}(i)$인 함수 $\rho_I$는 $S_n$의 원소이다. $c = 1 + \cdots + k$라 할 때 $\operatorname{sgn} \rho_I = (-1)^{\operatorname{sum} I - c}$임을 보인다. 소행렬식 항목의 (1)에 의해 모든 $i$에서 $u_I(i) \ge i$이므로 $\operatorname{sum} I \ge c$이다. $\operatorname{sum} I - c$에 대한 귀납을 쓴다. $\operatorname{sum} I = c$이면 모든 $i$에서 $u_I(i) = i$이므로 $I = \{1, \dots, k\}$이고 $\rho_I$는 항등치환이다. $\operatorname{sum} I > c$라 하자. $p \notin I$이고 $p + 1 \in I$인 $p \in \{1, \dots, n - 1\}$이 있다. 없다면 $I$의 원소보다 작은 자연수가 모두 $I$에 속하므로 원소가 $k$개인 $I$는 $\{1, \dots, k\}$이고 $\operatorname{sum} I = c$이기 때문이다. 호환 $\pi = (p\ \ p + 1)$과 $I' = \pi(I)$를 생각하자. $\pi$는 $p$와 $p + 1$의 순서만 뒤집고 다른 두 수의 순서는 그대로 두는데, $I$에도 $I^c$에도 $p$와 $p + 1$이 함께 있지 않다. 따라서 $\pi \circ u_I$와 $\pi \circ u_{I^c}$는 순증가이고 $u_{I'} = \pi \circ u_I$, $u_{(I')^c} = \pi \circ u_{I^c}$이며 $\rho_{I'} = \pi \rho_I$이다. $\operatorname{sum} I' = \operatorname{sum} I - 1$이므로 귀납 가정에 의해 $\operatorname{sgn} \rho_I = -\operatorname{sgn} \rho_{I'} = (-1)^{\operatorname{sum} I - c}$이다.

*(ㄴ) 두 치환 이어 붙이기.* $\alpha \in S_k$, $\beta \in S_l$이면 $i \le k$를 $\alpha(i)$로, $1 \le i \le l$에서 $k + i$를 $k + \beta(i)$로 보내는 $S_n$의 원소를 $\alpha \sqcup \beta$라 하자. $\operatorname{sgn}(\alpha \sqcup \beta) = \operatorname{sgn} \alpha \cdot \operatorname{sgn} \beta$이다. $\alpha \sqcup \beta = (\alpha \sqcup i_l)(i_k \sqcup \beta)$이고, $\alpha$가 호환 $s$개의 곱이면 $\alpha \sqcup i_l$도 호환 $s$개의 곱이며 $\beta$도 같기 때문이다([[parity-of-a-permutation|치환의 홀짝]]의 (2), [[sign-of-a-permutation|치환의 부호]]의 (1), (4)).

*(ㄷ) 치환을 나누기.* $I$를 고정한다. $J \in \mathscr{P}_k(\{1, \dots, n\})$마다 $(\alpha, \beta) \in S_k \times S_l$에 $\sigma = \rho_J(\alpha \sqcup \beta)\rho_I^{-1}$을 대응시킨다. 이 $\sigma$는
$$
\begin{aligned}
\sigma(u_I(i)) &= u_J(\alpha(i)) \quad (i \le k), \\
\sigma(u_{I^c}(i)) &= u_{J^c}(\beta(i)) \quad (i \le l)
\end{aligned}
$$
를 만족하는 하나뿐인 치환이고 $\sigma(I) = J$이다. 거꾸로 $\sigma \in S_n$이 $\sigma(I) = J$이면 $\sigma(I^c) = J^c$이고, $\alpha = u_J^{-1} \circ \sigma \circ u_I$, $\beta = u_{J^c}^{-1} \circ \sigma \circ u_{I^c}$가 위의 식을 만족하는 하나뿐인 쌍이다($u_J$, $u_{J^c}$의 공역을 치역으로 본다). 따라서 이 대응은 $S_k \times S_l$에서 $\{\sigma \in S_n : \sigma(I) = J\}$로의 전단사이고, (ㄱ), (ㄴ)에 의해
$$
\begin{aligned}
\operatorname{sgn} \sigma &= (-1)^{\operatorname{sum} I + \operatorname{sum} J - 2c} \operatorname{sgn} \alpha \operatorname{sgn} \beta \\
&= (-1)^{\operatorname{sum} I + \operatorname{sum} J} \operatorname{sgn} \alpha \operatorname{sgn} \beta
\end{aligned}
$$
이다. 또 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&\prod_{j \in \{1, \dots, n\}} a_{j,\sigma(j)} \\
&\ = \prod_{i \in \{1, \dots, k\}} a_{u_I(i), u_J(\alpha(i))} \\
&\qquad \cdot \prod_{i \in \{1, \dots, l\}} a_{u_{I^c}(i), u_{J^c}(\beta(i))}
\end{aligned}
$$
이다. 두 곱은 $A[I, J]$와 $A[I^c, J^c]$의 라이프니츠 공식에서 $\alpha$와 $\beta$의 항에 나오는 곱이다. 라이프니츠 공식의 합을 $\sigma(I)$에 따라 나누고(합 항목의 (8)), 합 항목의 (3), (10)과 라이프니츠 공식을 쓰면 $\sigma(I) = J$인 $\sigma$에 대한 합은 $(-1)^{\operatorname{sum} I + \operatorname{sum} J} \det A[I, J] \det A[I^c, J^c]$이다. $J$에 걸쳐 더하면 첫 등식이다.

$J$를 고정한 식은 첫 등식을 $A^T$와 행 번호의 집합 $J$에 쓰고 (5)의 (i)의 증명처럼 $\det A^T[J, I] = \det A[I, J]$를 쓴 것이다.

**(7)의 증명.** $k = 0$이면 $\mathfrak{d}_0(A)\,\mathfrak{d}_l(A) = R\,\mathfrak{d}_l(A) = \mathfrak{d}_l(A)$이고 $l = 0$일 때도 같다. $k, l \ge 1$이라 하고, $I \in \mathscr{P}_{k+l}(\{1, \dots, m\})$, $J \in \mathscr{P}_{k+l}(\{1, \dots, n\})$이라 하자. $M = A[I, J]$에 행 번호의 집합 $\{1, \dots, k\}$로 (6)을 쓰면 $\det M$은 $M$의 $k$차 소행렬식과 $l$차 소행렬식의 곱에 부호를 붙여 더한 것이다. 순증가 함수의 합성은 순증가이므로 $M$의 소행렬식은 $A$의 같은 차수의 소행렬식이다. 따라서 $\det M \in \mathfrak{d}_k(A)\,\mathfrak{d}_l(A)$이고, (가)에 의해 (7)이 성립한다.

**(8)의 증명.** $C = A \oplus B$라 하고 오른쪽을 $S$라 하자. $k = 0$이면 $S = RR = R = \mathfrak{d}_0(C)$이므로 $k \ge 1$이라 하자.

*$S \subseteq \mathfrak{d}_k(C)$.* $0 \le i \le k$이고 $I$, $J$는 원소가 $i$개, $G$, $H$는 원소가 $k - i$개인 각각 $\{1, \dots, m\}$, $\{1, \dots, n\}$, $\{1, \dots, m'\}$, $\{1, \dots, n'\}$의 부분집합이라 하자. $I_1 = I \cup \{m + g : g \in G\}$, $J_1 = J \cup \{n + h : h \in H\}$로 두면 크기순 나열은 $I$, $J$의 원소를 먼저 적으므로, $1 \le i \le k - 1$일 때 $C[I_1, J_1]$은 대각선에 $A[I, J]$와 $B[G, H]$가 놓이고 나머지가 $0$인 행렬이다. 행렬식 항목의 (8)에 의해
$$
\begin{aligned}
&\det A[I, J] \det B[G, H] \\
&\quad = \det C[I_1, J_1] \in \mathfrak{d}_k(C)
\end{aligned}
$$
이다. $i = 0$이면 $C[I_1, J_1] = B[G, H]$, $i = k$이면 $C[I_1, J_1] = A[I, J]$이므로 이때도 같다. $G$, $H$를 고정하면 $\{x \in R : x \det B[G, H] \in \mathfrak{d}_k(C)\}$는 $R$의 아이디얼이고 모든 $\det A[I, J]$를 원소로 가지므로 (가)에 의해 $\mathfrak{d}_i(A)$를 포함한다. 이제 $x \in \mathfrak{d}_i(A)$를 고정하면 $\{y \in R : xy \in \mathfrak{d}_k(C)\}$는 아이디얼이고 모든 $\det B[G, H]$를 원소로 가지므로 $\mathfrak{d}_{k-i}(B)$를 포함한다. 아이디얼의 곱의 (1)에 의해 $\mathfrak{d}_i(A)\,\mathfrak{d}_{k-i}(B) \subseteq \mathfrak{d}_k(C)$이고, 유한 개의 원소로 생성한 아이디얼의 (4)의 (i)에 의해 $S \subseteq \mathfrak{d}_k(C)$이다.

*$\mathfrak{d}_k(C) \subseteq S$.* $I_1 \in \mathscr{P}_k(\{1, \dots, m + m'\})$, $J_1 \in \mathscr{P}_k(\{1, \dots, n + n'\})$이라 하고 $M = C[I_1, J_1]$이라 하자. $I_1$의 원소 가운데 $m$ 이하인 것이 $i$개, $J_1$의 원소 가운데 $n$ 이하인 것이 $j$개라 하자. $C$의 정의에 의해, $M$의 $(p, q)$ 성분은 $p \le i$이고 $q > j$이거나 $p > i$이고 $q \le j$이면 $0$이다.

$i = j$이면 앞에서 본 것처럼 $\det M$은 $A$의 $i$차 소행렬식과 $B$의 $k - i$차 소행렬식의 곱이므로($0$차이면 $1$) $\mathfrak{d}_i(A)\,\mathfrak{d}_{k-i}(B) \subseteq S$에 속한다. $i > j$이면 $M$에 행 번호의 집합 $\{1, \dots, i\}$로 (6)을 쓴다. 원소가 $i$개인 $J_2 \subseteq \{1, \dots, k\}$는 $j$보다 큰 원소를 가지고, $M[\{1, \dots, i\}, J_2]$에서 그 원소에 해당하는 열은 모두 $0$이므로 그 행렬식은 $0$이다. 따라서 $\det M = 0$이다. $i < j$이면 행 번호의 집합 $\{i + 1, \dots, k\}$를 쓴다. $k - i > k - j$이므로 원소가 $k - i$개인 $J_2 \subseteq \{1, \dots, k\}$는 $j$ 이하인 원소를 가지고, $M[\{i + 1, \dots, k\}, J_2]$에서 그 열은 모두 $0$이므로 역시 $\det M = 0$이다. 어느 경우에나 $\det M \in S$이고, (가)에 의해 $\mathfrak{d}_k(C) \subseteq S$이다.
:::

## 예시와 반례

:::example[2 × 3 행렬과 그 전치의 곱]
정수 행렬 $C = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \end{pmatrix}$과 $D = C^T$에 (2)를 써 봅시다. $C$의 2차 소행렬식은 열 번호의 집합 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$에서 차례로 $1$, $3$, $-2$이고, $D$의 것도 같습니다. 따라서
$$
\det(CC^T) = 1^2 + 3^2 + (-2)^2 = 14
$$
입니다. 직접 곱하면 $CC^T = \begin{pmatrix} 5 & 6 \\ 6 & 10 \end{pmatrix}$이고 행렬식은 $50 - 36 = 14$입니다.
:::

:::example[두 행을 따르는 라플라스 전개]
정수 행렬
$$
A = \begin{pmatrix} 1 & 2 & 0 & 0 \\ 3 & 4 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 5 & 0 & 2 & 3 \end{pmatrix}
$$
을 처음 두 행 $I = \{1, 2\}$를 따라 전개합시다. $\operatorname{sum} I = 3$입니다. 처음 두 행의 2차 소행렬식 가운데 $0$이 아닌 것은 $J = \{1, 2\}$의 $-2$, $J = \{1, 4\}$의 $1$, $J = \{2, 4\}$의 $2$입니다. 나머지 두 행에서 짝이 되는 소행렬식은 차례로
$$
\begin{aligned}
\det \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix} &= 1, \\
\det \begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix} &= 0, \\
\det \begin{pmatrix} 0 & 1 \\ 5 & 2 \end{pmatrix} &= -5
\end{aligned}
$$
입니다. 부호는 $J = \{1, 2\}$에서 $(-1)^{3+3} = 1$, $J = \{2, 4\}$에서 $(-1)^{3+6} = -1$이므로 $\det A = -2 + 10 = 8$입니다.
:::

:::example[대각성분이 둘인 행렬]
$a, b \in R$이고 $A = \begin{pmatrix} a \end{pmatrix}$, $B = \begin{pmatrix} b \end{pmatrix}$이면 $A \oplus B = \operatorname{diag}(a, b)$입니다. (8)은 $\mathfrak{d}_1(\operatorname{diag}(a, b)) = bR + aR$와 $\mathfrak{d}_2(\operatorname{diag}(a, b)) = (aR)(bR) = abR$를 줍니다. $k = 2$의 합에서 $\mathfrak{d}_2(B)$와 $\mathfrak{d}_2(A)$는 $\{0\}$이어서 가운데 항만 남습니다.
:::

:::counterexample[곱의 아이디얼이 아이디얼의 곱보다 작을 수 있다]
$A = \begin{pmatrix} 1 & 0 \end{pmatrix}$이고 $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이면 $\mathfrak{d}_1(A) = \mathfrak{d}_1(B) = R$이지만 $AB = \begin{pmatrix} 0 \end{pmatrix}$이므로 $\mathfrak{d}_1(AB) = \{0\}$입니다. (4)의 첫 포함은 등식이 아닐 수 있습니다.
:::

:::counterexample[차수를 나눈 포함도 등식이 아닐 수 있다]
$A = \operatorname{diag}(1, 0)$이면 $\mathfrak{d}_1(A) = R$이므로 $\mathfrak{d}_1(A)\,\mathfrak{d}_1(A) = R$이지만 $\mathfrak{d}_2(A) = (\det A)R = \{0\}$입니다.
:::

## 확인 질문

:::check[2 × 1 행렬과 1 × 2 행렬의 곱의 행렬식은 무엇인가요?]
**답.** $0$입니다. $k = 2$, $n = 1$이므로 (2)에서 $\mathscr{P}_2(\{1\}) = \emptyset$이고 합할 항이 없습니다. 직접 계산해도 $\begin{pmatrix} a \\ b \end{pmatrix} \begin{pmatrix} c & d \end{pmatrix} = \begin{pmatrix} ac & ad \\ bc & bd \end{pmatrix}$의 행렬식은 $acbd - bcad = 0$입니다.
:::

:::check[ℤ₆ 위의 행렬 ([2])와 ([3])에서 (4)는 무엇을 말하나요?]
**답.** $A = \begin{pmatrix} [2] \end{pmatrix}$, $B = \begin{pmatrix} [3] \end{pmatrix}$이면 $AB = \begin{pmatrix} [0] \end{pmatrix}$이고 $\mathfrak{d}_1(A)\,\mathfrak{d}_1(B) = [2]\mathbb{Z}_6 \cdot [3]\mathbb{Z}_6 = \{[0]\}$입니다. 첫 포함은 등식입니다. $[2]\mathbb{Z}_6 \cap [3]\mathbb{Z}_6 = \{[0]\}$이므로 둘째 포함도 등식입니다. $\mathbb{Z}_6$은 [[ring-examples|환의 예]]의 (3)의 환이고 정역이 아니지만 (4)를 그대로 쓸 수 있습니다.
:::

:::check[sum I + sum J 대신 I와 J의 크기순 번호를 하나씩 비교해 부호를 구할 수 있나요?]
**답.** 네. $k \ge 1$이면 $\operatorname{sum} I + \operatorname{sum} J$는 $u_I(i) + u_J(i)$를 $1 \le i \le k$에서 모두 더한 것이므로, $u_I(i)$와 $u_J(i)$의 홀짝이 다른 $i$의 개수가 짝수이면 부호는 $1$, 홀수이면 $-1$입니다. 위의 예에서 $I = \{1, 2\}$, $J = \{2, 4\}$이면 $1$과 $2$는 홀짝이 다르고 $2$와 $4$는 같으므로 부호는 $-1$입니다.
:::
