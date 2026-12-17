---
title: 유한집합 위의 자유 가군
title_en: The Free Module on a Finite Set
aliases: [R^X, 한 점의 함수, 유한집합 위의 함수의 가군, 영으로 넓히기, free module on a finite set, free R-module with basis X, extension by zero]
kind: proposition
field: ring-theory
msc: ["13C10"]
level: undergrad
summary: 단위원을 갖는 가환환 R 와 유한집합 X 에서, X 에서 R 로의 함수 전체 R^X 가 점마다의 연산으로 R-가군이고, 한 점에서 1 이고 나머지에서 0 인 함수 e_x 들이 그 기저를 이룬다는 것을 보인다. X 위의 아무 함수의 값을 e_x 에 주는 R-준동형이 하나뿐이라는 보편 성질, 전단사로 옮기기, 부분집합에서 영으로 넓히기와 제한, Rⁿ 과 체 위의 함수 공간과의 일치를 함께 진술한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, recursion-theorem, group, group-homomorphism, number-groups, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, ring, ring-examples, field, matrix-over-a-ring, module, modules-vector-spaces-and-abelian-groups, module-homomorphism, independence-and-basis-of-modules, free-module, function-space-on-a-finite-set, real-function-space]
proof: full
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.10, p.55; Definition 4.1.11 과 Theorem 4.1.3, p.56"
    checked: original
    note: "출처는 p-사슬을 방향을 준 p-단체에서 정수로 가는 함수로서 반대 방향에서 부호가 바뀌는 것으로 정의하고(Definition 4.1.10), 기본 사슬(Definition 4.1.11)을 두어 Theorem 4.1.3 에서 'Cp (K) is a free abelian group. The basis is obtained by orienting each p-simplex and using the corresponding elementary chains.' 라고 진술한다. 증명은 적지 않는다. 이 항목은 정수 대신 단위원을 갖는 가환환 R 에서, 방향을 따지지 않는 유한집합 X 위의 함수 전체로 같은 꼴의 기저를 증명한다. R = ℤ, X = K^{(p)} 인 경우가 출처의 사슬군과 같은 꼴이다."
  - ref: mishra-simplicial-homology
    loc: "Group of Oriented p-chains 절, Theorem (thm:CpK-is-free) 과 그 증명, 5HomologyGroups.tex:586–617; Definition 'Elementary Chain', :621–632; Lemma 'Computing Bases of Chain Groups via Elementary Chains', :706–777; Corollary 'Universal Mapping Property of Chain Group', :786–790"
    checked: original
    note: "출처의 정리(586–588)는 p-사슬군이 자유 아벨군이고 방향을 준 p-단체 전체가 그 기저라고 진술하고, 증명(590–617)에서 τ = σ 일 때 1, 그 밖에서 0 인 함수 δ_σ 가 일차독립이고 모든 사슬을 Σ c(σ)δ_σ 로 쓴다는 것을 보인다. (3)의 f = Σ f(x)e_x 는 그 증명의 식과 같은 꼴이다. 바로 뒤의 Definition 'Elementary Chain'(621–632)은 반대 방향의 단체에서 값이 −1 인 함수를 기본 사슬로 정의한다. Corollary 'Universal Mapping Property of Chain Group'(786–790)은 방향을 준 p-단체에서 아벨군 G 로 가는 함수가 f(−σ) = −f(σ) 를 만족하면 C_p(K) → G 인 준동형으로 하나뿐으로 넓혀진다고 진술하고 증명은 적지 않는다. (5)는 같은 꼴의 보편 성질을 R-가군 값에서 증명한다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:39–45"
    checked: original
    note: "출처는 단위원을 갖는 가환환 R 를 고정하고(39), 경계 사상을 k-단체에서 정한 뒤 k-사슬의 R-가군 C_k(Δ; R) 로의 'unique R-linear extension' 으로 경계 연산자를 정한다(43–45). 이 항목의 (5)가 그런 연장이 하나뿐이라는 것의 근거이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다(따라서 $0 \ne 1$이다). $R$-가군, 스칼라배, 영원 $0_M$, $-x$와 $R$ 자신을 $R$-가군으로 보는 것은 [[module|가군]]의 것이고, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, 일차독립과 기저, 좌표는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군]]의 것이다. 유한집합 위의 합 $\sum_{x \in X}$와 나열(전단사 $h : \{1, \dots, |X|\} \to X$)은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, $R$-가군의 덧셈군에서 그 합을 쓴다. 함수의 제한 $f|_Y$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다.

