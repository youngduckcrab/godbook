---
title: 몫 리 대수
title_en: Quotient Lie Algebra
aliases: [리 대수의 몫, 아이디얼로 나눈 리 대수, 리 대수의 표준 준동형, quotient of a Lie algebra by an ideal, factor Lie algebra, canonical homomorphism onto a quotient Lie algebra]
kind: definition
field: lie-groups
msc: ["17B05"]
level: undergrad
summary: 리 대수를 아이디얼로 나눈 몫공간에 [x + I, y + I] = [x, y] + I 로 괄호를 주어 몫 리 대수를 정의하고, 이 정의에 아이디얼이라는 조건이 꼭 필요하다는 것, 표준 준동형의 핵이 I 라는 것, 차원의 식, 몫이 가환인 것이 [L, L] ⊆ I 와 같다는 것을 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, submodule, module-homomorphism, quotient-module, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra]
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.1 Ideals and commutant 의 첫 문단, p.76, Lemma 15.4, Exercise 15.5, Example 15.6, p.77"
    checked: original
    note: "출처 15.1 의 첫 문단은 아이디얼로 나눈 몫이 리 대수의 구조를 갖는다고만 적는다. 이 항목은 괄호의 식을 정의로 적고, 잘 정해진다는 것과 세 조건을 (1)에서 확인했다. Lemma 15.4 가 (4)의 (ii)이고, 그 증명은 Exercise 15.5 로 독자에게 맡겨져 있어 이 항목은 증명을 적었다. 예 '대각합만 남기기' 의 아이디얼 sl_n 은 Example 15.6 이 [gl_n, gl_n] 이라고 적는 것이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.1 Non-associative algebras 의 보기 목록, p.2; 1.3 Solvable and semisimple Lie algebras 의 첫 문단, p.15, Example 1.3.2 의 (b), p.16, Lemma 1.3.5 의 (a)의 증명, p.17; 1.2 Matrix Lie algebras and derivations, Exercise 1.2.12, p.13"
    checked: original
    note: "출처 1.1 의 목록은 임의의 대수를 아이디얼로 나눈 몫의 곱을 이 항목의 정의와 같은 식으로 정하고, 잘 정해진다는 확인을 독자에게 맡긴다. 1.3 의 첫 문단은 대수 A 에서 A 를 A² 으로 나눈 몫의 곱이 모두 0 이라고 적는다. 리 대수에서는 (4)의 (ii)의 특별한 경우이다. 반례 '아이디얼이 아닌 부분공간으로 나누기' 는 Exercise 1.2.12 의 괄호의 표를 쓴다. Lemma 1.3.5 의 (a)의 증명이 (4)의 (i)의 계산을 두 부분공간이 같은 경우에 한다. 예 '위삼각행렬을 대각선만 남기고 보기' 의 두 리 대수는 Example 1.3.2 의 (b)에 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 리 괄호, 부분 리 대수, 리 대수의 아이디얼, 리 대수 준동형, 가환 리 대수, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다. $W$가 $L$의 부분공간이면 $W$는 $F$-가군 $L$의 부분가군이고([[submodule|부분가군]]의 (7)), 잉여류 $x + W$와 [[quotient-module|몫가군]] $L/W$, 표준 준동형 $\pi_W : L \to L/W$, $\pi_W(x) = x + W$가 있다. $L/W$는 $F$ 위의 벡터공간이고 $\pi_W$는 선형사상이다. 부분공간의 괄호 $[U, W]$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이다. $L$의 부분공간 $U$에 대하여 $\pi_W(U) = \{x + W : x \in U\}$이다.

**정의.** $I$가 리 대수 $L$의 아이디얼이라 하자. 벡터공간 $L/I$에
$$
[x + I, y + I] = [x, y] + I \qquad (x, y \in L)
$$
로 정한 괄호를 준 것을 $L$을 $I$로 나눈 **몫 리 대수**(quotient Lie algebra)라 하고 $L/I$로 쓴다. 이 정의가 잘 되었다는 것과 이것이 리 대수라는 것은 (1)이다.

