---
title: 피팅 아이디얼
title_en: Fitting Ideals
aliases: [가군의 피팅 아이디얼, 피팅 불변량, 제시행렬의 소행렬식 아이디얼, Fitting ideal, Fitting invariants, determinantal ideals of a module]
kind: definition
field: ring-theory
msc: ["13C99", "13D02", "15A15"]
level: undergrad
summary: "유한생성 가군의 생성원 사이의 관계를 열로 놓은 행렬들의 소행렬식으로 가군의 피팅 아이디얼을 정의한다. 소행렬식의 차수를 생성원의 개수에서 거꾸로 세면 이 아이디얼이 생성원을 고르는 방법에 상관없이 가군만으로 정해짐을 증명하고, 가군의 제시가 있으면 그 행렬 하나의 소행렬식으로 계산됨을 보인다."
requires: [mathematical-induction, injective-surjective-bijective, ring, ring-examples, integers-modulo-n, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, euclidean-domain, module, modules-vector-spaces-and-abelian-groups, generated-submodule, module-homomorphism, quotient-module, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, minors-of-a-matrix, minor-ideals-over-a-domain, equivalent-matrices, minor-ideals-are-invariant, cokernel-of-a-matrix, finitely-generated-module-is-finitely-presented, cauchy-binet-over-a-commutative-ring]
sources:
  - ref: stacks-project-more-algebra
    loc: "Fitting ideals 절, lemma-fitting-ideal 과 증명, more-algebra.tex:1355–1411; definition-fitting-ideal, 1413–1419; 그 뒤의 문단, 1421–1430"
    checked: original
    note: "출처는 유한생성 가군 M 의 전사 Rⁿ → M 의 핵을 생성하는 (무한할 수 있는) 관계의 행렬에서 (n − k)차 소행렬식이 생성하는 아이디얼로 Fit_k(M) 을 정하고, 증명의 첫 문단에서 그것이 핵의 원소 n − k 개를 열로 놓은 행렬들의 소행렬식이 생성하는 아이디얼과 같다고 적는다. 소행렬식은 고른 열에만 달려 있으므로 이 항목의 정의와 같은 아이디얼이다. 출처는 생성원의 선택에 상관없다는 것을, 0 으로 가는 생성원을 덧붙이는 경우와 샤누엘 보조정리로 증명한다. 이 항목은 샤누엘 보조정리 대신 생성원을 하나씩 덧붙여 두 생성원 열을 이어 붙인 열로 간다. 출처는 k = −1 일 때의 값도 0 으로 정한다. (4)의 포함은 정의 뒤의 문단이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "IV장 9절 Fitting ideals, Definition 9.1 과 Lemma 9.2 p.220, Fact 9.3 과 Remark p.221; Fitting ideals of a finitely generated module p.222–223; IV장 연습문제 Exercise 16 의 2 p.230, 풀이 p.237"
    checked: original
    note: "출처는 먼저 유한 표시 가군에서, 행이 생성원인 제시행렬 G 의 (q − n)차 소행렬식 아이디얼로 정의한다. (3)의 (i)이다. Lemma 9.2 는 제시를 고르는 방법에 상관없다는 것이고, 출처는 이미 있는 관계의 결합을 덧붙이는 경우와 생성원을 그것을 나타내는 관계와 함께 덧붙이는 경우를 보이면 된다고 적고 세부를 독자에게 맡긴다. 이 항목의 (2)의 증명이 그 둘째 경우를 계산한 것이다. Fact 9.3 의 첫 문장이 (4)이다. p.222–223 은 유한생성 가군에서 생성원의 관계를 모은 모든 행렬의 소행렬식으로 생성한 아이디얼로 정의를 넓히며, 이 항목의 정의가 이것이다. Remark 는 r번째 피팅 아이디얼이 환 전체가 아니면 가군이 원소 r개로 생성되지 않는다는 (4)의 대우이고, Exercise 16 의 2 는 아이디얼로 나눈 몫의 피팅 아이디얼이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 유한생성 $R$-[[module|가군]]이라 하자. 유한생성과 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $R^m$, $M_{m \times n}(R)$, 행과 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 모든 정수 $k$에 대한 소행렬식 아이디얼 $\mathfrak{d}_k(B)$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]과 [[minor-ideals-over-a-domain|정역 위의 소행렬식 아이디얼]]의 것이다. $k \le 0$이면 $\mathfrak{d}_k(B) = R$라는 약속은 모든 $R$에서 쓴다. 여핵과 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. 아래에서 $m$, $n$은 자연수이고 $j$는 $0$ 이상인 정수이다.