**함수의 가군.** $X$가 [[set|집합]]이면 $X$에서 $R$로의 [[function|함수]] 전체의 집합을 $R^X$로 쓴다($X = \emptyset$이면 $R^X$는 빈 함수 하나만을 원소로 갖는다). $f, g \in R^X$와 $r \in R$에 대하여 $f + g$와 $rf$는 모든 $x \in X$에서
$$
\begin{aligned}
(f + g)(x) &= f(x) + g(x), \\
(rf)(x) &= r f(x)
\end{aligned}
$$
인 $X$에서 $R$로의 함수이다(이런 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이고, 함수의 같음에 의해 하나뿐이다).

**한 점의 함수.** $X$가 집합이고 $a \in X$이면, $a$에서 값이 $1$이고 $a$와 다른 모든 점에서 값이 $0$인 함수를 $e_a \in R^X$로 쓴다. 같은 $a$라도 $X$가 다르면 $e_a$는 다른 함수이므로, 헷갈릴 때는 "$R^X$의 $e_a$"라고 밝힌다.

**영으로 넓히기와 제한.** $Y \subseteq X$이면, $f \in R^Y$에 대하여 $x \in Y$에서 $f(x)$, $x \in X - Y$에서 $0$을 값으로 갖는 함수 $X \to R$를 $j_{Y,X}(f)$로 쓰고, 이렇게 정한 함수 $j_{Y,X} : R^Y \to R^X$를 $Y$에서 $X$로 **영으로 넓히기**(extension by zero)라 한다. 또 $f \in R^X$에서의 값이 제한 $f|_Y$인 함수 $R^X \to R^Y$를 **제한**이라 한다.

다음이 성립한다.

1. (가군) $X$가 집합이면 이 두 연산으로 $R^X$는 $R$-가군이다. 영원은 모든 값이 $0$인 함수이고, $f$의 덧셈의 역원 $-f$는 $x$에서의 값이 $-f(x)$인 함수이다. $f = g$인 것은 정확히 모든 $x \in X$에서 $f(x) = g(x)$일 때이다. $X = \emptyset$이면 $R^X$는 영가군이다.
2. (한 점에서의 값) $X$가 집합이고 $a \in X$이면, $f \in R^X$에서의 값이 $f(a)$인 함수 $R^X \to R$는 $R$-준동형이다. 따라서 $Y$가 유한집합이고 $u : Y \to R^X$가 함수이면 $\bigl(\sum_{y \in Y} u(y)\bigr)(a) = \sum_{y \in Y} u(y)(a)$이다. 오른쪽은 $R$에서의 합이다.
3. (한 점의 함수로 쓰기) $X$가 유한집합이고 $f \in R^X$이면
   $$
   f = \sum_{x \in X} f(x)\,e_x
   $$
   이다. 오른쪽은 $x$에서의 값이 $f(x)e_x$인 함수 $X \to R^X$의 합이다. 거꾸로 $c \in R^X$이고 $\sum_{x \in X} c(x)\,e_x = f$이면 $c = f$이다. 특히 $a, b \in X$이고 $a \ne b$이면 $e_a \ne e_b$이다.
4. (기저) $X$가 유한집합이고 $n = |X|$이며 $h$가 $X$의 나열이면, 길이 $n$인 열 $e_{h(1)}, \dots, e_{h(n)}$은 $R^X$의 기저이고, $f \in R^X$의 이 기저에 관한 좌표벡터는 $k$번째 성분이 $f(h(k))$인 $R^n$의 원소이다. 따라서 $R^X$는 자유 가군이다. $X = \emptyset$이면 길이 $0$인 열이 $R^X$의 기저이다.
5. (보편 성질) $X$가 유한집합이고 $M$이 $R$-가군이며 $w : X \to M$이 함수이면, 모든 $x \in X$에서 $T(e_x) = w(x)$인 $R$-준동형 $T : R^X \to M$이 정확히 하나 있고, 그것은 모든 $f \in R^X$에서
   $$
   T(f) = \sum_{x \in X} f(x)\,w(x)
   $$
   인 함수이다. 특히 두 $R$-준동형 $S, T : R^X \to M$이 모든 $x \in X$에서 $S(e_x) = T(e_x)$이면 $S = T$이다.
