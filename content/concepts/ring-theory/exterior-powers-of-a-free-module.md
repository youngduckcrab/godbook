---
title: 자유 가군의 외거듭제곱
title_en: Exterior Powers of a Free Module
aliases: [외거듭제곱의 기저, 최고 외거듭제곱, 자유 가군의 자기준동형의 행렬식, 외거듭제곱 사이 준동형의 행렬, exterior powers of a free module, top exterior power, determinant of an endomorphism, compound matrix]
kind: theorem
field: ring-theory
msc: ["15A75", "13C10", "15A15"]
level: undergrad
summary: "길이 n인 기저를 갖는 자유 가군의 k번째 외거듭제곱이, 번호를 커지는 순서로 k개 골라 만든 원소들을 기저로 갖는 자유 가군임을 증명한다. 준동형이 외거듭제곱 사이에 정하는 준동형의 행렬 성분은 k차 소행렬식이고, 가장 높은 외거듭제곱에서는 행렬식을 곱하는 것이 된다. 이로부터 자유 가군의 자기준동형의 행렬식이 기저에 상관없이 정해진다."
requires: [injective-surjective-bijective, subset-of-finite-set, number-of-subsets-of-given-size, increasing-listing-of-finite-set, binomial-coefficient, mathematical-induction, field, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, module, generated-submodule, module-homomorphism, module-of-homomorphisms, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, independence-and-basis-of-modules, free-module, matrix-of-homomorphism-of-free-modules, surjective-endomorphism-of-a-finitely-generated-module, minors-of-a-matrix, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, determinant-product-and-transpose-over-a-commutative-ring, cauchy-binet-over-a-commutative-ring, adjugate-over-a-commutative-ring, alternating-form, basis-of-alternating-forms, wedge-product, exterior-power-of-a-module, exterior-algebra]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "II장 5절 A little exterior algebra 의 The rank of a free module, p.40, Exterior powers of a module, p.41–42; II장 연습문제 Exercise 26, p.70"
    checked: original
    note: "출처는 유한 계수 자유 가군의 외거듭제곱의 기저가 (1)의 꼴이라는 것을 행렬식의 가장 간단한 이론에서 나온다고만 적고 증명하지 않는다. 외거듭제곱 사이 준동형의 행렬 성분이 k차 소행렬식이라는 (3)도 같은 자리에 있다. p.40 은 계수가 다른 두 자유 가군이 동형이 아니라는 것을 외거듭제곱으로 보일 수 있다고 적고, Exercise 26 은 외거듭제곱의 행렬식을 처음 행렬식의 거듭제곱으로 나타내는 문제이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/ExteriorPower/Basis.lean:44–99"
    checked: original
    note: "출처는 기저의 좌표함수로 외거듭제곱 위의 일차형식을 만들고, 고른 원소에서 그 값이 1, 다르게 고른 원소에서 0 임을 보여 일차독립을 얻는다. (1)의 증명이 같은 줄거리이고, 이 항목은 그 일차형식을 행렬식으로 직접 적는다. 출처는 순서가 있는 임의의 집합을 번호로 쓰는 기저를 다루고, 이 항목은 길이가 유한한 기저만 다룬다."
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 자유 가군의 예, algebra.tex:2204–2211; Lemma 00DN, algebra.tex:2230–2238"
    checked: original
    note: "유한 자유 가군의 외대수가 번호가 커지는 순서로 고른 기저 원소의 곱을 기저로 갖는다고 증명 없이 적는다. (1)의 기저를 차수마다 모은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자. 기저, 좌표벡터 $[x]_{\mathcal{B}}$, 표준기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 뜻이다. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, 기저에 관한 행렬 $[f]_{\mathcal{C}\mathcal{B}}$, $[f]_{\mathcal{B}}$와 $T_A$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것이다. 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이고, 번호의 집합으로 고른 부분행렬 $A[I, J]$와 약속 $\det A[\emptyset, \emptyset] = 1$은 [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]의 것이다. 외거듭제곱 $\bigwedge^k M$, $x_1 \wedge \cdots \wedge x_k$, 번호로 고른 원소 $x_I$, $\bigwedge^k \varphi$는 [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 것이다. $\mathscr{P}_k(X)$는 $X$의 [[number-of-subsets-of-given-size|원소가 k개인 부분집합]] 전체의 집합이고 $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.

아래에서 $k$, $l$, $n$은 $0$ 이상인 정수이고, $\mathcal{B} = b_1, \dots, b_n$은 길이 $n$인 $M$의 기저이다. $I \in \mathscr{P}_k(\{1, \dots, n\})$이고 $k \ge 1$이면 $I$의 크기순 나열 $i_1 < \cdots < i_k$에 대하여 $b_I = b_{i_1} \wedge \cdots \wedge b_{i_k}$이고, $b_\emptyset = 1 \in R = \bigwedge^0 M$이다.

다음이 성립한다.

