---
title: 유한집합 위의 함수 공간
title_en: The Function Space on a Finite Set
aliases: [함수 공간 F^X, 체 값 함수의 공간, 유한집합 위의 함수의 벡터공간, 표준기저 e_x, function space on a finite set, space of F-valued functions]
kind: proposition
field: linear-algebra
msc: ["15A03"]
level: undergrad
summary: 집합 X 에서 체 F 로의 함수 전체 F^X 는 점마다의 덧셈과 스칼라배로 F 위의 벡터공간이다. X 가 유한집합이면 한 점에서만 1 인 함수 e_x 들을 나열한 열이 기저이고 차원은 X 의 원소 수이며, 모든 함수는 Σ f(x)e_x 로 쓰이고, 선형사상은 e_x 에서의 값으로 하나로 정해진다. X = {1, …, n} 이면 F^X 는 Fⁿ 그 자체이다.
requires: [set, function, finite-set, number-of-elements-is-unique, recursion-theorem, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, number-groups, integers-modulo-n, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, real-function-space]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.9, p.12; 8장 Matrix Elements 첫 문단, p.41; 9장 Character Theory 첫 문단, p.43; 5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.8, p.26; 6장 The Group Algebra k[G], Exercise 6.6, p.30"
    checked: original
    note: "출처 Example 2.9(p.12)는 유한집합 X 에 대하여 k[X] = {f : X → k} 를 두고 'Clearly, k[X] is a vector space of dimension |X|' 라고 쓰며, x 에서 1 이고 다른 점에서 0 인 함수 e_x 들이 기저라고 적는다. 증명은 없다. 8장 첫 문단(p.41)과 9장 첫 문단(p.43)은 C[G] 를 G 에서 C 로의 함수의 공간으로 두고 차원이 |G| 라고 쓴다. 6장(p.30)은 k[G] 를 {f : G → k} 로도 정의하고 Exercise 6.6(p.30)에서 k[G] 가 차원 |G| 인 벡터공간임을 보이게 하며, Exercise 5.8(p.26)은 C[Z/nZ] = {f | f : Z/nZ → C} 로 쓴다. 이 항목은 출처의 k[X], C[G] 대신 F^X 로 쓴다. 이 사이트에서 F[X] 는 체 F 위의 다항식환이기 때문이다. 기저가 '나열한 열'이라는 것과 (6), (7)은 이 사이트의 기저가 벡터의 열이라서 적은 것이다. Example 2.9 는 이어서 군의 작용으로 (ρ(g)(f))(x) = f(g⁻¹x) 인 선형사상을 만든다. 예 'ℤ₂ 위의 함수 공간에서 선형사상 정하기'의 맞바꾸는 사상은 ℤ₂ 의 덧셈 작용에서 g = [1] 인 그 꼴이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$F$는 [[field|체]]이다. 체 위의 벡터공간, 벡터의 열, 생성 $\operatorname{span}_F$, 일차독립, 기저, 차원 $\dim_F$, 선형사상, $F^n$과 그 표준기저 $e_1, \dots, e_n$은 [[vector-space-over-a-field|체 위의 벡터공간]], [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 유한집합 위의 합 $\sum_{x \in X}$와 나열은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**함수의 공간.** $X$가 [[set|집합]]이면 $X$에서 $F$로의 [[function|함수]] 전체의 집합을 $F^X$로 쓴다($X = \emptyset$이면 $F^X$는 빈 함수 하나만을 원소로 갖는다). $f, g \in F^X$와 $\alpha \in F$에 대하여 $f + g$와 $\alpha f$는 모든 $x \in X$에서
$$
\begin{aligned}
(f + g)(x) &= f(x) + g(x), \\
(\alpha f)(x) &= \alpha f(x)
\end{aligned}
$$
인 $X$에서 $F$로의 함수이다(이런 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이고, 함수의 같음에 의해 하나뿐이다).

**한 점의 함수.** $X$가 집합이고 $a \in X$이면, $a$에서 값이 $1$이고 $a$와 다른 모든 점에서 값이 $0$인 함수를 $e_a \in F^X$로 쓴다.

다음이 성립한다.