6. (전단사로 옮기기) $X$, $Y$가 유한집합이고 $\varphi : Y \to X$가 전단사이면, $f \in R^X$에서의 값이 $f \circ \varphi$인 함수 $R^X \to R^Y$는 동형사상이고, 모든 $x \in X$에서 $R^X$의 $e_x$를 $R^Y$의 $e_{\varphi^{-1}(x)}$로 보낸다.
7. (부분집합) $Z \subseteq Y \subseteq X$이고 $X$가 유한집합이라 하자.
   - (i) $j_{Y,X}$는 단사인 $R$-준동형이고, 모든 $y \in Y$에서 $R^Y$의 $e_y$를 $R^X$의 $e_y$로 보낸다. 그 상은 $X - Y$의 모든 점에서 값이 $0$인 $f \in R^X$ 전체이다.
   - (ii) 제한 $R^X \to R^Y$는 전사인 $R$-준동형이고, $x \in Y$이면 $R^X$의 $e_x$를 $R^Y$의 $e_x$로, $x \in X - Y$이면 $R^X$의 $e_x$를 $0$으로 보낸다. 모든 $f \in R^Y$에서 $j_{Y,X}(f)|_Y = f$이다.
   - (iii) $j_{Y,X} \circ j_{Z,Y} = j_{Z,X}$이고, $j_{X,X}$는 항등함수이다.
8. (다른 정의와의 일치)
   - (i) $n$이 자연수이고 $X = \{1, \dots, n\}$이면 $R^X$와 그 두 연산은 [[matrix-over-a-ring|가환환 위의 행렬]]의 $R^n$과 그 두 연산과 같고, $k \in X$에서 $e_k$는 그 항목의 $e_k$와 같다.
   - (ii) $R$가 [[field|체]] $F$이면 $R^X$와 그 두 연산, $e_a$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 $F^X$와 그 두 연산, $e_a$와 같다. $R = \mathbb{R}$이면 이것은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 $\mathbb{R}^X$와 그 두 연산과 같다.
9. (가군 값의 합과 스칼라) $X$가 유한집합이고 $M$이 $R$-가군이라 하자. $g : X \to M$이고 $r \in R$이면 $r \sum_{x \in X} g(x) = \sum_{x \in X} r\,g(x)$이다. $c : X \to R$이고 $m \in M$이면 $\bigl(\sum_{x \in X} c(x)\bigr) m = \sum_{x \in X} c(x)\,m$이다. 왼쪽의 합은 $R$에서의 합이다.

$R = \mathbb{Z}$([[ring-examples|환의 예]]의 (1))이면 $\mathbb{Z}^X$는 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 덧셈군 $(\mathbb{Z}^X, +)$를 $\mathbb{Z}$-가군으로 본 것과 같다.
:::

:::english
$R$ is a commutative ring with unity in the sense of the entry on modules (so $0 \ne 1$). $R$-modules, scalar multiplication, the zero $0_M$, $-x$ and $R$ regarded as an $R$-module are as in that entry; $R$-homomorphisms, isomorphisms and $\cong$ are as in the entry on module homomorphisms; linear independence, bases and coordinates are as in the entry on independence and bases of modules; free modules are as in the entry on free modules. Sums over a finite set $\sum_{x \in X}$ and listings (bijections $h : \{1, \dots, |X|\} \to X$) are as in the entry on sums over a finite set with values in an abelian group, used in the additive group of an $R$-module. The restriction $f|_Y$ of a function is as in the entry on adding or removing an element.

**The module of functions.** For a set $X$, the set of all functions from $X$ to $R$ is written $R^X$ (if $X = \emptyset$, then $R^X$ has the empty function as its only element). For $f, g \in R^X$ and $r \in R$, $f + g$ and $rf$ are the functions $X \to R$ with
$$
\begin{aligned}
(f + g)(x) &= f(x) + g(x), \\
(rf)(x) &= r f(x)
\end{aligned}
$$
for all $x \in X$.

**Point functions.** For a set $X$ and $a \in X$, the function with value $1$ at $a$ and value $0$ at every other point is written $e_a \in R^X$. For the same $a$ but a different $X$, $e_a$ is a different function, so when confusion is possible we say "$e_a$ of $R^X$".

**Extension by zero and restriction.** If $Y \subseteq X$, then for $f \in R^Y$ the function $X \to R$ with value $f(x)$ at $x \in Y$ and $0$ at $x \in X - Y$ is written $j_{Y,X}(f)$, and the function $j_{Y,X} : R^Y \to R^X$ so defined is called **extension by zero** from $Y$ to $X$. The function $R^X \to R^Y$ whose value at $f \in R^X$ is the restriction $f|_Y$ is called **restriction**.

The following hold.