**관계.** $x = x_1, \dots, x_m$이 $M$을 생성하는 열이라 하자. $\sum_{i=1}^{m} c_i x_i = 0_M$인 $c \in R^m$을 $x$의 **관계**(relation)라 한다. $M$이 영가군이면 $M$을 생성하는 길이 $1$인 열 $0_M$이 있으므로, 유한생성 가군에는 길이가 자연수인 생성하는 열이 언제나 있다.

**생성하는 열로 정한 아이디얼.** 어떤 자연수 $n$과, 모든 열이 $x$의 관계인 어떤 $B \in M_{m \times n}(R)$에 대하여 $a \in \mathfrak{d}_{m-j}(B)$인 $a \in R$ 전체의 집합을 $\operatorname{Fitt}_j(x)$로 쓴다. 행은 생성원, 열은 관계이고, 열의 개수 $n$은 정해 두지 않는다. $j \ge m$이면 $\operatorname{Fitt}_j(x) = R$이다.

**피팅 아이디얼.** (2)에 의해 $\operatorname{Fitt}_j(x)$는 $M$을 생성하는 열 $x$를 어떻게 잡아도 같다. 이것을 $M$의 **$j$번째 피팅 아이디얼**(Fitting ideal)이라 하고 $\operatorname{Fitt}_j(M)$으로 쓴다. 유한군 $G$의 피팅 부분군 $\operatorname{Fit}(G)$와는 다른 것이다.

다음이 성립한다.

1. (아이디얼) $x = x_1, \dots, x_m$이 $M$을 생성하는 열이라 하자. $\operatorname{Fitt}_j(x)$는 $R$의 [[ideal|아이디얼]]이다. 또 $\operatorname{Fitt}_j(x)$의 원소의 열 $a_1, \dots, a_N$($N \ge 0$)마다, 모든 열이 $x$의 관계이고 $a_1, \dots, a_N$이 모두 $\mathfrak{d}_{m-j}(B)$에 속하는 행렬 $B$가 있다.
2. (생성원에 상관없음)
   - (i) $x = x_1, \dots, x_m$과 $y = y_1, \dots, y_n$이 둘 다 $M$을 생성하는 열이면 $\operatorname{Fitt}_j(x) = \operatorname{Fitt}_j(y)$이다.
   - (ii) $M'$이 $R$-가군이고 $M \cong M'$이면 $M'$은 유한생성이고 $\operatorname{Fitt}_j(M) = \operatorname{Fitt}_j(M')$이다.
3. (제시에서 읽기)
   - (i) $A \in M_{m \times n}(R)$가 $M$의 제시이면 $\operatorname{Fitt}_j(M) = \mathfrak{d}_{m-j}(A)$이다.
   - (ii) $A \in M_{m \times n}(R)$, $A' \in M_{m' \times n'}(R)$이고 $\operatorname{Coker} A \cong \operatorname{Coker} A'$이면 $\mathfrak{d}_{m-j}(A) = \mathfrak{d}_{m'-j}(A')$이다.
   - (iii) $R$가 [[euclidean-domain|유클리드 정역]]이면 유한생성 $R$-가군은 모두 제시를 가지므로, 피팅 아이디얼을 (i)로 구할 수 있다.