1. (벡터공간) $X$가 집합이면 이 두 연산으로 $F^X$는 $F$ 위의 벡터공간이다. 영벡터는 모든 값이 $0$인 함수이고, $f$의 덧셈 역원 $-f$는 $x$에서의 값이 $-f(x)$인 함수이다. $f = g$인 것은 정확히 모든 $x \in X$에서 $f(x) = g(x)$일 때이다.
2. (한 점에서의 값) $X$가 집합이고 $a \in X$이면, $f \in F^X$에서의 값이 $f(a)$인 함수 $F^X \to F$는 $F$-선형사상이다. 따라서 $X$가 유한집합이고 $u : Y \to F^X$가 유한집합 $Y$ 위의 함수이면 $\bigl(\sum_{y \in Y} u(y)\bigr)(a) = \sum_{y \in Y} u(y)(a)$이다.
3. (한 점의 함수로 쓰기) $X$가 유한집합이고 $f \in F^X$이면
   $$
   f = \sum_{x \in X} f(x)\,e_x
   $$
   이다. 오른쪽은 $x$에서의 값이 $f(x)e_x$인 함수 $X \to F^X$의 합이다.
4. (기저와 차원) $X$가 유한집합이고 $n = |X|$이며 $h : \{1, \dots, n\} \to X$가 나열이면, 길이 $n$인 열 $e_{h(1)}, \dots, e_{h(n)}$은 $F^X$의 기저이고, $f \in F^X$의 이 기저에 관한 좌표는 $f(h(1)), \dots, f(h(n))$이다. 따라서 $F^X$는 유한차원이고 $\dim_F F^X = |X|$이다. 특히 $X = \emptyset$이면 $F^X = \{0\}$이고 차원은 $0$이다.
5. ($F^n$) $n$이 자연수이고 $X = \{1, \dots, n\}$이면, $F^X$와 그 두 연산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 $F^n$과 그 두 연산과 같다. $k \in X$에서 $e_k$는 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 표준기저의 $e_k$와 같다.
6. (선형사상은 한 점의 함수에서의 값으로 정해진다) $X$가 유한집합이고 $W$가 $F$ 위의 벡터공간이며 $w : X \to W$가 함수이면, 모든 $x \in X$에서 $T e_x = w(x)$인 $F$-선형사상 $T : F^X \to W$가 정확히 하나 있고, 그것은 모든 $f \in F^X$에서
   $$
   T f = \sum_{x \in X} f(x)\,w(x)
   $$
   인 사상이다. 특히 두 선형사상 $S, T : F^X \to W$가 모든 $x \in X$에서 $S e_x = T e_x$이면 $S = T$이다.
7. (값의 합) $X$가 유한집합이면 $f \in F^X$에서의 값이 $\sum_{x \in X} f(x)$인 함수 $F^X \to F$는 $F$-선형사상이고, 모든 $a \in X$에서 그 $e_a$에서의 값은 $1$이다.
8. (실수의 경우) $F = \mathbb{R}$이면 $F^X$와 그 두 연산은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 $\mathbb{R}^X$와 그 두 연산과 같다.
:::

:::english
$F$ is a field. Vector spaces over a field, sequences of vectors, span $\operatorname{span}_F$, linear independence, bases, dimension $\dim_F$, linear maps, $F^n$ and its standard basis $e_1, \dots, e_n$ are as in the entries on vector spaces over a field, span and independence over a field, bases and coordinates over a field, dimension over a field, and linear maps over a field. Sums $\sum_{x \in X}$ over a finite set and listings are those of the entry on sums over a finite set with values in an abelian group.

**The space of functions.** For a set $X$, the set of all functions from $X$ to $F$ is written $F^X$ (if $X = \emptyset$, $F^X$ has the empty function as its only element). For $f, g \in F^X$ and $\alpha \in F$, $f + g$ and $\alpha f$ are the functions from $X$ to $F$ with
$$
\begin{aligned}
(f + g)(x) &= f(x) + g(x), \\
(\alpha f)(x) &= \alpha f(x)
\end{aligned}
$$
for all $x \in X$ (such functions exist by item (1) of the recursion theorem, and they are unique by equality of functions).

**Point functions.** For a set $X$ and $a \in X$, the function with value $1$ at $a$ and $0$ at every point other than $a$ is written $e_a \in F^X$.

The following hold.