1. (Module) For a set $X$, $R^X$ is an $R$-module with these two operations. The zero is the function all of whose values are $0$, and the additive inverse $-f$ of $f$ is the function with value $-f(x)$ at $x$. $f = g$ exactly when $f(x) = g(x)$ for all $x \in X$. If $X = \emptyset$, then $R^X$ is the zero module.
2. (Value at a point) For a set $X$ and $a \in X$, the function $R^X \to R$ with value $f(a)$ at $f \in R^X$ is an $R$-homomorphism. Hence if $Y$ is a finite set and $u : Y \to R^X$ is a function, then $\bigl(\sum_{y \in Y} u(y)\bigr)(a) = \sum_{y \in Y} u(y)(a)$, where the right-hand side is a sum in $R$.
3. (Writing with point functions) If $X$ is a finite set and $f \in R^X$, then
   $$
   f = \sum_{x \in X} f(x)\,e_x,
   $$
   the sum of the function $X \to R^X$ with value $f(x)e_x$ at $x$. Conversely, if $c \in R^X$ and $\sum_{x \in X} c(x)\,e_x = f$, then $c = f$. In particular, if $a, b \in X$ and $a \ne b$, then $e_a \ne e_b$.
4. (Basis) If $X$ is a finite set, $n = |X|$ and $h$ is a listing of $X$, then the sequence $e_{h(1)}, \dots, e_{h(n)}$ of length $n$ is a basis of $R^X$, and the coordinate vector of $f \in R^X$ with respect to this basis is the element of $R^n$ whose $k$-th entry is $f(h(k))$. Hence $R^X$ is a free module. If $X = \emptyset$, the sequence of length $0$ is a basis of $R^X$.
5. (Universal property) If $X$ is a finite set, $M$ is an $R$-module and $w : X \to M$ is a function, then there is exactly one $R$-homomorphism $T : R^X \to M$ with $T(e_x) = w(x)$ for all $x \in X$, namely the function with
   $$
   T(f) = \sum_{x \in X} f(x)\,w(x)
   $$
   for all $f \in R^X$. In particular, if two $R$-homomorphisms $S, T : R^X \to M$ satisfy $S(e_x) = T(e_x)$ for all $x \in X$, then $S = T$.
6. (Transport along a bijection) If $X$ and $Y$ are finite sets and $\varphi : Y \to X$ is a bijection, then the function $R^X \to R^Y$ with value $f \circ \varphi$ at $f \in R^X$ is an isomorphism, and it sends $e_x$ of $R^X$ to $e_{\varphi^{-1}(x)}$ of $R^Y$ for all $x \in X$.
7. (Subsets) Let $Z \subseteq Y \subseteq X$ with $X$ a finite set.
   - (i) $j_{Y,X}$ is an injective $R$-homomorphism and sends $e_y$ of $R^Y$ to $e_y$ of $R^X$ for all $y \in Y$. Its image is the set of all $f \in R^X$ with value $0$ at every point of $X - Y$.
   - (ii) Restriction $R^X \to R^Y$ is a surjective $R$-homomorphism; it sends $e_x$ of $R^X$ to $e_x$ of $R^Y$ if $x \in Y$, and to $0$ if $x \in X - Y$. For all $f \in R^Y$, $j_{Y,X}(f)|_Y = f$.
   - (iii) $j_{Y,X} \circ j_{Z,Y} = j_{Z,X}$, and $j_{X,X}$ is the identity function.
8. (Agreement with other definitions)
   - (i) If $n$ is a natural number and $X = \{1, \dots, n\}$, then $R^X$ with its two operations is $R^n$ with its two operations as in the entry on matrices over a ring, and $e_k$ for $k \in X$ is the $e_k$ of that entry.
   - (ii) If $R$ is a field $F$, then $R^X$ with its two operations and $e_a$ are the $F^X$ with its two operations and $e_a$ of the entry on the function space on a finite set. If $R = \mathbb{R}$, this is $\mathbb{R}^X$ with its two operations as in the entry on the space of real-valued functions and $\mathbb{R}^n$.
9. (Sums and scalars in a module) Let $X$ be a finite set and $M$ an $R$-module. If $g : X \to M$ and $r \in R$, then $r \sum_{x \in X} g(x) = \sum_{x \in X} r\,g(x)$. If $c : X \to R$ and $m \in M$, then $\bigl(\sum_{x \in X} c(x)\bigr) m = \sum_{x \in X} c(x)\,m$, where the sum on the left is a sum in $R$.

For $R = \mathbb{Z}$, the module $\mathbb{Z}^X$ is, by the entry on modules, vector spaces and abelian groups, the additive group $(\mathbb{Z}^X, +)$ regarded as a $\mathbb{Z}$-module.
:::

## 직관

$R^X$의 원소는 $X$의 점마다 $R$의 원소 하나를 적어 둔 표입니다. 두 표는 칸마다 더하고, 스칼라는 모든 칸에 곱합니다. $e_x$는 $x$의 칸에만 $1$을 적고 나머지 칸을 모두 $0$으로 둔 표이고, 아무 표나 "칸 $x$의 값 $\times$ $e_x$"를 모두 더한 것으로 정확히 한 가지로 쓰입니다((3)). 이것이 $e_x$들이 기저라는 말입니다((4)).