1. (기저) $N = C(n, k)$이고 $h : \{1, \dots, N\} \to \mathscr{P}_k(\{1, \dots, n\})$이 [[injective-surjective-bijective|전단사]]이면, 열 $b_{h(1)}, \dots, b_{h(N)}$은 $\bigwedge^k M$의 기저이다. 따라서 $\bigwedge^k M$은 길이 $C(n, k)$인 기저를 갖는 자유 가군이다. $k > n$이면 $C(n, k) = 0$이고 $\bigwedge^k M$은 영가군이다.
2. (좌표) $k \ge 1$, $n \ge 1$이고 $x_1, \dots, x_k \in M$이라 하자. $j$번째 행이 $[x_j]_{\mathcal{B}}$인 행렬을 $X \in M_{k \times n}(R)$라 하면
   $$
   \begin{aligned}
   &x_1 \wedge \cdots \wedge x_k \\
   &\quad = \sum_{I} \det X[\{1, \dots, k\}, I]\; b_I
   \end{aligned}
   $$
   이다. 합은 $I \in \mathscr{P}_k(\{1, \dots, n\})$ 전체에 걸친다.
3. (준동형의 행렬) $m \ge 1$, $n \ge 1$이고 $\mathcal{C} = c_1, \dots, c_m$이 $R$-가군 $M'$의 기저, $\varphi : M \to M'$이 $R$-준동형이며 $A = [\varphi]_{\mathcal{C}\mathcal{B}} \in M_{m \times n}(R)$라 하자. 모든 $J \in \mathscr{P}_k(\{1, \dots, n\})$에서
   $$
   \begin{aligned}
   &\textstyle\bigwedge^k \varphi\,(b_J) \\
   &\quad = \sum_{I \in \mathscr{P}_k(\{1, \dots, m\})} \det A[I, J]\; c_I
   \end{aligned}
   $$
   이다. 곧 $k \le m$이고 $k \le n$일 때, (1)의 꼴의 두 기저에 관한 $\bigwedge^k \varphi$의 행렬의 성분은 $A$의 $k$차 소행렬식이다. 행은 $I$, 열은 $J$로 번호를 붙인다.
4. (가장 높은 외거듭제곱) $n \ge 1$이면 $\bigwedge^n M \cong R$이다. 더 자세히, $b_1 \wedge \cdots \wedge b_n$을 $1$로 보내는 동형사상 $\bigwedge^n M \to R$이 정확히 하나 있고, 그것은 모든 $x_1, \dots, x_n \in M$에서 $x_1 \wedge \cdots \wedge x_n$을 $\det X$로 보낸다. $X \in M_{n \times n}(R)$는 $j$번째 행이 $[x_j]_{\mathcal{B}}$인 행렬이고, $j$번째 열이 $[x_j]_{\mathcal{B}}$인 행렬을 써도 값은 같다.
5. (자기준동형의 행렬식) $n \ge 1$이고 $f : M \to M$이 $R$-준동형이라 하자. $M$의 기저의 길이는 모두 $n$이고, $\det [f]_{\mathcal{B}}$는 $M$의 기저 $\mathcal{B}$를 어떻게 잡아도 같다. 이 원소를 $f$의 **행렬식**(determinant)이라 하고 $\det f$로 쓴다. 영가군의 자기준동형에는 행렬식을 정의하지 않는다.
   - (i) 모든 $\omega \in \bigwedge^n M$에서 $\bigwedge^n f\,(\omega) = (\det f)\,\omega$이다. $c \in R$이고 모든 $\omega \in \bigwedge^n M$에서 $\bigwedge^n f\,(\omega) = c\,\omega$이면 $c = \det f$이다.
   - (ii) $g : M \to M$도 $R$-준동형이면 $\det(g \circ f) = \det g \cdot \det f$이고, $\det i_M = 1$이다. $r \in R$이면 $\det(rf) = r^n \det f$이다. $A \in M_{n \times n}(R)$이면 $\det T_A = \det A$이다.
   - (iii) $f$가 동형사상인 것은 정확히 $\det f$가 $R$의 [[field|가역원]]일 때이고, 그때 $\det(f^{-1}) = (\det f)^{-1}$이다.
   - (iv) $R$가 체이면 $\det f$는 [[determinant-over-a-field|체 위의 행렬식]]의 (6)의 선형사상의 행렬식과 같다.
6. (기저의 곱) $I \in \mathscr{P}_k(\{1, \dots, n\})$, $J \in \mathscr{P}_l(\{1, \dots, n\})$이고 $b_I \wedge b_J \in \bigwedge^{k+l} M$이 [[exterior-algebra|외대수]]의 (1)의 곱이라 하자. $I \cap J \ne \emptyset$이면 $b_I \wedge b_J = 0$이다. $I \cap J = \emptyset$이면
   $$
   b_I \wedge b_J = (-1)^{\operatorname{inv}(I, J)}\, b_{I \cup J}
   $$
   이다. $\operatorname{inv}(I, J)$는 [[wedge-product|쐐기곱]]의 역전의 수, 곧 $i \in I$, $j \in J$이고 $i > j$인 $(i, j)$의 개수이고, $(-1)^{\operatorname{inv}(I, J)}$는 $R$의 원소 $-1$의 거듭제곱이다.
