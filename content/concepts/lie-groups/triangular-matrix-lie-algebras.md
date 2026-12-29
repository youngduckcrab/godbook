---
title: 삼각행렬의 리 대수
title_en: Lie Algebras of Triangular Matrices
aliases: [순위삼각행렬, 위삼각행렬의 리 대수, "b_n(F)", "n_n(F)", strictly upper triangular matrix, Lie algebra of upper triangular matrices, Borel subalgebra of gl_n]
kind: theorem
field: lie-groups
msc: ["17B30"]
level: undergrad
summary: 위삼각행렬 전체는 가해 리 대수이고, 대각성분까지 0 인 순위삼각행렬 전체는 그 괄호로 얻는 멱영 리 대수이다. n 이 2 이상이면 위삼각행렬 전체는 멱영이 아니고, 정사각행렬 전체는 n = 2 이고 1 + 1 = 0 인 경우를 빼면 가해가 아니다. 어떤 기저에서 모든 원소의 행렬이 위삼각이거나 순위삼각인 선형사상의 리 대수에 대한 판도 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, trace-over-a-field, polynomial-of-linear-map-over-a-field, eigenvalue-over-a-field, integers-modulo-n, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, simple-lie-algebra, solvable-lie-algebra, nilpotent-lie-algebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.3 Nilpotent Lie algebras, Example 15.17, p.78"
    checked: original
    note: "출처 Example 15.17 은 위삼각행렬의 리 대수가 가해이고 n 이 2 이상이면 멱영이 아니라는 것, 순위삼각행렬의 리 대수가 멱영이라는 것, n 이 2 이상이면 n = 2 이고 표수가 2 인 경우를 빼고 정사각행렬 전체가 가해가 아니라는 것을 증명 없이 적는다. 이 항목은 그 증명을 적었다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Example 1.3.2, p.16; 1.5 Lie's Theorem, Exercise 1.5.8, p.32"
    checked: original
    note: "출처 Example 1.3.2 는 위삼각행렬의 리 대수의 도함수열의 항에서 대각선부터 몇 개의 띠가 0 이라는 것으로 가해임을 보인다. (2)의 부분공간 W_r 이 그 띠와 같은 모양이다. 반례 '어떤 기저로도 위삼각이 되지 않는 가해 리 대수' 는 실수 위에서도 위삼각으로 만들 수 있는지를 묻는 Exercise 1.5.8 과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. 리 대수 $\mathfrak{gl}_n(F)$와 $\mathfrak{sl}_n(F)$, 부분 리 대수, 아이디얼, 가환은 [[lie-algebra|리 대수]]의 것이고, 행렬의 성분 $a_{j,k}$, 대각성분, 위삼각행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. 도함수열 $L^{(k)}$와 가해는 [[solvable-lie-algebra|가해 리 대수]], 내림 중심열 $L^{[k]}$와 멱영은 [[nilpotent-lie-algebra|멱영 리 대수]], 부분공간의 괄호 $[U, W]$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다.

**순위삼각.** $A \in M_{n \times n}(F)$가 **순위삼각행렬**(strictly upper triangular matrix)인 것은 정확히 $j \ge k$인 모든 $j$, $k$에서 $a_{j,k} = 0$일 때이다. 곧 대각성분이 모두 $0$인 위삼각행렬이다. $n \times n$ 위삼각행렬 전체의 집합을 $\mathfrak{b}_n(F)$, 순위삼각행렬 전체의 집합을 $\mathfrak{n}_n(F)$로 쓴다. 또 $0$ 이상인 정수 $r$에 대하여, $k < j + r$인 모든 $j$, $k$에서 $a_{j,k} = 0$인 $A \in M_{n \times n}(F)$ 전체의 집합을 $W_r$로 둔다. $W_0 = \mathfrak{b}_n(F)$, $W_1 = \mathfrak{n}_n(F)$이고, $r \ge n$이면 $W_r = \{O\}$이다.