$X = \{1, \dots, n\}$이면 이 표는 성분이 $n$개인 열 $(x_1, \dots, x_n)$이고, $R^X$는 $R^n$ 그 자체입니다((8)의 (i)). $X$를 번호가 아닌 아무 유한집합으로 두면, 단체들의 집합 위에 이 가군을 만들 때 단체에 번호를 미리 매기지 않아도 됩니다. 기저 $e_{h(1)}, \dots, e_{h(n)}$은 나열 $h$를 하나 정해야 열이 되지만, 합 $\sum_{x \in X}$는 나열에 따라 달라지지 않으므로 (3)과 (5)의 식에는 나열이 나타나지 않습니다.

(5)는 준동형을 정할 때 $e_x$의 상만 정하면 된다는 것입니다. 이 값들은 아무렇게나 줄 수 있고 서로 맞출 조건이 없습니다. 이것이 기저가 생성원과 다른 점입니다. 생성원만 있을 때는 [[free-module|자유 가군]]의 (3)처럼 "두 준동형이 같다"까지만 말할 수 있고, 아무 값에서 준동형이 있다는 것은 일차독립이 있어야 나옵니다. (7)은 $Y \subseteq X$일 때 $R^Y$를 $X - Y$에서 값이 $0$인 표로 보아 $R^X$ 안에 넣는 방법이고, 넣은 뒤에도 $e_y$는 $e_y$입니다.

## 증명

:::idea
(1), (2)는 점마다의 계산이다. (3)은 양변을 한 점에서 계산하면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 한 항만 남는다는 것이다. (4)는 (3)을 나열 $h$로 적은 것이고, (5)는 (3)의 식에 준동형을 씌운 것이다. (6), (7)은 점마다의 계산과 (3)이다.
:::

:::hint
(3)에서 $\bigl(\sum_{x \in X} f(x)e_x\bigr)(a)$를 (2)로 계산하면 $\sum_{x \in X} f(x)e_x(a)$이고, $x \ne a$인 항은 모두 $0$입니다.
:::

:::hint
(4)에서 $\sum_{k=1}^{n} r_k e_{h(k)}$는 나열 $h$에 대한 합의 정의에 의해 $x$에서의 값이 $r_{h^{-1}(x)} e_x$인 함수의 $X$ 위의 합과 같습니다. 그러면 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 (3)을 쓰면 됩니다.
:::

:::hint
(5)의 유일성은 $S(f) = S\bigl(\sum_{x \in X} f(x)e_x\bigr)$에 아벨군 값의 유한집합 위의 합의 (5)의 (i)을 쓰는 것입니다.
:::

:::proof
아래에서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 "유한 합 항목"으로, [[module|가군]]의 스칼라배의 조건 (i)–(iv)와 (1), (2)를 "가군의 (i)" 등으로 줄여 부른다.

**(1)의 증명.** 함수의 같음에 의해 $f = g$인 것은 정확히 모든 $x$에서 $f(x) = g(x)$일 때이다. 덧셈의 결합법칙과 교환법칙은 모든 $x$에서 $\bigl((f + g) + k\bigr)(x) = (f(x) + g(x)) + k(x) = f(x) + (g(x) + k(x)) = \bigl(f + (g + k)\bigr)(x)$이고 $(f + g)(x) = (g + f)(x)$인 것에서 나온다. 모든 값이 $0$인 함수 $0$에 대하여 $(f + 0)(x) = f(x) + 0 = f(x)$이고, $x$에서의 값이 $-f(x)$인 함수 $-f$에 대하여 $(f + (-f))(x) = 0$이다. 따라서 $(R^X, +)$는 아벨군이다. 스칼라배의 조건도 점마다 $R$의 계산으로 확인된다. $r(sf)(x) = r(s f(x)) = (rs)f(x)$, $((r + s)f)(x) = (r + s)f(x) = rf(x) + sf(x)$, $(r(f + g))(x) = r(f(x) + g(x)) = rf(x) + rg(x)$, $(1f)(x) = 1f(x) = f(x)$이므로 (i)–(iv)가 성립한다. $X = \emptyset$이면 $R^X$의 원소는 빈 함수 하나뿐이므로 원소가 하나인 $R$-가군, 곧 영가군이다.