7. (교대형식의 기저) $R = \mathbb{R}$, $M = \mathbb{R}^n$이고 $n \ge 1$이며 $\mathcal{B}$가 표준기저 $e_1, \dots, e_n$이라 하자. $I \in \mathscr{P}_k(\{1, \dots, n\})$마다 $\theta_I(e_I) = 1$이고 $J \ne I$이면 $\theta_I(e_J) = 0$인 $\mathbb{R}$-준동형 $\theta_I : \bigwedge^k \mathbb{R}^n \to \mathbb{R}$이 정확히 하나 있다. 교대 사상과 외거듭제곱의 (7)의 동형사상은 $\theta_I$를 [[basis-of-alternating-forms|교대형식의 기저]]의 $dx_I$로 보낸다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on modules and $M$ an $R$-module. Bases, coordinate vectors $[x]_{\mathcal{B}}$ and standard bases are those of the entry on independence and bases of modules, and free modules are as in the entry on free modules. $R$-homomorphisms, isomorphisms and the identity $i_M$ are those of the entry on module homomorphisms, and the matrices $[f]_{\mathcal{C}\mathcal{B}}$, $[f]_{\mathcal{B}}$ with respect to bases and $T_A$ are those of the entry on matrices of homomorphisms. Determinants are those of the entry on determinants over a commutative ring, and the submatrices $A[I, J]$ chosen by sets of indices, with the convention $\det A[\emptyset, \emptyset] = 1$, are those of the entry on the Cauchy–Binet formula. The exterior powers $\bigwedge^k M$, the elements $x_1 \wedge \cdots \wedge x_k$, the elements $x_I$ chosen by indices and $\bigwedge^k \varphi$ are those of the entry on alternating maps and exterior powers. $\mathscr{P}_k(X)$ is the set of all $k$-element subsets of $X$ and $C(n, k)$ is a binomial coefficient.

Below, $k$, $l$, $n$ are integers with $k, l, n \ge 0$, and $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$ of length $n$. If $I \in \mathscr{P}_k(\{1, \dots, n\})$ and $k \ge 1$, then $b_I = b_{i_1} \wedge \cdots \wedge b_{i_k}$ for the increasing listing $i_1 < \cdots < i_k$ of $I$, and $b_\emptyset = 1 \in R = \bigwedge^0 M$.

The following hold.

1. (Basis) If $N = C(n, k)$ and $h : \{1, \dots, N\} \to \mathscr{P}_k(\{1, \dots, n\})$ is a bijection, then the sequence $b_{h(1)}, \dots, b_{h(N)}$ is a basis of $\bigwedge^k M$. Hence $\bigwedge^k M$ is a free module with a basis of length $C(n, k)$. If $k > n$, then $C(n, k) = 0$ and $\bigwedge^k M$ is the zero module.
2. (Coordinates) Let $k \ge 1$, $n \ge 1$ and $x_1, \dots, x_k \in M$. If $X \in M_{k \times n}(R)$ is the matrix whose $j$th row is $[x_j]_{\mathcal{B}}$, then
   $$
   \begin{aligned}
   &x_1 \wedge \cdots \wedge x_k \\
   &\quad = \sum_{I} \det X[\{1, \dots, k\}, I]\; b_I.
   \end{aligned}
   $$
   The sum is over all $I \in \mathscr{P}_k(\{1, \dots, n\})$.
3. (The matrix of a homomorphism) Let $m \ge 1$, $n \ge 1$, let $\mathcal{C} = c_1, \dots, c_m$ be a basis of an $R$-module $M'$, let $\varphi : M \to M'$ be an $R$-homomorphism, and let $A = [\varphi]_{\mathcal{C}\mathcal{B}} \in M_{m \times n}(R)$. For every $J \in \mathscr{P}_k(\{1, \dots, n\})$,
   $$
   \begin{aligned}
   &\textstyle\bigwedge^k \varphi\,(b_J) \\
   &\quad = \sum_{I \in \mathscr{P}_k(\{1, \dots, m\})} \det A[I, J]\; c_I.
   \end{aligned}
   $$
   That is, when $k \le m$ and $k \le n$, the entries of the matrix of $\bigwedge^k \varphi$ with respect to two bases of the form in (1) are the minors of $A$ of order $k$. Rows are indexed by $I$ and columns by $J$.