다음이 성립한다.

1. (부분 리 대수) $A, B \in \mathfrak{b}_n(F)$이면 $AB \in \mathfrak{b}_n(F)$이고 $AB$의 $(k, k)$ 성분은 $a_{k,k} b_{k,k}$이다. $\mathfrak{b}_n(F)$는 $\mathfrak{gl}_n(F)$의 부분 리 대수이고, $\mathfrak{n}_n(F)$는 리 대수 $\mathfrak{b}_n(F)$의 아이디얼이며 $\mathfrak{b}_n(F)/\mathfrak{n}_n(F)$는 가환이다. 차원은
   $$
   \begin{aligned}
   \dim_F \mathfrak{b}_n(F) &= \tfrac{1}{2} n(n+1), \\
   \dim_F \mathfrak{n}_n(F) &= \tfrac{1}{2} n(n-1)
   \end{aligned}
   $$
   이다.
2. (곱) $r, s \ge 0$이고 $A \in W_r$, $B \in W_s$이면 $AB \in W_{r+s}$이다. 따라서 순위삼각행렬과 위삼각행렬의 곱은 어느 순서로든 순위삼각이고, $n$개의 순위삼각행렬의 곱은 $O$이다. 특히 $A \in \mathfrak{n}_n(F)$이면 $A^n = O$이다. $\operatorname{tr} A = 0$이기도 하다.
3. (위삼각)
   - (i) $[\mathfrak{b}_n(F), \mathfrak{b}_n(F)] = [\mathfrak{b}_n(F), \mathfrak{n}_n(F)] = \mathfrak{n}_n(F)$이다.
   - (ii) $\mathfrak{b}_n(F)$는 가해이다.
   - (iii) $\mathfrak{b}_n(F)$가 멱영인 것은 정확히 $n = 1$일 때이다. $\mathfrak{b}_1(F) = \mathfrak{gl}_1(F)$이고 $\mathfrak{n}_1(F) = \{O\}$이다.
4. (순위삼각) $L = \mathfrak{n}_n(F)$이면 모든 자연수 $k$에서 $L^{[k]} = W_k$이다. 따라서 $\mathfrak{n}_n(F)$는 멱영이다.
5. (정사각행렬 전체) $\mathfrak{gl}_n(F)$가 가해인 것은 정확히 $n = 1$이거나, $n = 2$이고 $F$에서 $1 + 1 = 0$일 때이다. $\mathfrak{sl}_n(F)$가 가해인 것도 정확히 그때이다.
6. (선형사상) $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 [[basis-over-a-field|기저]]이며 $M$이 리 대수 $L(V, V)$의 부분 리 대수라 하자. $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|기저에 관한 행렬]]이다.
   - (i) $T \in L(V, V)$에 대하여 $[T]_{\mathcal{B}}$가 순위삼각인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $Tb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1})$일 때이다($k = 1$이면 $Tb_1 = 0_V$라는 뜻이다).
   - (ii) 모든 $T \in M$에서 $[T]_{\mathcal{B}}$가 위삼각이면 $M$은 가해이다.
   - (iii) 모든 $T \in M$에서 $[T]_{\mathcal{B}}$가 순위삼각이면 $M$은 멱영이고, $M$의 원소 $n$개의 합성은 언제나 영사상이다.
:::

:::english
Let $F$ be a field and $n$ a natural number. The Lie algebras $\mathfrak{gl}_n(F)$ and $\mathfrak{sl}_n(F)$, Lie subalgebras, ideals and abelian are those of the entry on Lie algebras, and the entries $a_{j,k}$ of a matrix, diagonal entries and upper triangular matrices are those of the entry on matrices over a ring. The derived series $L^{(k)}$ and solvable are those of the entry on solvable Lie algebras, the lower central series $L^{[k]}$ and nilpotent those of the entry on nilpotent Lie algebras, and the bracket $[U, W]$ of subspaces that of the entry on operations on ideals, centralizers and normalizers.