**(2)의 증명.** $a$에서의 값을 주는 함수를 $\mathrm{ev}_a$라 하자. $\mathrm{ev}_a(f + g) = f(a) + g(a)$이고 $\mathrm{ev}_a(rf) = rf(a)$이므로 $\mathrm{ev}_a$는 $R$-준동형이고, [[module-homomorphism|가군 준동형]]의 (1)에 의해 덧셈군 사이의 [[group-homomorphism|군 준동형]]이다. 따라서 유한 합 항목의 (5)의 (i)에 의해 $\mathrm{ev}_a\bigl(\sum_{y \in Y} u(y)\bigr) = \sum_{y \in Y} \mathrm{ev}_a(u(y))$이고, 이것이 주장이다.

**(3)의 증명.** $a \in X$를 아무것이나 잡는다. (2)에 의해
$$
\Bigl(\sum_{x \in X} f(x)e_x\Bigr)(a) = \sum_{x \in X} f(x)\,e_x(a)
$$
이다. $x \ne a$이면 $e_x(a) = 0$이므로 $f(x)e_x(a) = 0$이고, $x = a$이면 $f(a)e_a(a) = f(a) \cdot 1 = f(a)$이다. 유한 합 항목의 (4)의 (iv)에 의해 오른쪽은 $f(a)$이다. 모든 $a$에서 값이 같으므로 (1)에 의해 $\sum_{x \in X} f(x)e_x = f$이다.

거꾸로 $\sum_{x \in X} c(x)e_x = f$이면, 방금의 계산을 $c$에 쓰면 왼쪽은 $c$이므로 $c = f$이다. 마지막으로 $a \ne b$이면 $e_a(a) = 1$, $e_b(a) = 0$이고 $1 \ne 0$이므로 $e_a \ne e_b$이다.

**(4)의 증명.** $r \in R^n$이라 하자. $h$는 전단사이므로 [[inverse-function|역함수]] $h^{-1} : X \to \{1, \dots, n\}$이 있고, 함수 $c = r \circ h^{-1} \in R^X$는 모든 $k$에서 $c(h(k)) = r_k$를 만족한다. 유한 합 항목의 합의 정의(나열 $h$에 대한 합)에 의해
$$
\begin{aligned}
\sum_{x \in X} c(x)\,e_x &= \sum_{k=1}^{n} c(h(k))\,e_{h(k)} \\
&= \sum_{k=1}^{n} r_k\,e_{h(k)}
\end{aligned}
$$
이다. 이제 $f \in R^X$를 잡는다. $r_k = f(h(k))$로 두면 $c = f \circ h \circ h^{-1} = f$이므로 (3)에 의해 $\sum_{k=1}^{n} r_k e_{h(k)} = f$이다. 또 $r \in R^n$이 $\sum_{k=1}^{n} r_k e_{h(k)} = f$를 만족하면 위의 식에 의해 $\sum_{x \in X} c(x)e_x = f$이므로 (3)에 의해 $c = f$, 곧 모든 $k$에서 $r_k = c(h(k)) = f(h(k))$이다. 따라서 모든 $f$에 대하여 $f = \sum_{k=1}^{n} r_k e_{h(k)}$인 $r \in R^n$이 정확히 하나 있고, 그것은 $k$번째 성분이 $f(h(k))$인 원소이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 이 열은 $R^X$의 기저이고, 그 (3)에 의해 $f$의 좌표벡터는 이 $r$이다. 길이 $n$인 기저가 있으므로 $R^X$는 [[free-module|자유 가군]]이다. $X = \emptyset$이면 $n = 0$이고, 위의 열은 길이 $0$인 열이다(이 경우에는 (1)에 의해 $R^X$가 영가군이므로 가군의 일차독립과 기저의 (4)의 (i)에서도 나온다).

**(5)의 증명.** *존재.* $T(f) = \sum_{x \in X} f(x)w(x)$로 둔다. $f, g \in R^X$이면 가군의 (ii)에 의해 모든 $x$에서 $(f + g)(x)w(x) = f(x)w(x) + g(x)w(x)$이므로 유한 합 항목의 (4)의 (i)에 의해 $T(f + g) = T(f) + T(g)$이다. $r \in R$이면 가군의 (i)에 의해 $(rf)(x)w(x) = (rf(x))w(x) = r(f(x)w(x))$이므로 (9)에 의해 $T(rf) = \sum_{x \in X} r(f(x)w(x)) = r\,T(f)$이다. 따라서 $T$는 $R$-준동형이다. $a \in X$이면 $x \ne a$에서 $e_a(x)w(x) = 0w(x) = 0_M$(가군의 (1)의 (i))이고 $e_a(a)w(a) = 1w(a) = w(a)$(가군의 (iv))이므로, 유한 합 항목의 (4)의 (iv)에 의해 $T(e_a) = w(a)$이다.