다음이 성립한다. $I$는 $L$의 아이디얼이다.

1. (잘 정해짐)
   - (i) $x, x', y, y' \in L$이고 $x + I = x' + I$, $y + I = y' + I$이면 $[x, y] + I = [x', y'] + I$이다. 따라서 모든 $x, y \in L$에서 $(x + I, y + I)$에서의 값이 $[x, y] + I$인 함수 $L/I \times L/I \to L/I$가 정확히 하나 있다.
   - (ii) 이 함수를 리 괄호로 하여 $L/I$는 $F$ 위의 리 대수이다.
   - (iii) (가정이 필요하다) $W$가 $L$의 부분공간이고, 모든 $x, y \in L$에서 $(x + W, y + W)$에서의 값이 $[x, y] + W$인 함수 $L/W \times L/W \to L/W$가 있으면, $W$는 $L$의 아이디얼이다.
2. (표준 준동형)
   - (i) $\pi_I : L \to L/I$는 전사인 리 대수 준동형이고 $\operatorname{Ker} \pi_I = I$이다. 이것을 $L$에서 $L/I$로의 **표준 준동형**(canonical homomorphism)이라 한다.
   - (ii) $L$의 부분집합이 $L$의 아이디얼인 것은 정확히 그것이 $L$에서 어떤 리 대수로의 리 대수 준동형의 핵일 때이다.
   - (iii) $x \in L$이면 $\operatorname{ad}(x + I) \circ \pi_I = \pi_I \circ \operatorname{ad}(x)$이다. 왼쪽의 $\operatorname{ad}$는 $L/I$의 딸림 표현이고 오른쪽의 $\operatorname{ad}$는 $L$의 딸림 표현이다.
3. (크기)
   - (i) $L$이 유한차원이면 $L/I$도 유한차원이고 $\dim_F (L/I) = \dim_F L - \dim_F I$이다.
   - (ii) $L/L$은 원소가 하나뿐인 리 대수이고, $\pi_{\{0_L\}} : L \to L/\{0_L\}$은 리 대수의 동형사상이다.
4. (괄호와 가환)
   - (i) $U$, $W$가 $L$의 부분공간이면 $\pi_I(U)$와 $\pi_I(W)$는 $L/I$의 부분공간이고
     $$
     [\pi_I(U), \pi_I(W)] = \pi_I([U, W])
     $$
     이다.
   - (ii) $L/I$가 가환인 것은 정확히 $[L, L] \subseteq I$일 때이다. 특히 $L/[L, L]$은 가환이다. 따라서 $[L, L]$은 몫이 가환이 되는 아이디얼 가운데 가장 작다.
   - (iii) $L$이 유한차원이고 $[L, L] \ne L$이면, $[L, L] \subseteq W$이고 $\dim_F W = \dim_F L - 1$인 $L$의 아이디얼 $W$가 있다.
:::

:::english
Let $F$ be a field and let $L$ be a Lie algebra over $F$. Lie brackets, Lie subalgebras, ideals of a Lie algebra, Lie algebra homomorphisms, abelian Lie algebras and the adjoint representation $\operatorname{ad}$ are those of that entry. If $W$ is a subspace of $L$, then $W$ is a submodule of the $F$-module $L$ (by (7) of the entry on submodules), and we have the cosets $x + W$, the quotient module $L/W$ and the canonical homomorphism $\pi_W : L \to L/W$, $\pi_W(x) = x + W$. $L/W$ is a vector space over $F$ and $\pi_W$ is a linear map. The bracket $[U, W]$ of subspaces is that of the entry on operations on ideals, centralizers and normalizers. For a subspace $U$ of $L$ we have $\pi_W(U) = \{x + W : x \in U\}$.

**Definition.** Let $I$ be an ideal of the Lie algebra $L$. The vector space $L/I$ with the bracket defined by
$$
[x + I, y + I] = [x, y] + I \qquad (x, y \in L)
$$
is called the **quotient Lie algebra** of $L$ by $I$ and is written $L/I$. That this is well defined and that it is a Lie algebra is (1).