4. (커지는 열) $\operatorname{Fitt}_j(M) \subseteq \operatorname{Fitt}_{j+1}(M)$이다. $M$이 길이 $p \ge 0$인 열로 생성되면 $j \ge p$인 모든 $j$에서 $\operatorname{Fitt}_j(M) = R$이다.
5. (관계가 적을 때) $A \in M_{m \times n}(R)$가 $M$의 제시이고 $j < m - n$이면 $\operatorname{Fitt}_j(M) = \{0\}$이다. 특히 $n < m$이면 $\operatorname{Fitt}_0(M) = \{0\}$이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ a finitely generated $R$-module. Finite generation and generation are as in the entry on generated submodules. $R^m$, $M_{m \times n}(R)$, rows and columns are those of the entry on matrices over a ring, and the ideals of minors $\mathfrak{d}_k(B)$ for all integers $k$ are those of the two entries on ideals of minors. The convention that $\mathfrak{d}_k(B) = R$ for $k \le 0$ is used for every $R$. Cokernels and presentations are as in the entry on the cokernel of a matrix. Below, $m$, $n$ are natural numbers and $j$ is an integer with $j \ge 0$.

**Relations.** Let $x = x_1, \dots, x_m$ be a sequence generating $M$. An element $c \in R^m$ with $\sum_{i=1}^{m} c_i x_i = 0_M$ is called a **relation** of $x$. If $M$ is the zero module, it is generated by the sequence $0_M$ of length $1$, so a finitely generated module always has a generating sequence whose length is a natural number.

**The ideal determined by a generating sequence.** We write $\operatorname{Fitt}_j(x)$ for the set of all $a \in R$ such that $a \in \mathfrak{d}_{m-j}(B)$ for some natural number $n$ and some $B \in M_{m \times n}(R)$ all of whose columns are relations of $x$. Rows correspond to generators and columns to relations, and the number $n$ of columns is not fixed. If $j \ge m$, then $\operatorname{Fitt}_j(x) = R$.

**Fitting ideals.** By (2), $\operatorname{Fitt}_j(x)$ is the same for every sequence $x$ generating $M$. It is called the **$j$th Fitting ideal** of $M$ and written $\operatorname{Fitt}_j(M)$. It is different from the Fitting subgroup $\operatorname{Fit}(G)$ of a finite group $G$.

The following hold.

1. (Ideals) Let $x = x_1, \dots, x_m$ be a sequence generating $M$. Then $\operatorname{Fitt}_j(x)$ is an ideal of $R$. Moreover, for every sequence $a_1, \dots, a_N$ ($N \ge 0$) of elements of $\operatorname{Fitt}_j(x)$ there is a matrix $B$ all of whose columns are relations of $x$ such that $a_1, \dots, a_N$ all belong to $\mathfrak{d}_{m-j}(B)$.
2. (Independence of the generators)
   - (i) If $x = x_1, \dots, x_m$ and $y = y_1, \dots, y_n$ both generate $M$, then $\operatorname{Fitt}_j(x) = \operatorname{Fitt}_j(y)$.
   - (ii) If $M'$ is an $R$-module and $M \cong M'$, then $M'$ is finitely generated and $\operatorname{Fitt}_j(M) = \operatorname{Fitt}_j(M')$.
3. (Reading from a presentation)
   - (i) If $A \in M_{m \times n}(R)$ is a presentation of $M$, then $\operatorname{Fitt}_j(M) = \mathfrak{d}_{m-j}(A)$.
   - (ii) If $A \in M_{m \times n}(R)$, $A' \in M_{m' \times n'}(R)$ and $\operatorname{Coker} A \cong \operatorname{Coker} A'$, then $\mathfrak{d}_{m-j}(A) = \mathfrak{d}_{m'-j}(A')$.
   - (iii) If $R$ is a Euclidean domain, every finitely generated $R$-module has a presentation, so its Fitting ideals can be computed by (i).
4. (An increasing sequence) $\operatorname{Fitt}_j(M) \subseteq \operatorname{Fitt}_{j+1}(M)$. If $M$ is generated by a sequence of length $p \ge 0$, then $\operatorname{Fitt}_j(M) = R$ for every $j \ge p$.
5. (Few relations) If $A \in M_{m \times n}(R)$ is a presentation of $M$ and $j < m - n$, then $\operatorname{Fitt}_j(M) = \{0\}$. In particular, if $n < m$, then $\operatorname{Fitt}_0(M) = \{0\}$.
:::

## 직관