*유일성.* $S : R^X \to M$이 $R$-준동형이고 모든 $x$에서 $S(e_x) = w(x)$라 하자. $S$는 덧셈군 사이의 군 준동형이므로(가군 준동형의 (1)) (3)과 유한 합 항목의 (5)의 (i)에 의해
$$
\begin{aligned}
S(f) &= S\Bigl(\sum_{x \in X} f(x)e_x\Bigr) \\
&= \sum_{x \in X} S(f(x)e_x) \\
&= \sum_{x \in X} f(x)\,w(x) = T(f)
\end{aligned}
$$
이다. 셋째 등호는 $S(f(x)e_x) = f(x)S(e_x)$이기 때문이다. 마지막 문장은 $w(x) = S(e_x) = T(e_x)$로 두고 유일성을 쓴 것이다.

**(6)의 증명.** $\Psi(f) = f \circ \varphi$로 두면 [[function-composition|합성]] $f \circ \varphi$는 $Y$에서 $R$로의 함수이다. 모든 $y \in Y$에서 $\Psi(f + g)(y) = f(\varphi(y)) + g(\varphi(y))$이고 $\Psi(rf)(y) = rf(\varphi(y))$이므로 $\Psi$는 $R$-준동형이다. $\varphi$의 역함수 $\varphi^{-1} : X \to Y$로 $g \in R^Y$에서의 값이 $g \circ \varphi^{-1}$인 함수 $R^Y \to R^X$를 만들면, $(f \circ \varphi) \circ \varphi^{-1} = f$이고 $(g \circ \varphi^{-1}) \circ \varphi = g$이므로 이 함수는 $\Psi$의 역함수이다. 따라서 $\Psi$는 전단사이고 동형사상이다. $x \in X$, $y \in Y$이면 $\Psi(e_x)(y) = e_x(\varphi(y))$는 $\varphi(y) = x$, 곧 $y = \varphi^{-1}(x)$일 때 $1$이고 그 밖에서 $0$이므로 $\Psi(e_x) = e_{\varphi^{-1}(x)}$이다.

**(7)의 증명.** (i) $f, g \in R^Y$, $r \in R$이라 하자. $x \in Y$에서 $j_{Y,X}(f + g)(x) = f(x) + g(x) = j_{Y,X}(f)(x) + j_{Y,X}(g)(x)$이고, $x \in X - Y$에서 양쪽 모두 $0 = 0 + 0$이다. 같은 방식으로 $x \in Y$에서 $j_{Y,X}(rf)(x) = rf(x)$, $x \in X - Y$에서 $0 = r0$이므로 $j_{Y,X}(rf) = r\,j_{Y,X}(f)$이다. 따라서 $j_{Y,X}$는 $R$-준동형이다. (ii)의 마지막 등식 $j_{Y,X}(f)|_Y = f$는 정의에서 바로 나오고, 이것으로 $j_{Y,X}(f) = j_{Y,X}(g)$이면 제한을 비교해 $f = g$이므로 $j_{Y,X}$는 단사이다. $y \in Y$이고 $x \in X$일 때 $x \in Y$이면 $j_{Y,X}(e_y)(x) = e_y(x)$이고, $x \in X - Y$이면 $j_{Y,X}(e_y)(x) = 0$이며 $x \ne y$이므로 $R^X$의 $e_y$도 $x$에서 $0$이다. 따라서 $j_{Y,X}(e_y)$는 $R^X$의 $e_y$이다. 상은 정의에 의해 $X - Y$에서 $0$인 함수들의 집합에 들어가고, 거꾸로 $f \in R^X$가 $X - Y$에서 $0$이면 $f = j_{Y,X}(f|_Y)$이다.

(ii) 제한이 $R$-준동형인 것은 점마다 같은 식이기 때문이다. $f \in R^Y$이면 $j_{Y,X}(f)|_Y = f$이므로 제한은 전사이다. $x \in Y$이면 $R^X$의 $e_x$를 $Y$로 제한한 것은 $x$에서 $1$, $Y$의 다른 점에서 $0$이므로 $R^Y$의 $e_x$이고, $x \in X - Y$이면 $Y$의 모든 점이 $x$와 다르므로 제한은 영함수이다.

(iii) $f \in R^Z$이고 $x \in X$라 하자. $x \in Z$이면 양쪽 값이 모두 $f(x)$이고, $x \in Y - Z$이면 $j_{Z,Y}(f)(x) = 0$이므로 양쪽 모두 $0$이며, $x \in X - Y$이면 양쪽 모두 $0$이다. $j_{X,X}(f)$는 $X$의 모든 점에서 $f$와 값이 같다.