**Strictly upper triangular.** $A \in M_{n \times n}(F)$ is a **strictly upper triangular matrix** exactly when $a_{j,k} = 0$ for all $j$, $k$ with $j \ge k$. That is, it is an upper triangular matrix whose diagonal entries are all $0$. We write $\mathfrak{b}_n(F)$ for the set of all $n \times n$ upper triangular matrices and $\mathfrak{n}_n(F)$ for the set of all strictly upper triangular ones. For an integer $r \ge 0$ let $W_r$ be the set of all $A \in M_{n \times n}(F)$ with $a_{j,k} = 0$ for all $j$, $k$ with $k < j + r$.
We have $W_0 = \mathfrak{b}_n(F)$, $W_1 = \mathfrak{n}_n(F)$, and $W_r = \{O\}$ if $r \ge n$.

The following hold.

1. (Subalgebras) If $A, B \in \mathfrak{b}_n(F)$, then $AB \in \mathfrak{b}_n(F)$ and the $(k, k)$ entry of $AB$ is $a_{k,k} b_{k,k}$. $\mathfrak{b}_n(F)$ is a Lie subalgebra of $\mathfrak{gl}_n(F)$, $\mathfrak{n}_n(F)$ is an ideal of the Lie algebra $\mathfrak{b}_n(F)$, and $\mathfrak{b}_n(F)/\mathfrak{n}_n(F)$ is abelian. The dimensions are
   $$
   \begin{aligned}
   \dim_F \mathfrak{b}_n(F) &= \tfrac{1}{2} n(n+1), \\
   \dim_F \mathfrak{n}_n(F) &= \tfrac{1}{2} n(n-1).
   \end{aligned}
   $$
2. (Products) If $r, s \ge 0$ and $A \in W_r$, $B \in W_s$, then $AB \in W_{r+s}$. Hence the product of a strictly upper triangular matrix and an upper triangular matrix, in either order, is strictly upper triangular, and a product of $n$ strictly upper triangular matrices is $O$. In particular, if $A \in \mathfrak{n}_n(F)$ then $A^n = O$. Also $\operatorname{tr} A = 0$.
3. (Upper triangular)
   - (i) $[\mathfrak{b}_n(F), \mathfrak{b}_n(F)] = [\mathfrak{b}_n(F), \mathfrak{n}_n(F)] = \mathfrak{n}_n(F)$.
   - (ii) $\mathfrak{b}_n(F)$ is solvable.
   - (iii) $\mathfrak{b}_n(F)$ is nilpotent exactly when $n = 1$. We have $\mathfrak{b}_1(F) = \mathfrak{gl}_1(F)$ and $\mathfrak{n}_1(F) = \{O\}$.
4. (Strictly upper triangular) If $L = \mathfrak{n}_n(F)$, then $L^{[k]} = W_k$ for every natural number $k$. Hence $\mathfrak{n}_n(F)$ is nilpotent.
5. (All square matrices) $\mathfrak{gl}_n(F)$ is solvable exactly when $n = 1$, or $n = 2$ and $1 + 1 = 0$ in $F$. $\mathfrak{sl}_n(F)$ is also solvable exactly in those cases.
6. (Linear maps) Let $V$ be a vector space over $F$, let $\mathcal{B} = b_1, \dots, b_n$ be a basis of $V$, and let $M$ be a Lie subalgebra of the Lie algebra $L(V, V)$. $[T]_{\mathcal{B}}$ is the matrix with respect to the basis.
   - (i) For $T \in L(V, V)$, $[T]_{\mathcal{B}}$ is strictly upper triangular exactly when $Tb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1})$ for every $k \in \{1, \dots, n\}$ (for $k = 1$ this means $Tb_1 = 0_V$).
   - (ii) If $[T]_{\mathcal{B}}$ is upper triangular for every $T \in M$, then $M$ is solvable.
   - (iii) If $[T]_{\mathcal{B}}$ is strictly upper triangular for every $T \in M$, then $M$ is nilpotent, and the composition of any $n$ elements of $M$ is the zero map.