The following hold. $I$ is an ideal of $L$.

1. (Well defined)
   - (i) If $x, x', y, y' \in L$ and $x + I = x' + I$, $y + I = y' + I$, then $[x, y] + I = [x', y'] + I$. Hence there is exactly one function $L/I \times L/I \to L/I$ whose value at $(x + I, y + I)$ is $[x, y] + I$ for all $x, y \in L$.
   - (ii) With this function as Lie bracket, $L/I$ is a Lie algebra over $F$.
   - (iii) (The hypothesis is needed) If $W$ is a subspace of $L$ and there is a function $L/W \times L/W \to L/W$ whose value at $(x + W, y + W)$ is $[x, y] + W$ for all $x, y \in L$, then $W$ is an ideal of $L$.
2. (The canonical homomorphism)
   - (i) $\pi_I : L \to L/I$ is a surjective Lie algebra homomorphism and $\operatorname{Ker} \pi_I = I$. It is called the **canonical homomorphism** from $L$ to $L/I$.
   - (ii) A subset of $L$ is an ideal of $L$ exactly when it is the kernel of a Lie algebra homomorphism from $L$ to some Lie algebra.
   - (iii) If $x \in L$, then $\operatorname{ad}(x + I) \circ \pi_I = \pi_I \circ \operatorname{ad}(x)$. The $\operatorname{ad}$ on the left is the adjoint representation of $L/I$ and the $\operatorname{ad}$ on the right is that of $L$.
3. (Size)
   - (i) If $L$ is finite-dimensional, then so is $L/I$ and $\dim_F (L/I) = \dim_F L - \dim_F I$.
   - (ii) $L/L$ is a Lie algebra with only one element, and $\pi_{\{0_L\}} : L \to L/\{0_L\}$ is an isomorphism of Lie algebras.
4. (Brackets and commutativity)
   - (i) If $U$, $W$ are subspaces of $L$, then $\pi_I(U)$ and $\pi_I(W)$ are subspaces of $L/I$ and
     $$
     [\pi_I(U), \pi_I(W)] = \pi_I([U, W]).
     $$
   - (ii) $L/I$ is abelian exactly when $[L, L] \subseteq I$. In particular $L/[L, L]$ is abelian. Hence $[L, L]$ is the smallest among the ideals whose quotient is abelian.
   - (iii) If $L$ is finite-dimensional and $[L, L] \ne L$, then there is an ideal $W$ of $L$ with $[L, L] \subseteq W$ and $\dim_F W = \dim_F L - 1$.
:::

## 직관

몫 $L/I$는 $I$의 원소만큼의 차이를 무시하고 $L$을 보는 것입니다. 원소 $x$ 대신 묶음 $x + I$를 하나의 점으로 여깁니다. 묶음끼리 괄호를 취하려면 묶음에서 원소를 하나씩 꺼내 괄호를 취하고 그 결과가 든 묶음을 답으로 내놓습니다. 어느 원소를 꺼내도 답이 같아야 하는데, 꺼낸 원소를 $I$의 원소 $a$만큼 바꾸면 괄호는 $[a, y]$만큼 바뀝니다. 이 차이가 늘 $I$ 안에 있으려면 $I$가 아이디얼이어야 합니다. (1)의 (iii)은 그 조건을 피할 길이 없다는 말입니다.

사진의 해상도를 낮추는 일에 비유할 수 있습니다. 가까운 점들을 한 칸으로 묶으면 자잘한 무늬는 사라지고 큰 윤곽만 남습니다. $L/I$에서는 $I$ 안의 일이 모두 $0$이 되고, $I$ 바깥의 구조만 남습니다. 비유가 맞지 않는 곳은 묶는 방법입니다. 사진은 아무 칸으로나 묶을 수 있지만, 괄호가 살아남으려면 아이디얼로만 묶을 수 있습니다.

(4)의 (ii)는 가환이 아닌 정도를 재는 말로 읽을 수 있습니다. $[L, L]$에 든 것을 모두 $0$으로 만들면 괄호가 사라지고, 그보다 덜 지우면 $0$이 아닌 괄호가 남습니다.