**(8)의 증명.** (i) [[matrix-over-a-ring|가환환 위의 행렬]]에서 $R^n$은 $\{1, \dots, n\}$에서 $R$로의 함수 전체의 집합이고, 덧셈과 스칼라배는 성분마다, 곧 점마다의 것이며, $e_k$는 $k$에서 $1$, 나머지에서 $0$인 함수이다. 이것은 이 항목의 정의와 글자 그대로 같다. (ii) [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]은 $F^X$, 두 연산, $e_a$를 이 항목과 같은 식으로 정의한다. $R = \mathbb{R}$인 경우는 그 항목의 (8)이다.

**(9)의 증명.** 가군의 (iii)에 의해 $m \in M$에서의 값이 $rm$인 함수 $M \to M$은 덧셈군의 군 준동형이므로, 유한 합 항목의 (5)의 (i)에서 첫째 식이 나온다. 가군의 (ii)에 의해 $s \in R$에서의 값이 $sm$인 함수 $R \to M$은 덧셈군 $(R, +)$에서 $(M, +)$로의 군 준동형이므로, 같은 (5)의 (i)에서 둘째 식이 나온다.

마지막 문장은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (ii)에 의해 아벨군 위의 $\mathbb{Z}$-가군 구조가 하나뿐이라는 것이다.
:::

## 예시와 반례

:::example[세 점 위의 정수 계수 표]
$X = \{2, 5, 7\}$, $R = \mathbb{Z}$로 두고 $f \in \mathbb{Z}^X$를 $f(2) = 3$, $f(5) = 0$, $f(7) = -1$로 정합시다. (3)에 의해 $f = 3e_2 + 0e_5 + (-1)e_7 = 3e_2 - e_7$입니다. 나열 $h(1) = 7$, $h(2) = 2$, $h(3) = 5$를 쓰면 기저는 $e_7, e_2, e_5$이고 $f$의 좌표벡터는 $(f(7), f(2), f(5)) = (-1, 3, 0)$입니다. 다른 나열을 쓰면 좌표벡터의 성분의 순서는 바뀌지만 (3)의 식은 그대로입니다.

$M = \mathbb{Z}$이고 $w(2) = 1$, $w(5) = 1$, $w(7) = 1$이면 (5)의 $T$는 $T(f) = f(2) + f(5) + f(7)$, 곧 값을 모두 더하는 준동형이고 위의 $f$에서 $T(f) = 2$입니다.
:::

:::example[부분집합에서 영으로 넓히기]
$Y = \{2, 7\} \subseteq X = \{2, 5, 7\}$이고 $R = \mathbb{Z}$라 합시다. $g \in \mathbb{Z}^Y$를 $g(2) = 4$, $g(7) = 1$로 두면 $j_{Y,X}(g)$는 $2$에서 $4$, $5$에서 $0$, $7$에서 $1$인 함수, 곧 $\mathbb{Z}^X$의 $4e_2 + e_7$입니다. 이것을 다시 $Y$로 제한하면 $g$로 돌아옵니다. 거꾸로 $\mathbb{Z}^X$의 $e_5$를 $Y$로 제한하면 $0$이 되어, 제한은 단사가 아닙니다.
:::

:::counterexample[생성원 셋에 값을 주었는데 준동형이 없는 예]
보편 성질 (5)에서 $e_x$ 자리에 기저가 아닌 생성원을 두면 성립하지 않습니다. $R = \mathbb{Z}$, $X = \{1, 2\}$에서 세 원소 $e_1$, $e_2$, $e_1 + e_2$는 $\mathbb{Z}^X$를 생성하지만, $e_1$, $e_2$, $e_1 + e_2$를 차례로 $1$, $1$, $0$으로 보내는 준동형 $\mathbb{Z}^X \to \mathbb{Z}$는 없습니다. 준동형이라면 $e_1 + e_2$의 상은 $1 + 1 = 2$이어야 하기 때문입니다.
:::

## 확인 질문

:::check[$X = \{0, 1\}$이고 $R = \mathbb{Z}$일 때, $\mathbb{Z}^X$에서 $2e_0 - 3e_1$의 $1$에서의 값은 무엇인가?]
$-3$입니다. (2)에 의해 값을 항마다 계산하면 $2e_0(1) - 3e_1(1) = 2 \cdot 0 - 3 \cdot 1 = -3$입니다.
:::

:::check[$X = \emptyset$일 때 (5)의 준동형 $T$는 무엇인가?]
$R^\emptyset$는 영가군이고, $w$는 빈 함수이며, $T$는 영원을 $M$의 영원 $0_M$으로 보내는 함수 하나뿐입니다. (5)의 식에서도 빈 합이므로 $T(f) = 0_M$입니다. 조건 "모든 $x \in X$에서 $T(e_x) = w(x)$"는 확인할 $x$가 없어 저절로 성립합니다.
:::