:::

## 직관

위삼각행렬을 대각선과 나란한 띠로 나누어 보세요. 대각선이 $0$번 띠, 그 바로 위가 $1$번 띠, 또 그 위가 $2$번 띠입니다. $r$번 띠부터 채워진 행렬과 $s$번 띠부터 채워진 행렬을 곱하면 $r + s$번 띠부터 채워진 행렬이 됩니다. 띠의 번호가 더해지는 것입니다.

순위삼각행렬은 $1$번 띠부터 시작합니다. 그래서 순위삼각행렬과 괄호를 취할 때마다 적어도 한 띠씩 오른쪽 위로 밀려나고, 띠는 $n - 1$번까지뿐이므로 곧 $O$가 됩니다. 이것이 멱영입니다.

위삼각행렬 전체는 다릅니다. 대각행렬은 $0$번 띠에 있어서, 대각행렬과 괄호를 취할 때는 띠가 밀려나지 않을 수 있습니다. $[E_{1,1}, E_{1,2}] = E_{1,2}$가 그 예입니다. 그래서 내림 중심열은 순위삼각행렬 전체에서 멈춥니다. 하지만 위삼각행렬**끼리**의 괄호에서는 대각성분이 지워지므로 첫 괄호 뒤에는 순위삼각만 남고, 도함수열은 $O$까지 갑니다. 가해와 멱영의 차이가 여기서 한눈에 보입니다.

선형사상으로 말하면 순위삼각은 "모든 기저 벡터를 앞쪽 벡터들의 생성으로 보낸다"는 뜻입니다.

## 증명

:::idea
$(j, k)$ 성분만 $1$인 행렬 $E_{j,k}$로 계산한다. $E_{i,j}E_{k,l}$은 $j = k$이면 $E_{i,l}$이고 아니면 $O$이다. 포함 관계는 성분의 식에서, 거꾸로의 포함은 $E_{j,k}$를 괄호로 만들어서 얻는다.
:::

:::hint
$(AB)_{j,k} = \sum_l a_{j,l} b_{l,k}$에서 $A \in W_r$, $B \in W_s$일 때 $0$이 아닐 수 있는 항의 $l$은 어떤 범위에 있는가?
:::

:::hint
(5)에서 $n \ge 3$이면, $j \ne k$인 모든 $E_{j,k}$를 포함하는 부분공간 $U$에 대하여 $[U, U]$도 그러함을 보인다. $E_{j,k}$를 셋째 번호 $l$을 거치는 괄호로 쓴다.
:::

:::proof
**쓰는 사실.** $(j, k)$ 성분만 $1$이고 나머지가 $0$인 $M_{n \times n}(F)$의 원소를 $E_{j,k}$로 쓴다. $A = \sum_{j,k} a_{j,k} E_{j,k}$이고 계수는 성분으로 정해지므로, $W_r$는 $k \ge j + r$인 $E_{j,k}$들을 기저로 갖는 부분공간이다. 곱의 식([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]])에서 $E_{i,j}E_{j,l} = E_{i,l}$이고 $j \ne k$이면 $E_{i,j}E_{k,l} = O$이다. "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "가해의 (n)"은 [[solvable-lie-algebra|가해 리 대수]], "멱영의 (n)"은 [[nilpotent-lie-algebra|멱영 리 대수]]의 (n)이다.

**2의 증명.** $k < j + r + s$라 하고 $(AB)_{j,k} = \sum_{l=1}^{n} a_{j,l} b_{l,k}$의 항을 본다. $l < j + r$이면 $a_{j,l} = 0$이다. $l \ge j + r$이면 $k < l + s$이므로 $b_{l,k} = 0$이다. 따라서 $(AB)_{j,k} = 0$이다. $r = 1$, $s = 0$과 $r = 0$, $s = 1$이 둘째 문장의 앞부분이다. 귀납법으로 $W_1$의 원소 $n$개의 곱은 $W_n = \{O\}$에 속한다. 순위삼각행렬의 대각성분은 모두 $0$이므로 [[trace-over-a-field|대각합]]은 $0$이다.