## 성질의 증명

:::proof
**쓰는 사실.** "몫의 (n)"은 [[quotient-module|몫가군]]의 (n), "LA의 (n)"은 [[lie-algebra|리 대수]]의 (n), "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (n)이다. $L/W$가 벡터공간인 것은 몫의 (7)의 (i)이고, $F$-준동형은 [[module-homomorphism|가군 준동형]]의 (6)에 의해 선형사상이다.

**1의 증명.** (i) 몫의 (2)에 의해 $a = x - x'$과 $b = y - y'$은 $I$에 속한다. 괄호는 쌍선형이므로
$$
\begin{aligned}
[x, y] - [x', y'] &= [x' + a, y] - [x', y - b] \\
&= [a, y] + [x', b]
\end{aligned}
$$
이다. $I$는 아이디얼이므로 $[x', b] \in I$이고 $[a, y] \in I$이다(LA의 (5)의 (ii)). 다시 몫의 (2)에 의해 $[x, y] + I = [x', y'] + I$이다. 그래서 $L/I$의 두 원소마다 그것을 $x + I$, $y + I$로 쓰는 방법에 상관없이 값 $[x, y] + I$가 하나로 정해지고, $L/I$의 원소는 모두 이 꼴이므로 이런 함수는 하나뿐이다.

(ii) $\alpha \in F$이고 $x, x', y \in L$이면
$$
\begin{aligned}
&[(x + I) + (x' + I), y + I] \\
&= [x + x', y] + I \\
&= ([x, y] + I) + ([x', y] + I), \\
&[\alpha(x + I), y + I] = [\alpha x, y] + I \\
&= \alpha([x, y] + I)
\end{aligned}
$$
이다. 둘째 자리에서도 같다. $[x + I, x + I] = 0_L + I$는 $L/I$의 영벡터이다. 야코비 항등식의 왼쪽을 $x + I$, $y + I$, $z + I$로 계산하면 $L$에서 $x$, $y$, $z$로 계산한 것의 잉여류이므로 영벡터이다.

(iii) $x \in L$이고 $w \in W$라 하자. $w + W = 0_L + W$이므로 함수의 $(x + W, w + W)$에서의 값은 $[x, w] + W$이면서 $[x, 0_L] + W = 0_L + W$이다. 몫의 (2)에 의해 $[x, w] \in W$이다.

**2의 증명.** (i) 몫의 (3)에 의해 $\pi_I$는 전사 선형사상이고 핵은 $I$이다. $\pi_I([x, y]) = [x, y] + I = [\pi_I(x), \pi_I(y)]$이다. (ii) 아이디얼 $I$는 $\pi_I$의 핵이고, 준동형의 핵은 LA의 (7)의 (ii)에 의해 아이디얼이다. (iii) $y \in L$에서 두 쪽의 값은 모두 $[x, y] + I$이다.

**3의 증명.** (i) $x_1, \dots, x_n$이 $L$을 생성하면 $\pi_I(x_1), \dots, \pi_I(x_n)$이 $L/I$를 생성하므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)) $L/I$는 유한차원이다. $\pi_I$에 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)을 쓰면 $\dim_F I + \dim_F (L/I) = \dim_F L$이다. (ii) $L/L$은 몫의 (5)에 의해 영벡터만의 공간이다. $\pi_{\{0_L\}}$은 (2)의 (i)에 의해 핵이 $\{0_L\}$인 전사 준동형이므로 전단사이다.

**4의 증명.** (i) 부분공간의 선형사상에 의한 상은 부분공간이다(제한한 선형사상의 상이다). $\pi_I$는 선형이고 괄호를 보존하므로 유한 합 $\sum_{i} [u_i, w_i]$를 $\sum_{i} [\pi_I(u_i), \pi_I(w_i)]$로 보낸다. $u_i \in U$, $w_i \in W$를 모두 움직이면 왼쪽은 $[U, W]$의 원소 전체를, 오른쪽은 $[\pi_I(U), \pi_I(W)]$의 원소 전체를 움직인다. (ii) $L/I$가 가환인 것은 모든 $x, y \in L$에서 $[x, y] + I = I$, 곧 $[x, y] \in I$라는 것이고, 괄호의 (2)의 (i)에 의해 $[L, L] \subseteq I$와 같다. $[L, L]$은 괄호의 (2)의 (v)에 의해 아이디얼이므로 $I = [L, L]$로 둘 수 있다. (iii) $n = \dim_F L$, $d = \dim_F [L, L]$이라 하면 $d < n$이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)). 같은 항목의 (2)에 의해, 처음 $d$개가 $[L, L]$의 기저인 $L$의 기저 $b_1, \dots, b_n$이 있다. $W = \operatorname{span}_F(b_1, \dots, b_{n-1})$이라 하자. $d \le n - 1$이므로 $[L, L] \subseteq W$이고, 괄호의 (2)의 (vi)에 의해 $W$는 아이디얼이다. $b_1, \dots, b_{n-1}$은 일차독립이므로 $\dim_F W = n - 1$이다.
:::

## 예시와 반례

:::example[위삼각행렬을 대각선만 남기고 보기]
$2 \times 2$ 위삼각행렬 전체를 $L$이라 합시다. 행렬의 곱을 계산하면

$$
\begin{aligned}
&\Bigl[\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}, \begin{pmatrix} a' & b' \\ 0 & d' \end{pmatrix}\Bigr] \\
&= \begin{pmatrix} 0 & (a - d)b' - (a' - d')b \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$

입니다. 그래서 $L$은 리 대수이고, 오른쪽 위 성분만 있는 행렬 전체 $I$는 $L$의 아이디얼이며 $[L, L] = I$입니다. $L/I$에서는 두 위삼각행렬이 대각선이 같으면 같은 원소입니다. $L/I$는 가환이고 그 차원은 $3 - 1 = 2$입니다.
:::

:::example[대각합만 남기기]
$n$이 자연수일 때 $\mathfrak{sl}_n(F)$는 $\mathfrak{gl}_n(F)$의 아이디얼입니다([[lie-algebra|리 대수]]의 (6)). 두 행렬이 몫 $\mathfrak{gl}_n(F)/\mathfrak{sl}_n(F)$에서 같은 원소인 것은 차의 대각합이 $0$일 때, 곧 대각합이 같을 때입니다. 몫의 차원은 $1$이고, 원소 하나가 대각합의 값 하나와 짝을 이룹니다.
:::

:::counterexample[아이디얼이 아닌 부분공간으로 나누기]
$\mathfrak{sl}_2(\mathbb{C})$에서 $W = \operatorname{span}_{\mathbb{C}}(X)$로 나눈 벡터공간을 생각합시다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)의 $H$, $X$, $Y$). $X$와 $0$은 같은 잉여류에 있습니다. 그런데 $[X, Y] = H$이고 $[0, Y] = 0$이며, $H$는 $W$에 속하지 않으므로 두 답 $H + W$와 $0 + W$는 다릅니다. 어느 대표를 꺼내느냐에 따라 답이 달라져서 괄호가 정해지지 않습니다. $W$는 부분 리 대수이지만 그것으로는 모자랍니다.
:::

## 확인 질문

:::check[$L$이 가환이면 모든 부분공간 $W$에 대하여 $L/W$는 리 대수인가?]
그렇습니다. 가환이면 모든 부분공간이 아이디얼이므로 몫 리 대수가 있습니다. 괄호는 $[x + W, y + W] = 0_L + W$이므로 몫도 가환입니다.
:::

:::check[$L/I$가 가환이면 $L$도 가환인가?]
아닙니다. 위삼각행렬의 예에서 $L/I$는 가환이지만 $L$은 가환이 아닙니다. $I = L$로 두면 어떤 리 대수에서든 몫 $L/L$은 가환입니다. 몫이 가환이라는 것은 괄호가 모두 $I$ 안에 있다는 말일 뿐입니다.
:::