4. (The top exterior power) If $n \ge 1$, then $\bigwedge^n M \cong R$. More precisely, there is exactly one isomorphism $\bigwedge^n M \to R$ sending $b_1 \wedge \cdots \wedge b_n$ to $1$, and it sends $x_1 \wedge \cdots \wedge x_n$ to $\det X$ for all $x_1, \dots, x_n \in M$. Here $X \in M_{n \times n}(R)$ is the matrix whose $j$th row is $[x_j]_{\mathcal{B}}$, and the value is the same if one uses the matrix whose $j$th column is $[x_j]_{\mathcal{B}}$.
5. (The determinant of an endomorphism) Let $n \ge 1$ and let $f : M \to M$ be an $R$-homomorphism. All bases of $M$ have length $n$, and $\det [f]_{\mathcal{B}}$ is the same for every basis $\mathcal{B}$ of $M$. This element is called the **determinant** of $f$ and written $\det f$. We do not define a determinant for endomorphisms of the zero module.
   - (i) For every $\omega \in \bigwedge^n M$ we have $\bigwedge^n f\,(\omega) = (\det f)\,\omega$. If $c \in R$ and $\bigwedge^n f\,(\omega) = c\,\omega$ for every $\omega \in \bigwedge^n M$, then $c = \det f$.
   - (ii) If $g : M \to M$ is also an $R$-homomorphism, then $\det(g \circ f) = \det g \cdot \det f$, and $\det i_M = 1$. If $r \in R$, then $\det(rf) = r^n \det f$. If $A \in M_{n \times n}(R)$, then $\det T_A = \det A$.
   - (iii) $f$ is an isomorphism exactly when $\det f$ is a unit of $R$, and then $\det(f^{-1}) = (\det f)^{-1}$.
   - (iv) If $R$ is a field, then $\det f$ is the determinant of a linear map in (6) of the entry on determinants over a field.
6. (Products of basis elements) Let $I \in \mathscr{P}_k(\{1, \dots, n\})$, $J \in \mathscr{P}_l(\{1, \dots, n\})$, and let $b_I \wedge b_J \in \bigwedge^{k+l} M$ be the product in (1) of the entry on exterior algebras. If $I \cap J \ne \emptyset$, then $b_I \wedge b_J = 0$. If $I \cap J = \emptyset$, then
   $$
   b_I \wedge b_J = (-1)^{\operatorname{inv}(I, J)}\, b_{I \cup J}.
   $$
   Here $\operatorname{inv}(I, J)$ is the number of inversions of the entry on wedge products, that is, the number of $(i, j)$ with $i \in I$, $j \in J$ and $i > j$, and $(-1)^{\operatorname{inv}(I, J)}$ is a power of the element $-1$ of $R$.
7. (The basis of alternating forms) Let $R = \mathbb{R}$, $M = \mathbb{R}^n$, $n \ge 1$, and let $\mathcal{B}$ be the standard basis $e_1, \dots, e_n$. For each $I \in \mathscr{P}_k(\{1, \dots, n\})$ there is exactly one $\mathbb{R}$-homomorphism $\theta_I : \bigwedge^k \mathbb{R}^n \to \mathbb{R}$ with $\theta_I(e_I) = 1$ and $\theta_I(e_J) = 0$ for $J \ne I$. The isomorphism in (7) of the entry on alternating maps and exterior powers sends $\theta_I$ to the form $dx_I$ of the entry on the basis of alternating forms.
:::

## 직관

원소 $n$개로 생성되는 가군의 $k$번째 외거듭제곱은 번호를 $k$개 고른 $b_I$들로 생성됩니다. 여기까지는 어느 가군에서나 같습니다. 자유 가군에서 새로 나오는 것은 이 생성원들 사이에 관계가 없다는 점입니다. 관계가 없음을 보이려면 $b_I$ 하나에서만 $1$이고 나머지에서는 $0$인 준동형을 만들면 됩니다.

그런 준동형은 행렬식이 줍니다. $x_1, \dots, x_k$의 좌표를 행으로 쌓은 $k \times n$ 행렬에서 $I$번째 열들만 남기면 정사각행렬이 됩니다. 그 행렬식은 두 행이 같으면 $0$이므로 외거듭제곱에서 나가는 준동형이 됩니다. 말하자면 $k$차원 도형의 그림자를 $I$ 방향의 좌표평면에 비추어 그 부호 있는 크기를 재는 것입니다. $b_J$의 그림자는 $J = I$일 때에만 납작하지 않습니다.

이렇게 보면 $k$차 소행렬식은 외거듭제곱의 좌표입니다. 행렬 $A$에서 소행렬식을 하나씩 고르는 대신, 모든 $k$차 소행렬식을 늘어놓은 행렬을 준동형 $\bigwedge^k T_A$의 행렬로 볼 수 있습니다. 곱 $AB$의 소행렬식이 $A$와 $B$의 소행렬식의 곱의 합이라는 코시–비네 공식은 $\bigwedge^k(T_A \circ T_B) = \bigwedge^k T_A \circ \bigwedge^k T_B$를 행렬로 쓴 것입니다.

$k = n$이면 고를 수 있는 번호의 집합이 하나뿐이므로 $\bigwedge^n M$은 $R$와 동형입니다. $R$에서 $R$로의 준동형은 원소 하나를 곱하는 것이고, 자기준동형 $f$가 $\bigwedge^n M$에서 곱하는 원소가 $\det f$입니다. 이 설명에는 기저가 나오지 않습니다. 그래서 행렬식이 기저에 상관없다는 것을 따로 계산하지 않아도 됩니다. $\bigwedge^n(R^n) \cong R$이라는 사실만이라면 [[exterior-powers-of-sums-and-quotients|직합과 몫의 외거듭제곱]]의 (5)에서 아이디얼을 모두 $\{0\}$으로 두어도 나옵니다. (4)는 그 동형사상의 값이 행렬식이라는 것까지 말합니다.