1. (Vector space) For a set $X$, $F^X$ is a vector space over $F$ with these two operations. The zero vector is the function all of whose values are $0$, and the additive inverse $-f$ of $f$ is the function with value $-f(x)$ at $x$. We have $f = g$ exactly when $f(x) = g(x)$ for all $x \in X$.
2. (Value at a point) For a set $X$ and $a \in X$, the function $F^X \to F$ with value $f(a)$ at $f \in F^X$ is $F$-linear. Hence, if $X$ is finite and $u : Y \to F^X$ is a function on a finite set $Y$, then $\bigl(\sum_{y \in Y} u(y)\bigr)(a) = \sum_{y \in Y} u(y)(a)$.
3. (Writing with point functions) If $X$ is finite and $f \in F^X$, then
   $$
   f = \sum_{x \in X} f(x)\,e_x,
   $$
   where the right side is the sum of the function $X \to F^X$ with value $f(x)e_x$ at $x$.
4. (Basis and dimension) If $X$ is finite, $n = |X|$, and $h : \{1, \dots, n\} \to X$ is a listing, then the sequence $e_{h(1)}, \dots, e_{h(n)}$ of length $n$ is a basis of $F^X$, and the coordinates of $f \in F^X$ with respect to it are $f(h(1)), \dots, f(h(n))$. Hence $F^X$ is finite-dimensional and $\dim_F F^X = |X|$. In particular, if $X = \emptyset$ then $F^X = \{0\}$ and its dimension is $0$.
5. ($F^n$) If $n$ is a natural number and $X = \{1, \dots, n\}$, then $F^X$ with its two operations is $F^n$ with its two operations from item (3) of the entry on vector spaces over a field. For $k \in X$, $e_k$ is the standard basis vector $e_k$ of item (4) of the entry on bases over a field.
6. (Linear maps are determined by their values on point functions) If $X$ is finite, $W$ is a vector space over $F$, and $w : X \to W$ is a function, then there is exactly one $F$-linear map $T : F^X \to W$ with $T e_x = w(x)$ for all $x \in X$, namely the map with
   $$
   T f = \sum_{x \in X} f(x)\,w(x)
   $$
   for all $f \in F^X$. In particular, if two linear maps $S, T : F^X \to W$ satisfy $S e_x = T e_x$ for all $x \in X$, then $S = T$.
7. (Sum of values) If $X$ is finite, the function $F^X \to F$ with value $\sum_{x \in X} f(x)$ at $f \in F^X$ is $F$-linear, and its value at $e_a$ is $1$ for every $a \in X$.
8. (The real case) If $F = \mathbb{R}$, then $F^X$ with its two operations is $\mathbb{R}^X$ with its two operations from the entry on the space of real-valued functions and $\mathbb{R}^n$.
:::

## 직관

$X$의 원소마다 칸이 하나씩 있는 표를 떠올리면 됩니다. 함수 $f \in F^X$는 칸마다 수를 하나씩 적은 표이고, 두 표의 덧셈과 상수배는 칸마다 합니다. 칸의 이름이 $1, 2, \dots, n$이면 이것은 길이 $n$인 열, 곧 $F^n$입니다. 칸의 이름이 군의 원소여도 계산은 같고, 다만 칸에 정해진 차례가 없을 뿐입니다.

$e_a$는 칸 $a$에만 $1$을 적고 나머지 칸을 비운 표입니다. 아무 표나 "칸 $x$에 적힌 수 × $e_x$"를 모든 칸에 대해 더한 것이므로((3)) 이 표들이 공간 전체를 만들고, 서로 다른 칸을 쓰므로 일차독립입니다. 기저가 벡터의 열이어야 하므로 칸을 한 줄로 늘어놓는 나열이 필요하지만, 어떤 차례로 늘어놓아도 기저가 됩니다((4)). 표현론에서 군 $G$ 위의 함수 공간이 이 경우이고, 차원은 $|G|$입니다.

## 증명

:::idea
모든 것이 점마다의 계산입니다. 함수의 등식은 각 점에서의 값을 비교해 보이고, 점 $a$에서의 값을 읽는 것이 선형이므로((2)) 합의 값도 점마다 계산할 수 있습니다. 그러면 $\sum_{x} f(x)e_x$의 점 $a$에서의 값은 한 항만 남는 합이 되어 $f(a)$이고, 이것으로 생성과 일차독립이 함께 나옵니다.
:::

:::hint
(1): 벡터공간의 공리의 두 변을 점 $x$에서 계산하면 모두 체 $F$의 계산 법칙이 됩니다.
:::

:::hint
(4)의 일차독립: $\sum_{k=1}^{n} \alpha_k e_{h(k)} = 0$의 점 $h(j)$에서의 값을 계산합니다. $h$가 단사이므로 $k \ne j$인 항의 값은 $0$입니다.
:::

