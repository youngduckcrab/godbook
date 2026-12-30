---
title: 중심 단순 대수
title_en: Central Simple Algebras
aliases: [중심단순대수, 중심 나눗셈대수, 중심 대수, 텐서곱의 양쪽 아이디얼, central simple algebra, CSA, central division algebra, central algebra]
kind: definition
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 체 위의 유한차원 단순 대수로서 중심이 바탕 체뿐인 것을 중심 단순 대수라 한다. 이것은 중심이 바탕 체인 나눗셈대수 위의 행렬대수와 같은 것이다. 중심 단순 대수와의 텐서곱에는 새로운 양쪽 아이디얼이 생기지 않는다는 것을 증명하고, 중심 단순 대수가 텐서곱과 스칼라 확대에 닫혀 있다는 것을 얻는다.
requires: [field, center-and-opposite-ring, simple-ring, division-ring, matrix-ring-over-a-ring, tensor-product-of-algebras, base-change-of-an-algebra, quaternion, matrix-rings-over-division-rings, tensor-product-of-commutative-algebras]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074B, brauer.tex:208–243; Lemma 074C, brauer.tex:245–257; Lemma 074F, brauer.tex:320–335; Lemma 074G, brauer.tex:337–345; Lemma 074H, brauer.tex:347–356"
    checked: original
    note: "출처는 항의 수가 가장 적은 텐서를 잡아 단순성을 증명하고, 양쪽 아이디얼의 꼴과 텐서곱, 스칼라 확대를 차례로 얻는다. (3)의 증명은 같은 방법이다. Lemma 074G 는 중심 단순 대수 둘의 텐서곱이 중심 단순 대수라는 것으로, (4)의 (iii)에 해당한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Basic examples, p.4; Corollary 3.10, Corollary 3.11, Remark 3.12, p.8"
    checked: original
    note: "출처의 대수는 유한 기저를 갖는 것이다. Remark 3.12 는 바탕 체보다 큰 유한 확대체 K 에서 K ⊗ K 가 단순하지 않다는 것이고, 반례 '단순 대수끼리의 텐서곱은 단순하지 않을 수 있다'는 그 가운데 K = ℂ 인 경우를 계산한 것이다. 둘째 확인 질문에서 0 이 되는 곱의 한 인수도 Remark 3.12 의 원소 x ⊗ 1 − 1 ⊗ x 와 같은 꼴이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/Algebra/Central/Defs.lean:67; Mathlib/Algebra/Central/TensorProduct.lean:41, :51, :63, :68, :75, :81; Mathlib/Algebra/Central/Matrix.lean:20, :30"
    checked: original
    note: "출처는 중심이 바탕 환뿐이라는 조건(central)을 단순성, 유한차원과 떼어 따로 정의하고, 텐서곱과 행렬환의 중심을 다룬다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Example 2.14 의 2번, p.27"
    checked: original
    note: "출처는 위삼각행렬의 대수의 근기가 대각성분이 0 인 위삼각행렬 전체라는 것을 적는다. 반례 '중심이 바탕 체뿐이어도 단순환이 아닐 수 있다'와 같은 대상이다. 그 반례의 양쪽 아이디얼은 n = 2 일 때의 이 근기이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]라 하자. $k$-대수와 부분대수, 중심 $Z(A)$와 $k \subseteq Z(A)$로 보는 약속, 반대환 $A^{\mathrm{op}}$, 양쪽 아이디얼은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 단순환과 단순 대수는 [[simple-ring|단순환]], 나눗셈대수는 [[division-ring|나눗셈환]], 행렬환은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다. 대수의 텐서곱 $A \otimes_k B$와 부분공간의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]], 스칼라 확대 $A_K$는 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 것이다.

**중심 단순 대수.** $k$-대수 $A$가 $k$ 위의 **중심 단순 대수**(central simple algebra)인 것은 정확히 $A$가 $k$ 위에서 유한차원이고, 단순환이며, $Z(A) = k$일 때이다. $k$ 위의 중심 단순 대수이면서 나눗셈환인 것을 $k$ 위의 **중심 나눗셈대수**(central division algebra)라 한다.

다음이 성립한다.