미분형식에서 본 $dx_I$도 같은 자리에 있습니다. $dx_I$는 $\bigwedge^k \mathbb{R}^n$의 기저 $e_I$에 대한 좌표를 읽는 함수입니다.

## 증명

:::idea
$b_I$들이 생성한다는 것은 알고 있다. $k$개의 원소의 좌표에서 $I$번째 열만 남긴 행렬식이 교대 사상이므로 $\bigwedge^k M$에서 $R$로의 준동형 $\theta_I$를 주고, 이 준동형이 $b_I$의 계수를 읽는다. 나머지는 이 계수를 읽는 계산이다.
:::

:::hint
$\gamma_I(x_1, \dots, x_k) = \det X[\{1, \dots, k\}, I]$로 두고, $x_1, \dots, x_k$가 $b_J$를 이루는 기저의 원소들일 때 이 행렬에 영행이 있는지 살펴보라.
:::

:::hint
(5)에서는 $[f]_{\mathcal{B}}$의 행렬식이 $\bigwedge^n f$가 곱하는 원소임을 먼저 보인다. $\bigwedge^n f$에는 기저가 쓰이지 않는다.
:::

:::hint
(6)에서는 $I$의 가장 큰 원소 $i_k$를 $J$의 원소들 사이의 제자리로 옮긴다. 이웃한 자리를 몇 번 맞바꾸는가?
:::

:::proof
교대 사상과 외거듭제곱을 "외거듭제곱 항목"이라 부른다. $\sum_I$는 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

**계수를 읽는 준동형.** $1 \le k \le n$이고 $I \in \mathscr{P}_k(\{1, \dots, n\})$이라 하자. $x \in M^k$에 대하여, $j$번째 행이 $[x_j]_{\mathcal{B}}$인 $X \in M_{k \times n}(R)$를 잡고
$$
\gamma_I(x_1, \dots, x_k) = \det X[\{1, \dots, k\}, I]
$$
로 둔다. $X[\{1, \dots, k\}, I]$의 $j$번째 행은 $[x_j]_{\mathcal{B}}$에서 번호가 $I$에 속하는 성분만 남긴 것이다. 좌표벡터는 $x_j$에 대해 덧셈과 스칼라배를 지키고(가군의 일차독립과 기저의 (3)), 행렬식은 [[determinant-function-over-a-commutative-ring|행렬식 함수]]의 조건 (i)을 만족하므로(그 항목의 (4)) $\gamma_I$는 $k$자리 선형사상이다. $p \ne q$이고 $x_p = x_q$이면 이 행렬의 $p$번째 행과 $q$번째 행이 같으므로 값이 $0$이다. 따라서 $\gamma_I : M^k \to R$는 교대 사상이고, 외거듭제곱 항목의 (2)의 (ii)에 의해 모든 $x \in M^k$에서
$$
\theta_I(x_1 \wedge \cdots \wedge x_k) = \gamma_I(x_1, \dots, x_k)
$$
인 $R$-준동형 $\theta_I : \bigwedge^k M \to R$가 있다.

$J \in \mathscr{P}_k(\{1, \dots, n\})$의 크기순 나열을 $j_1 < \cdots < j_k$, $I$의 것을 $i_1 < \cdots < i_k$라 하자. $[b_{j_p}]_{\mathcal{B}} = e_{j_p}$이므로 $\theta_I(b_J)$는, $(p, q)$ 성분이 $j_p = i_q$이면 $1$이고 아니면 $0$인 $k \times k$ 행렬의 행렬식이다. $J = I$이면 이 행렬은 $I_k$이고 $\theta_I(b_I) = 1$이다. $J \ne I$이면 두 집합의 원소의 개수가 같으므로 $J \subseteq I$일 수 없다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). $j_p \notin I$인 $p$를 잡으면 $p$번째 행의 성분이 모두 $0$이므로 $\theta_I(b_J) = 0$이다.

**(1)의 증명.** $|\mathscr{P}_k(\{1, \dots, n\})| = C(n, k)$이다(원소의 개수가 정해진 부분집합의 개수의 (1)).

$k = 0$이면 $\mathscr{P}_0(\{1, \dots, n\}) = \{\emptyset\}$이고 $b_\emptyset = 1$은 $\bigwedge^0 M = R$의 기저이다(가군의 일차독립과 기저의 (4)의 (ii)). $k > n$이면 고른 집합이 없으므로 $N = 0$이고, 외거듭제곱 항목의 (3)의 (ii)에 의해 $\bigwedge^k M$은 영가군이므로 빈 열이 기저이다. $n = 0$이고 $k \ge 1$인 경우도 여기에 든다.