:::proof
**1의 증명.** 두 함수가 같은 것은 정확히 모든 점에서 값이 같을 때이다([[function]]의 같음). 벡터공간의 공리 가운데 등식인 것(덧셈의 결합·교환법칙, 스칼라배의 결합법칙, 두 분배법칙, $1f = f$)은 두 변의 $x$에서의 값이 체의 계산 법칙에 의해 같으므로 성립한다. 예를 들어 $(\alpha(f + g))(x) = \alpha(f(x) + g(x)) = \alpha f(x) + \alpha g(x) = (\alpha f + \alpha g)(x)$이다. 모든 값이 $0$인 함수 $o$에 대해 $(f + o)(x) = f(x)$이고, $x$에서의 값이 $-f(x)$인 함수 $-f$에 대해 $(f + (-f))(x) = 0$이므로 영벡터와 덧셈 역원이 있다.

**2의 증명.** 이 함수를 $\epsilon_a$라 하면 덧셈과 스칼라배의 정의에 의해 $\epsilon_a(f + g) = f(a) + g(a)$, $\epsilon_a(\alpha f) = \alpha f(a)$이므로 $\epsilon_a$는 선형사상이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\epsilon_a$는 덧셈군 사이의 군 준동형이고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해 $\epsilon_a\bigl(\sum_{y} u(y)\bigr) = \sum_{y} \epsilon_a(u(y))$이다.

**3의 증명.** $a \in X$라 하자. (2)와 스칼라배의 정의에 의해 오른쪽의 $a$에서의 값은 $\sum_{x \in X} f(x)e_x(a)$이다. $x \ne a$이면 $e_x(a) = 0$이므로 항 $f(x)e_x(a)$는 $0$이고, $x = a$인 항은 $f(a) \cdot 1 = f(a)$이다. 아벨군 값의 합의 (4)의 (iv)에 의해 합은 $f(a)$이다. 모든 점에서 값이 같으므로 (1)에 의해 두 함수는 같다.

**4의 증명.** 생성: $f \in F^X$이면 (3)과 나열 $h$에 대한 합의 정의에 의해 $f = \sum_{k=1}^{n} f(h(k))\,e_{h(k)}$이다. 일차독립: 스칼라 $\alpha_1, \dots, \alpha_n$에 대해 $\sum_{k=1}^{n} \alpha_k e_{h(k)} = 0$이라 하고 $j \in \{1, \dots, n\}$이라 하자. (2)의 선형사상($a = h(j)$)은 군 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 $0 = \sum_{k=1}^{n} \alpha_k e_{h(k)}(h(j))$이다. $k \ne j$이면 $h$가 단사이므로 $h(k) \ne h(j)$이고 $e_{h(k)}(h(j)) = 0$이다. 그 항목의 (6)의 (v)에 의해 합은 $\alpha_j$이므로 $\alpha_j = 0$이다. 따라서 열은 기저이고, 생성에서 쓴 등식과 [[basis-over-a-field|체 위의 기저와 좌표]]의 좌표의 하나뿐임에 의해 좌표는 $f(h(1)), \dots, f(h(n))$이다. [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $F^X$는 유한차원이고 차원은 기저의 길이 $n = |X|$이다. $X = \emptyset$이면 $n = 0$이고, 그 항목의 (6)에 의해 $F^X = \{0\}$이다.

**5의 증명.** 두 집합은 모두 $\{1, \dots, n\}$에서 $F$로의 함수 전체의 집합이고, 체 위의 벡터공간의 (3)의 연산은 $(x + y)_k = x_k + y_k$, $(\alpha x)_k = \alpha x_k$로 이 항목의 연산과 같다. 표준기저의 $e_k$는 $k$번째 값이 $1$이고 나머지 값이 $0$인 함수이므로 이 항목의 $e_k$이다.

**6의 증명.** 존재: 주어진 식으로 $T$를 정한다. 아벨군 값의 합의 (4)의 (i)과 (6)의 (ii)에 의해
$$
\begin{aligned}
T(f + g) &= \sum_{x} \bigl(f(x) + g(x)\bigr) w(x) \\
&= Tf + Tg, \\
T(\alpha f) &= \sum_{x} \alpha f(x)\,w(x) = \alpha\,Tf
\end{aligned}
$$
이므로 $T$는 선형이다. $T e_a = \sum_{x} e_a(x)\,w(x)$에서 $x \ne a$인 항은 $0\,w(x) = 0_W$이고 $x = a$인 항은 $w(a)$이므로, 아벨군 값의 합의 (4)의 (iv)에 의해 $T e_a = w(a)$이다. 하나뿐임: $S$가 모든 $x$에서 $S e_x = w(x)$인 선형사상이면, (3)과 체 위의 선형사상과 핵의 (1)(군 준동형), 아벨군 값의 합의 (5)의 (i)에 의해 $S f = \sum_{x} S\bigl(f(x)e_x\bigr) = \sum_{x} f(x)\,w(x) = Tf$이다. 마지막 문장은 $w(x) = T e_x$로 둔 것이다.

**7의 증명.** (6)을 $W = F$([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv))와 모든 값이 $1$인 $w$에 쓰면, $Tf = \sum_{x} f(x) \cdot 1 = \sum_{x} f(x)$인 선형사상 $T$가 있고 $T e_a = 1$이다.

**8의 증명.** 두 집합은 모두 $X$에서 $\mathbb{R}$로의 함수 전체의 집합이고, 덧셈과 스칼라배는 같은 식 $(f + g)(x) = f(x) + g(x)$, $(\alpha f)(x) = \alpha f(x)$로 정의된다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 셋인 집합 위의 함수]
$X = \{p, q, r\}$가 서로 다른 세 원소의 집합이고 $F = \mathbb{R}$이며 $f(p) = 2$, $f(q) = -1$, $f(r) = 1/2$라 합시다. (3)에 의해 $f = 2e_p - e_q + \tfrac{1}{2}e_r$입니다. $1, 2, 3$에서 각각 $q, r, p$인 나열을 쓰면 기저는 $e_q, e_r, e_p$이고 $f$의 좌표는 $-1, 1/2, 2$입니다. (7)의 선형사상의 $f$에서의 값은 $2 - 1 + 1/2 = 3/2$입니다.
:::