1. (모양)
   - (i) $k$-대수 $A$가 중심 단순 대수인 것은 정확히 자연수 $n$과 $k$ 위의 중심 나눗셈대수 $D$가 있어 $k$-대수로서 $A \cong M_{n \times n}(D)$일 때이다.
   - (ii) (i)의 $n$은 하나로 정해지고, $D$는 $k$-대수의 동형을 빼면 하나로 정해진다. $\dim_k A = n^2 \dim_k D$이다.
2. (예와 물려받기)
   - (i) 중심 단순 대수와 동형인 $k$-대수는 중심 단순 대수이다.
   - (ii) $k$ 위의 유한차원 나눗셈대수 $D$가 중심 나눗셈대수인 것은 정확히 $Z(D) = k$일 때이다. $n$이 자연수이면 $M_{n \times n}(k)$는 $k$ 위의 중심 단순 대수이다. [[quaternion|사원수]] 전체 $\mathbf{H}$는 $\mathbb{R}$ 위의 중심 나눗셈대수이다.
   - (iii) $n$이 자연수이고 $A$가 $k$-대수이면, $A$가 중심 단순 대수인 것, $A^{\mathrm{op}}$가 중심 단순 대수인 것, $M_{n \times n}(A)$가 중심 단순 대수인 것은 서로 같다.
   - (iv) $A$가 $k$ 위의 유한차원 단순 대수이면 $Z(A)$는 체이고, $A$는 포함 함수를 구조 사상으로 하여 $Z(A)$ 위의 중심 단순 대수이다.
   - (v) 가환환인 $k$ 위의 중심 단순 대수는 $k$뿐이다.
3. (텐서곱의 양쪽 아이디얼) $A$가 $k$ 위의 중심 단순 대수이고 $B$가 $k$-대수라 하자. $B$는 유한차원이 아니어도 된다. $B$의 양쪽 아이디얼 $I$를 $A \otimes_k I$로 보내는 함수는 $B$의 양쪽 아이디얼 전체에서 $A \otimes_k B$의 양쪽 아이디얼 전체로의 전단사이다. 그 역함수는 $\mathfrak{a}$를 $\{b \in B : 1 \otimes b \in \mathfrak{a}\}$로 보낸다.
4. (텐서곱과 스칼라 확대) $A$가 $k$ 위의 중심 단순 대수라 하자.
   - (i) $B$가 단순 $k$-대수이면 $A \otimes_k B$는 단순 $k$-대수이다. $B$는 유한차원이 아니어도 된다.
   - (ii) $B$가 유한차원 $k$-대수이면 $b$를 $1 \otimes b$로 보내는 함수는 $k$-대수의 동형사상 $Z(B) \to Z(A \otimes_k B)$이다.
   - (iii) $B$도 $k$ 위의 중심 단순 대수이면 $A \otimes_k B$는 $k$ 위의 중심 단순 대수이다.
   - (iv) $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 환 준동형이면 $A_K$는 $K$ 위의 중심 단순 대수이다.
:::

:::english
Let $k$ be a field. Conventions on $k$-algebras, subalgebras, the center $Z(A)$ with $k \subseteq Z(A)$, the opposite ring $A^{\mathrm{op}}$ and two-sided ideals are those of the entry on the center and the opposite ring. Simple rings and simple algebras, division algebras and matrix rings are those of the corresponding entries. The tensor product of algebras $A \otimes_k B$, tensor products of subspaces, and the base change $A_K$ are those of the two preceding entries.

**Central simple algebras.** A $k$-algebra $A$ is a **central simple algebra** over $k$ exactly when $A$ is finite-dimensional over $k$, is a simple ring, and satisfies $Z(A) = k$. A central simple algebra over $k$ that is a division ring is called a **central division algebra** over $k$.

The following hold.

1. (Structure)
   - (i) A $k$-algebra $A$ is a central simple algebra exactly when there are a natural number $n$ and a central division algebra $D$ over $k$ with $A \cong M_{n \times n}(D)$ as $k$-algebras.
   - (ii) In (i) the number $n$ is unique, and $D$ is unique up to isomorphism of $k$-algebras. We have $\dim_k A = n^2 \dim_k D$.