$1 \le k \le n$이라 하자. 외거듭제곱 항목의 (3)의 (ii)에 의해 열 $b_{h(1)}, \dots, b_{h(N)}$은 $\bigwedge^k M$을 생성한다. $\sum_{q=1}^{N} r_q b_{h(q)} = 0$이라 하고 $p \in \{1, \dots, N\}$에 대하여 양쪽에 $\theta_{h(p)}$를 쓰면, $q \ne p$일 때 $h(q) \ne h(p)$이므로 $r_p = 0$이다. 따라서 이 열은 일차독립이다.

**(2)의 증명.** $k > n$이면 왼쪽은 영가군의 원소이고 오른쪽은 빈 합이다. $k \le n$이면 (1)에 의해 $x_1 \wedge \cdots \wedge x_k = \sum_J r_J b_J$인 $r_J \in R$가 있다. 양쪽에 $\theta_I$를 쓰면 $r_I = \gamma_I(x_1, \dots, x_k) = \det X[\{1, \dots, k\}, I]$이다.

**(3)의 증명.** $k = 0$이면 $\bigwedge^0 \varphi$는 $R$의 항등함수이고 $b_\emptyset = c_\emptyset = 1$, $\det A[\emptyset, \emptyset] = 1$이다. $k \ge 1$이고 $J$의 크기순 나열이 $j_1 < \cdots < j_k$라 하자($k > n$이면 그런 $J$가 없다).
$$
\textstyle\bigwedge^k \varphi\,(b_J) = \varphi(b_{j_1}) \wedge \cdots \wedge \varphi(b_{j_k})
$$
이고 $[\varphi(b_{j_q})]_{\mathcal{C}}$는 $A$의 $j_q$번째 열이다. $M'$과 $\mathcal{C}$에 (2)를 쓸 때의 행렬을 $X \in M_{k \times m}(R)$라 하면 $X$의 $(q, i)$ 성분은 $a_{i, j_q}$이다. 따라서 $I \in \mathscr{P}_k(\{1, \dots, m\})$에 대하여 $X[\{1, \dots, k\}, I]$는 $A[I, J]$의 전치이고, [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4)에 의해 두 행렬식은 같다. $k \le m$, $k \le n$이면 $A[I, J]$는 $A$의 $k$차 부분행렬이고, 마지막 문장은 기저에 관한 행렬의 정의이다.

**(4)의 증명.** $\mathscr{P}_n(\{1, \dots, n\})$의 원소는 $\{1, \dots, n\}$ 하나이므로, (1)에 의해 길이 $1$인 열 $b_1 \wedge \cdots \wedge b_n$은 $\bigwedge^n M$의 기저이다. 자유 가군과 기저의 보편 성질의 (2)에 의해 이 원소를 $1$로 보내는 $R$-준동형 $\bigwedge^n M \to R$은 정확히 하나 있고, $1$은 $R$의 기저이므로 그것은 동형사상이다. (2)에서 $k = n$으로 두면 $X[\{1, \dots, n\}, \{1, \dots, n\}] = X$이므로 $x_1 \wedge \cdots \wedge x_n = (\det X)\, b_1 \wedge \cdots \wedge b_n$이고, 그 상은 $\det X$이다. $j$번째 열이 $[x_j]_{\mathcal{B}}$인 행렬은 $X^T$이고 $\det X^T = \det X$이다.

**(5)의 증명.** [[surjective-endomorphism-of-a-finitely-generated-module|유한생성 가군의 전사 자기준동형]]의 (3)에 의해 $M$의 기저의 길이는 모두 $n$이다. $\mathcal{B}$가 $M$의 기저이고 $\beta = b_1 \wedge \cdots \wedge b_n$이라 하자. (3)에서 $M' = M$, $\mathcal{C} = \mathcal{B}$, $k = n$으로 두면 $\bigwedge^n f\,(\beta) = \det [f]_{\mathcal{B}} \cdot \beta$이다. (4)에 의해 $\bigwedge^n M$의 모든 원소는 $r\beta$ 꼴이므로, 모든 $\omega \in \bigwedge^n M$에서
$$
\textstyle\bigwedge^n f\,(\omega) = \det [f]_{\mathcal{B}} \cdot \omega
$$
이다. 한편 $c, c' \in R$이고 모든 $\omega$에서 $\bigwedge^n f\,(\omega) = c\,\omega = c'\omega$이면 $(c - c')\beta = 0$이고, 길이 $1$인 열 $\beta$는 일차독립이므로 $c = c'$이다. $\mathcal{B}'$도 $M$의 기저이면 $\det [f]_{\mathcal{B}}$와 $\det [f]_{\mathcal{B}'}$이 모두 이 성질을 가지므로 둘은 같다. 이로써 $\det f$가 정해지고 (i)도 보였다.