가군을 행렬로 제시하는 방법은 여럿입니다. 같은 아벨군 $\mathbb{Z}/6\mathbb{Z}$를 $1 \times 1$ 행렬 $\begin{pmatrix} 6 \end{pmatrix}$으로도, $2 \times 2$ 행렬 $\operatorname{diag}(3, 2)$로도 제시할 수 있습니다. 행렬의 크기부터 다르므로 성분을 그대로 견줄 수는 없습니다. 그런데 두 행렬의 행렬식은 모두 $6$입니다. 크기가 바뀌어도 남는 것이 무엇인지 찾으면 가군의 불변량이 됩니다.

생성원을 하나 늘리면 행이 하나 늘고, 새 생성원을 옛 생성원으로 나타내는 관계가 하나 생깁니다. 이 관계의 새 생성원 자리에는 $1$이 있습니다. 가역행렬을 곱해 정리하면 새 행렬은 옛 행렬의 구석에 $1$을 붙인 모양이 됩니다. 이때 새 행렬의 $(k + 1)$차 소행렬식 아이디얼은 옛 행렬의 $k$차 소행렬식 아이디얼입니다. 행의 개수 $m$과 차수가 함께 $1$씩 늘어나므로, 차수를 $m - j$로 적으면 $j$를 고정한 아이디얼은 그대로입니다.

관계가 유한 개로 생성되지 않아도 정의할 수 있습니다. 소행렬식 하나에는 열이 유한 개만 쓰입니다. 그래서 관계를 유한 개씩 뽑아 만든 행렬을 모두 쓰면 되고, 무한한 행렬을 다룰 필요가 없습니다.

어느 쪽에서 세는지는 행과 열의 약속에 달려 있습니다. 이 항목에서는 행이 생성원이므로 행의 개수에서 셉니다. 정역 위의 소행렬식 아이디얼의 (6)은 열의 개수에서 세므로, 그 방식에 맞추려면 이 항목의 행렬을 전치해야 합니다. [[alexander-ideal-is-invariant|알렉산더 아이디얼]]은 행이 생성원인 행렬에서 행의 개수부터 세므로 이 항목과 같은 약속을 씁니다.

## 증명

:::idea
모든 것을 "$B$의 열이 $B'$의 열의 결합이면 $\mathfrak{d}_k(B) \subseteq \mathfrak{d}_k(B')$"에서 얻는다. 생성하는 열에 원소 하나를 덧붙여도 아이디얼이 같다는 것을 먼저 보인다. 두 생성하는 열은 둘을 이어 붙인 열과 각각 견준다.
:::

:::hint
$y = \sum_i c_i x_i$를 덧붙인 열의 관계 $(r; s)$는 $(r + sc; 0) + s(-c; 1)$로 나뉘고, $r + sc$는 $x$의 관계이다.
:::

:::hint
$\begin{pmatrix} B & -c \\ 0 & 1 \end{pmatrix}$의 왼쪽에 $\begin{pmatrix} I_m & c \\ 0 & 1 \end{pmatrix}$을 곱하면 블록 대각행렬이 된다.
:::