**1의 증명.** $A, B \in W_0$이면 (2)에 의해 $AB \in W_0$이다. $(AB)_{k,k} = \sum_l a_{k,l} b_{l,k}$에서 $l < k$이면 $a_{k,l} = 0$, $l > k$이면 $b_{l,k} = 0$이므로 $a_{k,k}b_{k,k}$만 남는다. 따라서 $[A, B] = AB - BA$는 위삼각이고 대각성분은 $a_{k,k}b_{k,k} - b_{k,k}a_{k,k} = 0$이다. 곧
$$
[\mathfrak{b}_n(F), \mathfrak{b}_n(F)] \subseteq \mathfrak{n}_n(F)
$$
이다. 그러므로 $\mathfrak{b}_n(F)$는 부분 리 대수이고, 괄호의 (2)의 (vi)에 의해 $\mathfrak{n}_n(F)$는 그 아이디얼이며, [[quotient-lie-algebra|몫 리 대수]]의 (4)의 (ii)에 의해 몫은 가환이다. $k$를 고정하면 $j \le k$인 $j$는 $k$개, $j < k$인 $j$는 $k - 1$개이므로, 차원은 각각 $\sum_{k=1}^{n} k$와 $\sum_{k=1}^{n} (k - 1)$이다.

**3의 증명.** (i) $j < k$이면 $E_{j,j}E_{j,k} = E_{j,k}$이고 $E_{j,k}E_{j,j} = O$이므로 $[E_{j,j}, E_{j,k}] = E_{j,k}$이다. 따라서 $\mathfrak{n}_n(F) \subseteq [\mathfrak{b}_n(F), \mathfrak{n}_n(F)]$이다. 괄호의 (2)의 (ii)와 위의 포함에 의해
$$
\begin{aligned}
&[\mathfrak{b}_n(F), \mathfrak{n}_n(F)] \\
&\quad \subseteq [\mathfrak{b}_n(F), \mathfrak{b}_n(F)] \subseteq \mathfrak{n}_n(F)
\end{aligned}
$$
이므로 셋은 같다.

(ii) (4)에서 보일 것처럼 $\mathfrak{n}_n(F)$는 멱영이므로 가해이다(멱영의 (1)의 (iv)). $\mathfrak{b}_n(F)/\mathfrak{n}_n(F)$는 가환이므로 가해의 (4)의 (ii)에 의해 $\mathfrak{b}_n(F)$는 가해이다.

(iii) $L = \mathfrak{b}_n(F)$라 하면 (i)에 의해 $k \ge 2$인 모든 $k$에서 $L^{[k]} = \mathfrak{n}_n(F)$이다. $n \ge 2$이면 $E_{1,2} \in \mathfrak{n}_n(F)$이므로 이것은 $\{O\}$가 아니다. $n = 1$이면 모든 행렬이 위삼각이고 순위삼각행렬은 $O$뿐이며, $\mathfrak{gl}_1(F)$는 가환이므로 멱영이다.

**4의 증명.** (4)의 증명은 (2)만 쓴다. (2)에 의해 $[W_1, W_k] \subseteq W_{k+1}$이고, 특히 $W_1$은 부분 리 대수이다. $L^{[1]} = W_1$이다. $L^{[k]} = W_k$라 하면 $L^{[k+1]} = [W_1, W_k] \subseteq W_{k+1}$이다. 거꾸로 $l \ge j + k + 1$이면 $E_{j,j+1} \in W_1$이고 $E_{j+1,l} \in W_k$이며, $l \ne j$이므로 $E_{j+1,l}E_{j,j+1} = O$이고
$$
[E_{j,j+1}, E_{j+1,l}] = E_{j,l}
$$
이다. 이런 $E_{j,l}$이 $W_{k+1}$을 생성하므로 $W_{k+1} \subseteq L^{[k+1]}$이다. $L^{[n]} = W_n = \{O\}$이므로 $L$은 멱영이다.