(ii) $\omega \in \bigwedge^n M$이라 하자. 외거듭제곱 항목의 (4)의 (i)과 이 항목의 (i)에 의해
$$
\begin{aligned}
&\textstyle\bigwedge^n (g \circ f)\,(\omega) \\
&\quad = \textstyle\bigwedge^n g\,\bigl(\bigwedge^n f\,(\omega)\bigr) \\
&\quad = \det g \cdot \det f \cdot \omega
\end{aligned}
$$
이고, $\bigwedge^n i_M\,(\omega) = \omega$, $\bigwedge^n (rf)\,(\omega) = r^n \det f \cdot \omega$이다. (i)의 둘째 문장에서 세 등식을 얻는다. 표준기저에 관한 $T_A$의 행렬은 $A$이므로(자유 가군 사이 준동형의 행렬의 (4)의 (ii)) $\det T_A = \det A$이다.

(iii) 자유 가군 사이 준동형의 행렬의 (5)에 의해 $f$가 동형사상인 것은 정확히 $[f]_{\mathcal{B}}$가 가역일 때이고, [[adjugate-over-a-commutative-ring|가환환 위의 수반행렬]]의 (3)에 의해 이것은 정확히 $\det [f]_{\mathcal{B}} = \det f$가 $R$의 가역원일 때이다. 그때 (ii)에 의해 $\det(f^{-1}) \det f = \det i_M = 1$이다.

(iv) 자유 가군 사이 준동형의 행렬의 (8)에 의해 $[f]_{\mathcal{B}}$는 체 위의 행렬과 같은 행렬이고, 체 위의 행렬식의 (6)도 그 행렬식으로 $\det f$를 정한다.

**(6)의 증명.** $k = 0$이면 $I = \emptyset$이고 외대수의 (1)의 (ii)에 의해 $1 \wedge b_J = b_J$이며 $\operatorname{inv}(\emptyset, J) = 0$이다. $l = 0$일 때도 같다. $k, l \ge 1$이라 하고 $I$, $J$의 크기순 나열을 $i_1 < \cdots < i_k$, $j_1 < \cdots < j_l$이라 하자. 외대수의 (1)의 (i)에 의해
$$
\begin{aligned}
b_I \wedge b_J ={} &b_{i_1} \wedge \cdots \wedge b_{i_k} \\
&\wedge b_{j_1} \wedge \cdots \wedge b_{j_l}
\end{aligned}
$$
이다. $I \cap J \ne \emptyset$이면 서로 다른 두 자리에 같은 원소가 있으므로 $0$이다(외거듭제곱 항목의 (2)의 (i)).

$I \cap J = \emptyset$이라 하고 $k$에 대한 [[mathematical-induction|귀납법]]으로 모든 $l$과 $J$에서 보인다. $k = 0$은 보였다. $k \ge 1$이고, $I$의 자리에 원소가 $k - 1$개인 집합을 두면 모든 $l$과 $J$에서 성립한다고 하자. $l = 0$인 경우도 보였으므로 $l \ge 1$이라 하자. $I' = I - \{i_k\}$, $J' = J \cup \{i_k\}$로 두고, $j < i_k$인 $j \in J$의 개수를 $t$라 하자. 그런 $j$는 $j_1, \dots, j_t$이다. 위의 식에서 $b_{i_k}$를 바로 오른쪽의 항과 $t$번 차례로 맞바꾸면 $b_{i_k}$는 $b_{j_t}$ 바로 뒤로 가고, 뒤쪽의 $l + 1$개는 $J'$의 크기순 나열이 된다. 한 번 맞바꿀 때마다 부호가 바뀌므로(외거듭제곱 항목의 (1)의 (ii)와 (2)의 (i))
$$
b_I \wedge b_J = (-1)^t\, b_{I'} \wedge b_{J'}
$$
이다. $I'$의 원소는 모두 $i_k$보다 작으므로 $\operatorname{inv}(I', J') = \operatorname{inv}(I', J)$이고, $\operatorname{inv}(I, J) = \operatorname{inv}(I', J) + t$이다. $I' \cap J' = \emptyset$이고 $I' \cup J' = I \cup J$이므로 귀납 가정에 의해 $b_{I'} \wedge b_{J'} = (-1)^{\operatorname{inv}(I', J)}\, b_{I \cup J}$이다. 따라서 $k$에서도 성립한다.

**(7)의 증명.** (1)에 의해 $e_J$들은 $\bigwedge^k \mathbb{R}^n$의 기저를 이루므로 $\theta_I$는 정확히 하나 있다(자유 가군과 기저의 보편 성질의 (2)). $k = 0$이면 $\theta_\emptyset(1) = 1$이고 $dx_\emptyset = 1$이다. $k \ge 1$이면 $I$가 있으므로 $k \le n$이고, $\theta_I$는 증명의 첫 부분에서 만든 준동형이다. $v_1, \dots, v_k \in \mathbb{R}^n$에 대하여 $\theta_I(v_1 \wedge \cdots \wedge v_k)$는 $(p, q)$ 성분이 $v_p$의 $i_q$번째 값인 행렬의 행렬식이고, $dx_I(v_1, \dots, v_k)$는 그 전치행렬의 행렬식이다. 두 값은 같다. 실수에서 두 행렬식의 뜻이 같다는 것은 가환환 위의 행렬식의 (5)이다.
:::

## 예시와 반례