2. (Examples and inheritance)
   - (i) A $k$-algebra isomorphic to a central simple algebra is a central simple algebra.
   - (ii) A finite-dimensional division algebra $D$ over $k$ is a central division algebra exactly when $Z(D) = k$. For every natural number $n$ the algebra $M_{n \times n}(k)$ is a central simple algebra over $k$. The quaternions $\mathbf{H}$ form a central division algebra over $\mathbb{R}$.
   - (iii) If $n$ is a natural number and $A$ a $k$-algebra, then $A$ is a central simple algebra exactly when $A^{\mathrm{op}}$ is, and exactly when $M_{n \times n}(A)$ is.
   - (iv) If $A$ is a finite-dimensional simple algebra over $k$, then $Z(A)$ is a field, and $A$, with the inclusion as structure map, is a central simple algebra over $Z(A)$.
   - (v) The only central simple algebra over $k$ that is a commutative ring is $k$.
3. (Two-sided ideals of a tensor product) Let $A$ be a central simple algebra over $k$ and $B$ a $k$-algebra, not necessarily finite-dimensional. The map sending a two-sided ideal $I$ of $B$ to $A \otimes_k I$ is a bijection from the set of two-sided ideals of $B$ to the set of two-sided ideals of $A \otimes_k B$. Its inverse sends $\mathfrak{a}$ to $\{b \in B : 1 \otimes b \in \mathfrak{a}\}$.
4. (Tensor products and base change) Let $A$ be a central simple algebra over $k$.
   - (i) If $B$ is a simple $k$-algebra, not necessarily finite-dimensional, then $A \otimes_k B$ is a simple $k$-algebra.
   - (ii) If $B$ is a finite-dimensional $k$-algebra, the map sending $b$ to $1 \otimes b$ is an isomorphism of $k$-algebras $Z(B) \to Z(A \otimes_k B)$.
   - (iii) If $B$ is also a central simple algebra over $k$, then $A \otimes_k B$ is a central simple algebra over $k$.
   - (iv) If $K$ is a field and $\eta : k \to K$ a ring homomorphism with $\eta(1) = 1$, then $A_K$ is a central simple algebra over $K$.
:::

## 직관

유한차원 단순 대수는 나눗셈대수 위의 행렬대수입니다. 그래서 단순 대수를 모두 알려면 나눗셈대수를 알아야 합니다. 나눗셈대수의 중심은 체이므로, 중심을 바탕 체로 삼으면 "중심이 바탕 체뿐"이라는 조건을 언제나 만족시킬 수 있습니다. 중심 단순 대수라는 말은 단순 대수에서 바탕 체를 가장 크게 잡은 것입니다.

중심에 관한 조건은 텐서곱에서 힘을 냅니다. 단순 대수 둘의 텐서곱은 단순하지 않을 수 있습니다. 두 대수의 중심이 $k$보다 크면 그 중심끼리의 텐서곱에 영인자가 생길 수 있기 때문입니다. 한쪽의 중심이 $k$뿐이면 그런 일이 없습니다. $A \otimes_k B$의 양쪽 아이디얼은 모두 $B$에서 옵니다.

그래서 중심 단순 대수끼리는 텐서곱을 해도 중심 단순 대수입니다. 체를 확대해도 그렇습니다.

## 증명

:::idea
$A \otimes_k B$의 $0$이 아닌 양쪽 아이디얼에서 순수 텐서의 수가 가장 적은 원소를 고른다. $A$가 단순하므로 첫 항의 $A$ 쪽 성분을 $1$로 바꿀 수 있고, $a \otimes 1$과의 교환자를 만들면 첫 항이 사라진다. 항의 수가 가장 적었으므로 교환자는 $0$이고, 나머지 성분도 $A$의 중심에 속한다.
:::

:::hint
$w = 1 \otimes b_1 + a_2 \otimes b_2 + \cdots + a_m \otimes b_m$일 때 $(a \otimes 1)w - w(a \otimes 1)$에는 항이 많아야 $m - 1$개 있다.
:::