**5의 증명.** $[\mathfrak{gl}_n(F), \mathfrak{gl}_n(F)] \subseteq \mathfrak{sl}_n(F)$이므로([[lie-algebra|리 대수]]의 (6)) $\mathfrak{gl}_n(F)/\mathfrak{sl}_n(F)$는 가환이고, 가해의 (4)의 (ii)에 의해 두 리 대수는 함께 가해이거나 함께 가해가 아니다. $n = 1$이면 $\mathfrak{gl}_1(F)$는 가환이다.

$n \ge 3$이라 하자. $M_{n \times n}(F)$의 부분공간 $U$가 $j \ne k$인 모든 $E_{j,k}$를 포함하면 $[U, U]$도 그러하다. $j \ne k$일 때 $j$, $k$와 다른 $l$을 잡으면 $E_{j,l}, E_{l,k} \in U$이고, $k \ne j$이므로 $E_{l,k}E_{j,l} = O$이며 $[E_{j,l}, E_{l,k}] = E_{j,k}$이기 때문이다. $\mathfrak{gl}_n(F)$에서 시작하면 귀납법으로 도함수열의 모든 항이 $E_{1,2}$를 포함하므로 $\mathfrak{gl}_n(F)$는 가해가 아니다.

$n = 2$이고 $1 + 1 \ne 0$이면 $\mathfrak{sl}_2(F)$는 단순이므로([[simple-lie-algebra|단순 리 대수]]의 (5)) 가해가 아니다(가해의 (6)의 (i)). $n = 2$이고 $1 + 1 = 0$이라 하자. $-1 = 1$이므로 $\mathfrak{sl}_2(F)$는 $E_{1,2}$, $E_{2,1}$, $I_2$로 생성된다. $I_2$는 모든 행렬과 교환하고 $[E_{1,2}, E_{2,1}] = E_{1,1} - E_{2,2} = I_2$이므로, 괄호의 (2)의 (iii)에 의해 $\mathfrak{sl}_2(F)$의 도함수열은 $\operatorname{span}_F(I_2)$를 거쳐 $\{O\}$에 이른다.

**6의 증명.** (i) $[T]_{\mathcal{B}}$의 $k$번째 열은 $Tb_k$의 $\mathcal{B}$에 관한 좌표이므로, 그 $k$번째부터 $n$번째까지의 성분이 모두 $0$이라는 것이 $Tb_k \in \operatorname{span}_F(b_1, \dots, b_{k-1})$이라는 것이다.