:::proof
[[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]를 "코시–비네 항목"이라 부른다. 모든 열이 $x$의 관계인 행렬을 이 증명에서 "$x$의 관계를 열로 갖는 행렬"이라 한다. $0 \in R^m$은 관계이므로 $m \times 1$ 영행렬 $O$는 그런 행렬이다.

**정의의 마지막 문장.** $j \ge m$이면 $m - j \le 0$이므로 $\mathfrak{d}_{m-j}(O) = R$이고 $\operatorname{Fitt}_j(x) = R$이다.

**(1)의 증명.** 둘째 문장부터 보인다. $N = 0$이면 $B = O$로 둔다. $N \ge 1$이고 $i \in \{1, \dots, N\}$마다 $a_i \in \mathfrak{d}_{m-j}(B_i)$라 하자. $B_i$는 $x$의 관계를 열로 갖는 행렬이다. $B_1, \dots, B_N$의 열을 차례로 이어 놓은 행렬 $B$도 $x$의 관계를 열로 갖는다. $B_i$의 열은 모두 $B$의 열이므로 코시–비네 항목의 (5)의 (iii)에 의해 $\mathfrak{d}_{m-j}(B_i) \subseteq \mathfrak{d}_{m-j}(B)$이다. 따라서 모든 $a_i$가 $\mathfrak{d}_{m-j}(B)$에 속한다.

$0 \in \mathfrak{d}_{m-j}(O)$이므로 $\operatorname{Fitt}_j(x)$는 공집합이 아니다. $a, b \in \operatorname{Fitt}_j(x)$이고 $r \in R$이면, 방금 보인 것에 의해 $a, b \in \mathfrak{d}_{m-j}(B)$인 $B$가 있다. $\mathfrak{d}_{m-j}(B)$는 아이디얼이므로 $a - b$와 $ra$도 $\mathfrak{d}_{m-j}(B)$에 속하고, 따라서 $\operatorname{Fitt}_j(x)$에 속한다.

**(2)의 (i)의 증명.** 세 단계로 나눈다.

*1단계: 순서 바꾸기.* $\pi : \{1, \dots, m\} \to \{1, \dots, m\}$이 [[injective-surjective-bijective|전단사]]이고 $x'_i = x_{\pi(i)}$라 하자. $x' = x'_1, \dots, x'_m$도 $M$을 생성한다. $B$가 $x$의 관계를 열로 갖는 행렬이면, $i$번째 행이 $B$의 $\pi(i)$번째 행인 행렬 $B'$은 $x'$의 관계를 열로 갖는다. $B$와 $B'$은 행의 순서만 다르므로 정역 위의 소행렬식 아이디얼의 (4)의 (iii)에 의해 $\mathfrak{d}_{m-j}(B) = \mathfrak{d}_{m-j}(B')$이다. 따라서 $\operatorname{Fitt}_j(x) \subseteq \operatorname{Fitt}_j(x')$이다. $x$는 $x'$의 순서를 $\pi^{-1}$로 바꾼 것이므로 반대 포함도 성립한다.

*2단계: 원소 하나를 덧붙이기.* $z \in M$이고 $x^+ = x_1, \dots, x_m, z$라 하자. $x^+$도 $M$을 생성한다. $\operatorname{Fitt}_j(x^+) = \operatorname{Fitt}_j(x)$임을 보인다. $x$가 $M$을 생성하므로 $z = \sum_{i=1}^{m} c_i x_i$인 $c \in R^m$이 있다. $u \in R^m$이고 $s \in R$이면, 처음 $m$개의 성분이 $u$의 것이고 마지막 성분이 $s$인 $R^{m+1}$의 원소를 $(u; s)$로 쓴다. $x$의 관계를 열로 갖는 $B \in M_{m \times n}(R)$마다
$$
B^+ = \begin{pmatrix} B & -c \\ 0 & 1 \end{pmatrix}
$$
로 둔다. $B^+ \in M_{(m+1) \times (n+1)}(R)$의 열은 $B$의 열 $b$로 만든 $(b; 0)$들과 $(-c; 1)$이다. $\sum_i b_i x_i + 0z = 0$이고 $-\sum_i c_i x_i + z = 0$이므로 $B^+$는 $x^+$의 관계를 열로 갖는다.

(가) 모든 정수 $k$에서 $\mathfrak{d}_{k+1}(B^+) = \mathfrak{d}_k(B)$이다. $k < 0$이면 양쪽이 모두 $R$이다. $k \ge 0$이라 하자.
$$
P = \begin{pmatrix} I_m & c \\ 0 & 1 \end{pmatrix}, \quad P' = \begin{pmatrix} I_m & -c \\ 0 & 1 \end{pmatrix}
$$
로 두면 $PP' = P'P = I_{m+1}$이므로 $P \in GL_{m+1}(R)$([[invertible-matrix-over-a-domain|가역행렬]])이다. $P(u; s) = (u + sc; s)$이므로 $P(b; 0) = (b; 0)$이고 $P(-c; 1) = (0; 1)$이다. 곧 $PB^+$는 코시–비네 항목의 (8)의 블록 대각행렬 $B \oplus I_1$이다. $\mathfrak{d}_1(I_1) = R$이고 $i \ge 2$이면 $\mathfrak{d}_i(I_1) = \{0\}$이므로, 코시–비네 항목의 (5)의 (ii)와 (8)에 의해
$$
\begin{aligned}
\mathfrak{d}_{k+1}(B^+) &= \mathfrak{d}_{k+1}(B \oplus I_1) \\
&= \mathfrak{d}_{k+1}(B) + \mathfrak{d}_k(B) \\
&= \mathfrak{d}_k(B)
\end{aligned}
$$
이다. 둘째 등호에서 $\mathfrak{d}_i(B)$와 $R$의 [[product-of-ideals|곱]]은 $\mathfrak{d}_i(B)$이고 $\{0\}$과의 곱은 $\{0\}$이다. 마지막 등호는 $\mathfrak{d}_{k+1}(B) \subseteq \mathfrak{d}_k(B)$이기 때문이다.

(나) $\operatorname{Fitt}_j(x) \subseteq \operatorname{Fitt}_j(x^+)$이다. $a \in \mathfrak{d}_{m-j}(B)$이고 $B$가 $x$의 관계를 열로 가지면, (가)에 의해 $a \in \mathfrak{d}_{(m+1)-j}(B^+)$이고 $B^+$는 $x^+$의 관계를 열로 갖는다.

(다) $\operatorname{Fitt}_j(x^+) \subseteq \operatorname{Fitt}_j(x)$이다. $H \in M_{(m+1) \times n}(R)$가 $x^+$의 관계를 열로 갖고 $a \in \mathfrak{d}_{(m+1)-j}(H)$라 하자. $H$의 $l$번째 열을 $(u_l; s_l)$로 쓰면
$$
\begin{aligned}
0_M &= \sum_{i=1}^{m} (u_l)_i x_i + s_l z \\
&= \sum_{i=1}^{m} (u_l + s_l c)_i\, x_i
\end{aligned}
$$
이므로 $u_l + s_l c$는 $x$의 관계이다. 이것을 $l$번째 열로 하는 행렬을 $B \in M_{m \times n}(R)$라 하자. 모든 $l$에서
$$
(u_l; s_l) = (u_l + s_l c; 0) + s_l(-c; 1)
$$
이므로 $H$의 모든 열은 $B^+$의 열의 결합이다. 코시–비네 항목의 (5)의 (iii)과 (가)에 의해 $a \in \mathfrak{d}_{(m+1)-j}(B^+) = \mathfrak{d}_{m-j}(B)$이다. 따라서 $a \in \operatorname{Fitt}_j(x)$이다.

*3단계: 두 열을 이어 붙이기.* $0 \le l \le n$인 $l$마다 $w_l$을 열 $x_1, \dots, x_m, y_1, \dots, y_l$이라 하자. $w_0 = x$이고, $l < n$이면 $w_{l+1}$은 $w_l$에 $y_{l+1}$을 덧붙인 열이다. 2단계에 의해 $\operatorname{Fitt}_j(w_{l+1}) = \operatorname{Fitt}_j(w_l)$이므로, $l$에 대한 [[mathematical-induction|귀납법]]으로 $\operatorname{Fitt}_j(w_n) = \operatorname{Fitt}_j(x)$이다. $x$와 $y$의 역할을 바꾸면 $y_1, \dots, y_n, x_1, \dots, x_m$으로 정한 아이디얼은 $\operatorname{Fitt}_j(y)$이다. 이 열은 $w_n$의 순서를 바꾼 것이므로 1단계에 의해 $\operatorname{Fitt}_j(x) = \operatorname{Fitt}_j(y)$이다.

**(2)의 (ii)의 증명.** $\varphi : M \to M'$이 동형사상이고 $x_1, \dots, x_m$이 $M$을 생성한다고 하자. $\varphi$는 전사이고 일차결합을 일차결합으로 보내므로([[module-homomorphism|가군 준동형]]의 (1)) $\varphi(x_1), \dots, \varphi(x_m)$은 $M'$을 생성한다. $\varphi\bigl(\sum_i c_i x_i\bigr) = \sum_i c_i \varphi(x_i)$이고 $\varphi$는 단사이므로 두 열의 관계는 같다. 따라서 두 열로 정한 아이디얼도 같다.

**(3)의 증명.** (i) 행렬의 여핵과 제시의 (3)에 의해, $M$을 생성하는 열 $x = x_1, \dots, x_m$으로서 $x$의 관계 전체의 집합이 $A$의 열이 생성하는 부분가군 $K_A$인 것이 있다. $A$의 열은 $x$의 관계이므로 $\mathfrak{d}_{m-j}(A) \subseteq \operatorname{Fitt}_j(x)$이다. 거꾸로 $B$가 $x$의 관계를 열로 갖는 행렬이면 $B$의 모든 열은 $K_A$에 속하므로 $A$의 열의 결합이고, 코시–비네 항목의 (5)의 (iii)에 의해 $\mathfrak{d}_{m-j}(B) \subseteq \mathfrak{d}_{m-j}(A)$이다. 따라서 $\operatorname{Fitt}_j(M) = \operatorname{Fitt}_j(x) = \mathfrak{d}_{m-j}(A)$이다.

(ii) $A$는 $\operatorname{Coker} A$의 제시이고 $A'$은 $\operatorname{Coker} A'$의 제시이다. 여핵은 생성원의 잉여류로 생성되므로(행렬의 여핵과 제시의 (1)) 유한생성이다. (i)과 (2)의 (ii)를 쓴다.

(iii) [[finitely-generated-module-is-finitely-presented|유한생성 가군은 행렬의 여핵]]의 (3)이다.

**(4)의 증명.** $B$가 길이 $m$인 생성하는 열 $x$의 관계를 열로 가지면 $\mathfrak{d}_{m-j}(B) \subseteq \mathfrak{d}_{m-j-1}(B)$이다(정역 위의 소행렬식 아이디얼의 정의 부분). 따라서 $\operatorname{Fitt}_j(x) \subseteq \operatorname{Fitt}_{j+1}(x)$이다. $M$이 길이 $p$인 열로 생성된다고 하자. $p \ge 1$이면 정의의 마지막 문장이다. $p = 0$이면 $M$은 영가군이고, 길이 $1$인 열 $0_M$의 관계 $e_1 \in R^1$을 열로 갖는 행렬 $I_1$에서 $\mathfrak{d}_1(I_1) = R$이므로 $\operatorname{Fitt}_0(M) = R$이다. $j \ge 1$에서도 앞의 포함에 의해 $R$이다.

**(5)의 증명.** $m - j > n$이므로 $\mathfrak{d}_{m-j}(A) = \{0\}$이고, (3)의 (i)을 쓴다. $n < m$이면 $j = 0$에서 $j < m - n$이다.
:::

## 예시와 반례

:::example[ℤ/6ℤ의 두 제시]
$\mathbb{Z}$-가군 $M = \mathbb{Z}/6\mathbb{Z}$를 $1$의 류 하나로 생성하면 관계는 $6$의 배수이고 제시는 $\begin{pmatrix} 6 \end{pmatrix}$입니다. (3)에 의해 $\operatorname{Fitt}_0(M) = 6\mathbb{Z}$, $\operatorname{Fitt}_1(M) = \mathbb{Z}$입니다.

이번에는 $2$의 류와 $3$의 류로 생성해 봅니다. $2a + 3b$가 $6$의 배수인 것은 정확히 $a$가 $3$의 배수이고 $b$가 짝수일 때이므로, 관계는 $(3, 0)$과 $(0, 2)$로 생성되고 제시는 $\operatorname{diag}(3, 2)$입니다. $m = 2$이므로 $\operatorname{Fitt}_0(M) = \mathfrak{d}_2 = 6\mathbb{Z}$이고 $\operatorname{Fitt}_1(M) = \mathfrak{d}_1 = 3\mathbb{Z} + 2\mathbb{Z} = \mathbb{Z}$입니다. 두 계산이 같습니다.
:::

:::example[생성원보다 관계가 적은 아벨군]
$A = \begin{pmatrix} 2 \\ 4 \end{pmatrix}$가 제시하는 아벨군 $M$은 생성원 $x_1$, $x_2$와 관계 $2x_1 + 4x_2 = 0$ 하나로 정해집니다. $\operatorname{Fitt}_0(M) = \mathfrak{d}_2(A) = \{0\}$, $\operatorname{Fitt}_1(M) = \mathfrak{d}_1(A) = 2\mathbb{Z}$, $\operatorname{Fitt}_2(M) = \mathbb{Z}$입니다. 첫 등식은 (5)의 경우입니다.
:::

:::example[아이디얼로 나눈 몫]
$I$가 $R$의 아이디얼이고 $M = R/I$([[quotient-module|몫가군]]의 (6))라 합시다. $1 + I$ 하나가 $M$을 생성하고, 그 관계는 정확히 $I$의 원소입니다(길이 $1$인 열을 원소로 읽습니다). 관계를 열로 갖는 행렬은 성분이 $I$에 속하는 $1 \times n$ 행렬이고, 그 $1$차 소행렬식 아이디얼은 성분들로 생성한 아이디얼입니다. $I$의 원소는 저마다 그런 $1 \times 1$ 행렬의 성분이므로 $\operatorname{Fitt}_0(R/I) = I$이고, $j \ge 1$이면 $\operatorname{Fitt}_j(R/I) = R$입니다. $I$가 유한생성이 아니어도 됩니다. 이때에는 $I$ 전체를 주는 행렬 하나가 없으므로, 정의에서 모든 $n$과 $B$를 함께 쓰는 것이 필요합니다.
:::

:::counterexample[차수를 그대로 쓰면 불변량이 아니다]
$\begin{pmatrix} 6 \end{pmatrix}$과 $\operatorname{diag}(3, 2)$는 둘 다 $\mathbb{Z}/6\mathbb{Z}$의 제시이지만, $1$차 소행렬식 아이디얼은 각각 $6\mathbb{Z}$와 $\mathbb{Z}$입니다. 차수 $k$를 고정한 $\mathfrak{d}_k$는 가군으로 정해지지 않습니다. 크기가 같은 [[equivalent-matrices|동치인 행렬]]끼리는 $\mathfrak{d}_k$가 같습니다([[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (5)). (3)의 (ii)는 크기가 다른 행렬도 견줄 수 있게 합니다.
:::

:::counterexample[행과 열을 바꾸어 읽은 경우]
위의 $A = \begin{pmatrix} 2 \\ 4 \end{pmatrix}$를 전치한 $\begin{pmatrix} 2 & 4 \end{pmatrix}$는 행이 하나이고 $2\mathbb{Z} + 4\mathbb{Z} = 2\mathbb{Z}$이므로 $\mathbb{Z}/2\mathbb{Z}$의 제시입니다. 이 가군의 $\operatorname{Fitt}_0$은 $2\mathbb{Z}$이고, $A$가 제시하는 가군의 $\operatorname{Fitt}_0$은 $\{0\}$입니다. 두 행렬의 $\mathfrak{d}_k$는 모든 $k$에서 같지만 행의 개수가 달라 다른 번호에 놓입니다.
:::

## 확인 질문

:::check[영가군을 길이 2인 열 0, 0으로 생성하면 피팅 아이디얼은 무엇인가요?]
**답.** 모든 $c \in R^2$가 관계이므로 $B = I_2$를 쓸 수 있고 $\mathfrak{d}_2(I_2) = R$입니다. 따라서 $\operatorname{Fitt}_0 = R$이고, (4)에 의해 모든 $j$에서 $\operatorname{Fitt}_j = R$입니다. 길이 $1$인 열 $0$으로 계산한 것과 같습니다.
:::

:::check[Fitt₁(M) ≠ R이면 M의 생성원의 개수에 대해 무엇을 알 수 있나요?]
**답.** $M$은 원소 하나로 생성되지 않습니다. 길이 $1$인 열로 생성되면 (4)에 의해 $\operatorname{Fitt}_1(M) = R$이기 때문입니다. 예를 들어 $\begin{pmatrix} 2 \\ 4 \end{pmatrix}$가 제시하는 아벨군은 $\operatorname{Fitt}_1 = 2\mathbb{Z}$이므로 순환군이 아닙니다.
:::