:::proof
**1의 증명.** (i) $A$가 중심 단순 대수이면 [[simple-ring|단순환]]의 (3)의 (i)에 의해 자연수 $n$과 $k$ 위의 유한차원 나눗셈대수 $D$가 있어 $A \cong M_{n \times n}(D)$이다. [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (1)의 (iv)에 의해 $M_{n \times n}(D)$의 중심은 $kI_n$이고, [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (3)에 의해 그것은 $\{zI_n : z \in Z(D)\}$이므로 $Z(D) = k$이다. 나눗셈환의 양쪽 아이디얼은 $\{0\}$과 자신뿐이므로([[division-ring|나눗셈환]]의 (6)) $D$는 중심 나눗셈대수이다. 거꾸로 $D$가 중심 나눗셈대수이면 나눗셈환 위의 행렬환의 (3)과 (5)에 의해 $M_{n \times n}(D)$는 유한차원이고 단순환이며 중심이 $kI_n$이다. 구조 사상이 $c$를 $cI_n$으로 보내므로 중심 단순 대수이고, 그것과 동형인 $A$도 그렇다.

(ii) 나눗셈환 위의 행렬환의 (6)과 (5)이다.

**2의 증명.** (i) $k$-대수의 동형사상은 차원과 양쪽 아이디얼을 보존하고, 중심을 중심으로 보낸다.

(ii) 나눗셈환은 단순환이므로 첫 문장이 나온다. $k$는 $k$ 위의 중심 나눗셈대수이므로 (1)의 (i)에 의해 $M_{n \times n}(k)$는 중심 단순 대수이다. $\mathbf{H}$는 나눗셈환의 (5)에 의해 $\mathbb{R}$ 위의 $4$차원 나눗셈대수이고 중심이 $\{t\mathbf{1} : t \in \mathbb{R}\}$이다.

(iii) $A$와 $A^{\mathrm{op}}$는 같은 벡터공간이고 환의 중심과 중심화, 반대환의 (3)의 (ii), (iii)에 의해 중심과 양쪽 아이디얼이 같다. $M_{n \times n}(A)$의 양쪽 아이디얼은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (ii)에 의해 $A$의 양쪽 아이디얼과 일대일로 대응하고, 중심은 그 항목의 (3)에 의해 $\{zI_n : z \in Z(A)\}$이다. $M_{n \times n}(A)$가 유한차원이면 그 부분공간 $\{aI_n : a \in A\}$도 유한차원이므로 $A$도 유한차원이고, 역은 그 항목의 (8)이다.

(iv) 단순환의 (4)에 의해 $Z(A)$는 체이다. $k \subseteq Z(A)$이므로 $k$ 위의 $A$의 기저는 $Z(A)$ 위에서도 $A$를 생성하고, $A$는 $Z(A)$ 위에서 유한차원이다. 단순환이라는 것과 중심은 바탕 체를 바꾸어도 그대로이다.

(v) $A$가 가환환이면 $A = Z(A) = k$이다. $k$는 (ii)에서 $n = 1$로 둔 것이므로 중심 단순 대수이다.

**3의 증명.** [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (4)의 (v)에 의해 $A \otimes_k I$는 양쪽 아이디얼이고 $\{b \in B : 1 \otimes b \in A \otimes_k I\} = I$이다. 따라서 이 함수는 단사이고, 전사라는 것과 역함수의 꼴을 보이려면 $A \otimes_k B$의 양쪽 아이디얼 $\mathfrak{a}$와 $I = \{b \in B : 1 \otimes b \in \mathfrak{a}\}$에 대하여 $\mathfrak{a} = A \otimes_k I$임을 보이면 된다. $\mathfrak{a}$가 부분공간이고 $(1 \otimes b')(1 \otimes b) = 1 \otimes b'b$이므로 $I$는 $B$의 양쪽 아이디얼이다.

**(가) $\mathfrak{a} \ne \{0\}$이면 $I \ne \{0\}$이다.** $0$이 아닌 $\mathfrak{a}$의 원소를 순수 텐서의 합으로 쓸 때 필요한 항의 수 가운데 가장 작은 것을 $m$이라 하고, $w = \sum_{i=1}^{m} x_i \otimes b_i \in \mathfrak{a}$가 그런 $0$이 아닌 원소라 하자. $m \ge 1$이다. $b_1, \dots, b_m$은 일차독립이다. 그렇지 않으면 어떤 $b_l$이 나머지의 일차결합이고, 그것을 넣어 정리하면 항이 $m - 1$개인 합이 되기 때문이다. 또 $x_1 \ne 0$이다. $A$가 단순환이므로 $x_1$을 품는 가장 작은 양쪽 아이디얼, 곧 $ux_1v$($u, v \in A$) 꼴의 원소의 유한 합 전체는 $A$이다. 그래서 $\sum_{l=1}^{r} u_lx_1v_l = 1$인 $u_l, v_l \in A$가 있다.
$$
\begin{aligned}
w' &= \sum_{l=1}^{r} (u_l \otimes 1)\,w\,(v_l \otimes 1) \\
&= 1 \otimes b_1 + \sum_{i=2}^{m} a_i \otimes b_i
\end{aligned}
$$
로 두자. 여기서 $a_i = \sum_l u_lx_iv_l$이다. $w' \in \mathfrak{a}$이다. $a \in A$이면
$$
\begin{aligned}
&(a \otimes 1)w' - w'(a \otimes 1) \\
&\quad = \sum_{i=2}^{m} (aa_i - a_ia) \otimes b_i
\end{aligned}
$$
는 $\mathfrak{a}$의 원소이고 항이 $m - 1$개이므로 $m$을 잡은 방법에 의해 $0$이다. $b_2, \dots, b_m$이 일차독립이므로 체 위의 대수의 텐서곱의 (1)의 (iv)에 의해 모든 $i \ge 2$에서 $aa_i = a_ia$이다. $a$는 아무 원소이므로 $a_i \in Z(A) = k$이다. 그러므로 $w' = 1 \otimes b$이고 $b = b_1 + a_2b_2 + \cdots + a_mb_m$이다. $b_1, \dots, b_m$이 일차독립이므로 $b \ne 0$이고, $b \in I$이다.

**(나) $\mathfrak{a} = A \otimes_k I$이다.** $b \in I$이면 $a \otimes b = (a \otimes 1)(1 \otimes b) \in \mathfrak{a}$이므로 $A \otimes_k I \subseteq \mathfrak{a}$이다. $I = B$이면 두 쪽이 모두 $A \otimes_k B$이다. $I \ne B$라 하고 $\pi : B \to B/I$를 표준 준동형, $\psi = i_A \otimes \pi : A \otimes_k B \to A \otimes_k (B/I)$라 하자. 체 위의 대수의 텐서곱의 (4)의 (v)에 의해 $\psi$는 전사이고 핵이 $A \otimes_k I$이다. $\psi$가 전사이므로 $\psi(\mathfrak{a})$는 양쪽 아이디얼이다. $\psi(\mathfrak{a}) \ne \{0\}$이라 하면 (가)를 $B/I$에 써서 $1 \otimes (b + I) \in \psi(\mathfrak{a})$이고 $b \notin I$인 $b \in B$를 얻는다. $\psi(w) = \psi(1 \otimes b)$인 $w \in \mathfrak{a}$를 잡으면 $1 \otimes b - w \in \operatorname{Ker} \psi = A \otimes_k I \subseteq \mathfrak{a}$이므로 $1 \otimes b \in \mathfrak{a}$이고 $b \in I$이다. 이것은 모순이다. 따라서 $\psi(\mathfrak{a}) = \{0\}$이고 $\mathfrak{a} \subseteq A \otimes_k I$이다.

**4의 증명.** (i) $B$의 양쪽 아이디얼은 $\{0\}$과 $B$뿐이므로 (3)에 의해 $A \otimes_k B$의 양쪽 아이디얼은 $\{0\}$과 $A \otimes_k B$뿐이다.

(ii) 체 위의 대수의 텐서곱의 (7)에 의해 $Z(A \otimes_k B) = Z(A) \otimes_k Z(B) = k \otimes_k Z(B)$이고, 이것은 $1 \otimes b$($b \in Z(B)$) 전체이다. 그 항목의 (2)의 (ii)에 의해 $b$를 $1 \otimes b$로 보내는 함수는 단사이다.

(iii) 차원은 $\dim_k A \cdot \dim_k B$로 유한하고, (i)에 의해 단순환이며, (ii)에 의해 중심은 $1 \otimes k = k(1 \otimes 1)$이다.

(iv) $\dim_K A_K = \dim_k A$는 유한하다. $K$를 $\eta$를 구조 사상으로 하는 $k$-대수로 보면 $K$는 체이므로 단순환이고, (i)과 체 위의 대수의 텐서곱의 (4)의 (ii)에 의해 $K \otimes_k A \cong A \otimes_k K$는 단순환이다. [[base-change-of-an-algebra|대수의 스칼라 확대]]의 (4)에 의해 $Z(A_K) = Z(A)_K = K \otimes_k k = K(1 \otimes 1)$이다.
:::

## 예시와 반례

:::example[실수 위의 중심 단순 대수]
$M_{n \times n}(\mathbb{R})$과 $M_{n \times n}(\mathbf{H})$는 (2)의 (ii)와 (1)의 (i)에 의해 $\mathbb{R}$ 위의 중심 단순 대수이고, 차원은 $n^2$과 $4n^2$입니다. $M_{2 \times 2}(\mathbb{R})$과 $\mathbf{H}$는 둘 다 $4$차원이지만 (1)의 (ii)에 의해 동형이 아닙니다. 앞의 것은 $n = 2$, $D = \mathbb{R}$이고 뒤의 것은 $n = 1$, $D = \mathbf{H}$입니다.
:::

:::example[(3)을 행렬대수에서 보기]
$A = M_{n \times n}(k)$이면 $A \otimes_k B \cong M_{n \times n}(B)$이고 $A \otimes_k I$는 성분이 모두 $I$에 속하는 행렬 전체로 갑니다. 그래서 (3)은 $M_{n \times n}(B)$의 양쪽 아이디얼이 $M_{n \times n}(I)$뿐이라는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (ii)가 됩니다. (3)은 행렬대수에서 알던 사실이 다른 중심 단순 대수에서도 성립한다는 것입니다.
:::

:::counterexample[단순 대수끼리의 텐서곱은 단순하지 않을 수 있다]
$\mathbb{C}$는 $\mathbb{R}$ 위의 $2$차원 단순 대수이지만 중심이 $\mathbb{C}$이므로 $\mathbb{R}$ 위의 중심 단순 대수가 아닙니다. [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (8)에 의해 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$이고, 이 환에는 $\mathbb{C} \times \{0\}$이라는 양쪽 아이디얼이 있으므로 단순환이 아닙니다. 한편 (4)의 (i)에 의해 $\mathbf{H} \otimes_{\mathbb{R}} \mathbb{C}$는 단순환입니다. 둘 가운데 하나만 중심 단순 대수이면 됩니다.
:::

:::counterexample[중심이 바탕 체뿐이어도 단순환이 아닐 수 있다]
성분이 $k$에 속하는 $2 \times 2$ 위삼각행렬 전체의 $k$-대수 $T$를 보겠습니다. $T$의 원소가 $E_{1,1}$과 교환하면 $(1, 2)$ 성분이 $0$이고, $E_{1,2}$와 교환하면 두 대각성분이 같습니다. 그래서 $Z(T) = kI_2$입니다. 그러나 $kE_{1,2}$는 $\{O\}$도 $T$도 아닌 양쪽 아이디얼입니다. 중심에 관한 조건과 단순성은 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$M_{2 \times 2}(\mathbb{C})$는 $\mathbb{R}$ 위의 중심 단순 대수인가?]
아닙니다. 단순환이고 $\mathbb{R}$ 위에서 $8$차원이지만 중심이 $\mathbb{C}I_2$이므로 $\mathbb{R}I_2$보다 큽니다. $\mathbb{C}$ 위에서는 중심 단순 대수입니다.
:::

:::check[$\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$의 양쪽 아이디얼은 몇 개인가? 이 대수는 나눗셈환인가?]
(4)의 (iii)에 의해 단순환이므로 양쪽 아이디얼은 둘뿐입니다. 나눗셈환은 아닙니다. $\mathbf{i} \otimes 1$과 $1 \otimes \mathbf{i}$는 교환하고 제곱이 둘 다 $-1$이므로 $(\mathbf{i} \otimes 1 - 1 \otimes \mathbf{i})(\mathbf{i} \otimes 1 + 1 \otimes \mathbf{i}) = 0$입니다. $\mathbf{1}$과 $\mathbf{i}$가 일차독립이므로 두 인수는 모두 $0$이 아닙니다.
:::