(ii), (iii) $T$를 $[T]_{\mathcal{B}}$로 보내는 함수 $\theta : L(V, V) \to \mathfrak{gl}_n(F)$는 전단사 선형사상이고 $[S \circ T]_{\mathcal{B}} = [S]_{\mathcal{B}}[T]_{\mathcal{B}}$이므로([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (3), (4)) 리 대수의 동형사상이다. 따라서 $M$은 $\mathfrak{gl}_n(F)$의 부분 리 대수 $\theta(M)$과 리 대수로서 동형이다. 모두 위삼각이면 $\theta(M)$은 가해인 $\mathfrak{b}_n(F)$의 부분 리 대수이므로 가해의 (3)에 의해 가해이다. 모두 순위삼각이면 같은 방법으로 멱영의 (3)에 의해 멱영이고, $M$의 원소 $n$개의 합성의 행렬은 순위삼각행렬 $n$개의 곱이므로 (2)에 의해 $O$이다.
:::

## 예시와 반례

:::example[원소가 여덟 개뿐인 리 대수]
원소가 둘뿐인 체 $\mathbb{Z}_2$([[integers-modulo-n|법 2의 정수]])에서도 (3)은 그대로 성립합니다. $\mathfrak{b}_2(\mathbb{Z}_2)$는 원소가 $8$개이고, $[E_{1,1}, E_{1,2}] = E_{1,2}$이므로 $[\mathfrak{b}_2(\mathbb{Z}_2), \mathfrak{b}_2(\mathbb{Z}_2)] = \{O, E_{1,2}\}$입니다. 괄호 $[E_{1,1}, E_{1,2}]$를 만드는 데 $1$ 말고 다른 스칼라가 필요하지 않기 때문입니다.
:::

:::example[4×4 순위삼각행렬에서 띠가 밀려나는 모습]
$L = \mathfrak{n}_4(F)$에서 $L^{[1]}$은 $6$차원, $L^{[2]} = W_2$는 $E_{1,3}, E_{2,4}, E_{1,4}$로 생성되는 $3$차원, $L^{[3]} = W_3$은 $E_{1,4}$로 생성되는 $1$차원이고 $L^{[4]} = \{O\}$입니다. 도함수열은 더 빨리 줄어듭니다. $W_2$의 두 원소의 곱은 $W_4 = \{O\}$에 속하므로 $L^{(1)} = W_2$에서 $L^{(2)} = \{O\}$입니다.
:::

:::counterexample[어떤 기저로도 위삼각이 되지 않는 가해 리 대수]
(6)의 (ii)를 거꾸로 읽을 수는 없습니다. $\mathbb{R}$ 위에서
$$
J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
이라 하면 $\operatorname{span}_{\mathbb{R}}(J)$는 $1$차원이라 가환이고 가해입니다. $T_J$의 행렬이 어떤 기저 $b_1, b_2$에서 위삼각이면 $b_1$은 $T_J$의 [[eigenvalue-over-a-field|고유벡터]]입니다. 그러나 $J^2 = -I_2$이므로 실수 $\lambda$가 고윳값이면 $\lambda^2 = -1$이어야 하고, 그런 실수는 없습니다.
:::

:::counterexample[다른 기저에서는 순위삼각인 멱영 리 대수]
$2 \times 2$ 행렬 가운데 $(2, 1)$ 성분만 $0$이 아닐 수 있는 것 전체는 $\mathfrak{gl}_2(F)$의 $1$차원 부분 리 대수이고 멱영이지만 $\mathfrak{n}_2(F)$에 포함되지 않습니다. 기저의 순서를 $e_2, e_1$로 바꾸면 그 원소의 행렬은 모두 순위삼각입니다. 위삼각인지 아닌지는 기저에 달려 있고, 가해인지 멱영인지는 기저와 무관합니다.
:::

## 확인 질문

:::check[$\mathfrak{b}_n(F)$에서 모든 대각성분이 같은 행렬 전체 $M$은 멱영인가?]
그렇습니다. $M$의 원소는 $cI_n + N$($c \in F$, $N \in \mathfrak{n}_n(F)$)의 꼴이고, $I_n$은 모든 행렬과 교환하므로 $[cI_n + N, c'I_n + N'] = [N, N']$입니다. 따라서 $M$은 부분 리 대수이고 $M^{[k]}$는 $k \ge 2$에서 $\mathfrak{n}_n(F)$의 내림 중심열의 $k$번째 항과 같습니다. $\operatorname{span}_F(I_n)$이 중심에 든다는 것과 [[nilpotent-lie-algebra|멱영 리 대수]]의 (4)로 보아도 됩니다.
:::

:::check[대각행렬 $D$와 순위삼각행렬 $N$의 괄호 $[D, N]$에서 $N$의 어떤 성분이 살아남는가?]
$D = \operatorname{diag}(d_1, \dots, d_n)$이면 $[D, N]$의 $(j, k)$ 성분은 $(d_j - d_k)n_{j,k}$입니다. $d_j \ne d_k$인 자리의 성분만 살아남습니다. $D$의 대각성분이 모두 같으면 $[D, N] = O$입니다.
:::