:::example[ℤ³의 두 번째 외거듭제곱]
$M = \mathbb{Z}^3$이고
$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{pmatrix}
$$
이라 합시다. $\bigwedge^2 M$의 기저를 $e_{\{1,2\}}, e_{\{1,3\}}, e_{\{2,3\}}$의 순서로 놓습니다. (3)에 의해 $\bigwedge^2 T_A$의 행렬은 $2$차 소행렬식을 모은
$$
\begin{pmatrix} 1 & 3 & 6 \\ -4 & 1 & 2 \\ -2 & -6 & 1 \end{pmatrix}
$$
입니다. 첫째 열은 $A$의 첫 두 열로 만든 $(1, 0, 2) \wedge (2, 1, 0) = e_{\{1,2\}} - 4e_{\{1,3\}} - 2e_{\{2,3\}}$의 좌표입니다. $\bigwedge^3 T_A$는 $\det A = 13$을 곱하는 것이고, 위의 $3 \times 3$ 행렬의 행렬식은 $169 = 13^2$입니다.
:::

:::example[영인자가 있을 때]
$R = \mathbb{Z}_6$이고 $f : R^2 \to R^2$를 $f(x, y) = (2x, 3y)$로 정합시다. $\det f = 6 = 0$이므로 $\bigwedge^2 f$는 영 준동형입니다. 그러나 $f(1, 0) = (2, 0)$, $f(0, 1) = (0, 3)$이므로 $f$는 영 준동형이 아니고, $f(e_1)$과 $f(e_2)$는 둘 다 $0$이 아닙니다. $f(e_1) \wedge f(e_2) = 6\, e_1 \wedge e_2 = 0$입니다.
:::

:::counterexample[ℤ₂ ⊕ ℤ₂ 에서는 x₁ ∧ x₂ 가 기저가 아니다]
$\mathbb{Z}$-가군 $M = \mathbb{Z}_2 \oplus \mathbb{Z}_2$는 $x_1 = (1, 0)$, $x_2 = (0, 1)$로 생성됩니다. $\bigwedge^2 M$은 $x_1 \wedge x_2$ 하나로 생성되지만 $2(x_1 \wedge x_2) = (2x_1) \wedge x_2 = 0$이므로 길이 $1$인 열 $x_1 \wedge x_2$는 $\mathbb{Z}$ 위에서 일차독립이 아닙니다. (1)에서 $b_1, \dots, b_n$이 기저라는 가정이 쓰이는 곳은 좌표벡터로 $\gamma_I$를 정하는 데입니다.
:::

:::counterexample[정의역과 공역에 다른 기저를 쓰면 행렬식이 달라진다]
$\mathbb{Z}^2$의 항등함수를 정의역에서는 $e_1, e_2$, 공역에서는 $e_2, e_1$이라는 기저로 나타내면 행렬은 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 행렬식은 $-1$입니다. (5)의 $\det f$는 양쪽에 같은 기저를 쓴 행렬의 행렬식입니다. 서로 다른 두 자유 가군 사이의 준동형 $M \to M'$에는 양쪽에 같은 기저를 쓴다는 말이 뜻을 갖지 않으므로 이 방법으로 행렬식을 정할 수 없습니다.
:::

## 확인 질문

:::check[e₂ ∧ e₄ 와 e₁ ∧ e₃ 을 이 순서로 곱하면 부호는 무엇인가요?]
**답.** $I = \{2, 4\}$, $J = \{1, 3\}$이고 $i > j$인 $(i, j)$는 $(2, 1)$, $(4, 1)$, $(4, 3)$ 셋입니다. (6)에 의해 $e_I \wedge e_J = (-1)^3 e_{\{1,2,3,4\}} = -e_1 \wedge e_2 \wedge e_3 \wedge e_4$입니다. 순서를 바꾸면 역전이 $(3, 2)$ 하나이므로 $e_J \wedge e_I$도 같은 원소입니다. 두 차수가 모두 짝수일 때 순서를 바꾸어도 된다는 외대수의 (2)의 (i)과 맞습니다.
:::

:::check[외거듭제곱으로 Rᵐ ≅ Rⁿ 이면 m = n 임을 보일 수 있나요?]
**답.** 있습니다. $m < n$이고 $R^m \cong R^n$이라 하면 외거듭제곱 항목의 (4)의 (i)에 의해 $\bigwedge^n(R^m) \cong \bigwedge^n(R^n)$입니다. (1)에 의해 왼쪽은 영가군이고 오른쪽은 $R$와 동형입니다. $R$에서 $1 \ne 0$이므로 모순입니다. $m > n$이면 역할을 바꿉니다.
:::

:::check[det f 가 가역원이 아니면 f 는 단사가 아닌가요?]
**답.** 아닙니다. $\mathbb{Z}$에서 $f(x) = 2x$이면 $\det f = 2$는 가역원이 아니지만 $f$는 단사입니다. (5)의 (iii)은 동형사상인지를 판정합니다. 이 $f$는 전사가 아니므로 동형사상이 아닙니다.
:::