:::example[ℤ₂ 위의 함수 공간에서 선형사상 정하기]
$X$가 덧셈군 $(\mathbb{Z}_2, +)$의 원소 집합 $\{[0], [1]\}$이고 $F = \mathbb{R}$이라 합시다. $\dim_{\mathbb{R}} \mathbb{R}^X = 2$입니다. (6)으로 $T e_{[0]} = e_{[1]}$, $T e_{[1]} = e_{[0]}$인 선형사상 $T : \mathbb{R}^X \to \mathbb{R}^X$를 정하면, $f$에서의 값은 $f([0])e_{[1]} + f([1])e_{[0]}$, 곧 $x$에서의 값이 $f(x + [1])$인 함수입니다. 두 칸의 값을 맞바꾸는 사상입니다.
:::

:::counterexample[무한집합이면 한 점의 함수들이 공간을 생성하지 않는다]
(3), (4)는 $X$가 유한집합일 때의 진술입니다. $X = \mathbb{N}$(자연수 전체)이고 $F = \mathbb{R}$이면 모든 값이 $1$인 함수 $c$는 $e_x$들의 유한 일차결합이 아닙니다. 유한 개의 $e_{x_1}, \dots, e_{x_m}$의 일차결합은 $x_1, \dots, x_m$이 아닌 점에서 값이 $0$입니다. 그런데 $x = x_1 + \cdots + x_m + 1$은 각 $x_i$보다 큰 자연수이므로 그런 점이고, $c(x) = 1$입니다.
:::

## 확인 질문

:::check[$X$가 원소를 $5$개 갖는 집합이면, (7)의 선형사상의 값이 $0$인 $f \in F^X$ 전체의 집합은 차원이 몇인 부분공간인가?]
(7)의 선형사상을 $s$라 하면 그 집합은 $\operatorname{Ker} s$입니다. $s(e_a) = 1 \ne 0$이므로 $s$의 상은 $F$ 전체이고 계수는 $1$입니다. [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 $\dim \operatorname{Ker} s = 5 - 1 = 4$입니다.
:::

:::check[$X$가 공집합이면 $F^X$의 원소 $e_x$는 몇 개 있는가? 이것이 (4)와 어긋나지 않는가?]
$X$에 원소가 없으므로 $e_x$는 하나도 없습니다. (4)에 의해 $F^X$의 기저는 빈 열이고, [[basis-over-a-field|체 위의 기저와 좌표]]의 (2)에 의해 빈 열이 기저인 것은 정확히 공간이 $\{0\}$일 때입니다. $F^\emptyset$은 빈 함수 하나만 가지므로 $\{0\}$이고 어긋나지 않습니다.
:::
