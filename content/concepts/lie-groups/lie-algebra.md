---
title: 리 대수
title_en: Lie Algebra
aliases: [리 괄호, 야코비 항등식, 부분 리 대수, 리 대수 준동형, 리 대수의 아이디얼, 가환 리 대수, 리 대수의 딸림 표현, Lie bracket, Jacobi identity, Lie subalgebra, Lie algebra homomorphism, ideal of a Lie algebra, abelian Lie algebra, adjoint representation of a Lie algebra]
kind: definition
field: lie-groups
msc: ["17B05"]
level: undergrad
summary: 체 위의 벡터공간에 [x, x] = 0 과 야코비 항등식을 만족하는 쌍선형인 연산을 준 것을 리 대수라 정의하고, 행렬의 XY − YX, 외적, 영인 괄호가 리 대수를 준다는 것, 부분 리 대수와 아이디얼과 준동형의 기본 성질, 대각합이 0 인 행렬의 리 대수, 복소 리 대수를 실수 위로 보는 법, 딸림 표현 ad 를 보인다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, field, ring, ring-examples, ideal, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, bilinear-map-over-a-field, trace-over-a-field, complex-field, standard-inner-product, cross-product]
sources:
  - ref: hall-groups-and-representations
    loc: "3장 Lie Algebras and the Exponential Mapping, 8절 Lie Algebras, Definition 3.27, Proposition 3.28, Definition 3.29, p.46; 부분대수와 역사상에 관한 첫 문장, Definition 3.32, Proposition 3.33 과 그 증명, p.47–48; 8.1소절 Structure Constants, p.48; 10절 Exercises, 연습문제 9, p.51; 4장 The Baker-Campbell-Hausdorff Formula, 5절 Exercises, 연습문제 1, p.65"
    checked: original
    note: "출처 Definition 3.27 은 유한차원인 실수나 복소수 위의 벡터공간에 쌍선형, [X, Y] = −[Y, X], 야코비 항등식의 세 조건을 준 것을 리 대수라 하고, 바로 뒤의 글에서 임의의 체 위에서도 같은 조건으로 정의하되 표수가 2 이면 [X, X] = 0 을 더해야 한다고 적는다. 이 항목은 처음부터 [x, x] = 0 을 조건으로 두고 차원에 가정을 두지 않으며, 두 조건의 관계를 (1)의 (i), (iii)에 적었다. Proposition 3.28 이 (2)의 (i), (ii)를 n × n 행렬과 유한차원 V 에서 진술하고, 야코비 항등식은 여섯 순서가 부호를 바꾸어 두 번씩 나온다는 말로 줄여 계산을 독자에게 맡긴다. 이 항목은 그 계산을 적었다. 부분 리 대수, 준동형, 동형의 정의는 Definition 3.29 이고, 실수 위의 부분공간으로만 본 'real subalgebra' 도 그 정의에 있다((8)의 (ii)에 해당한다). Definition 3.32 와 Proposition 3.33 이 (9)의 (i), (ii)이다. 3차원 공간의 외적과 괄호를 맞추는 문제는 연습문제 9(p.51)에 있다. 부분대수가 다시 리 대수라는 것과 동형의 역함수가 동형이라는 것은 p.47 의 첫 문장에 있다((5)의 (i), (7)의 (i), (8)의 (ii)). 8.1소절은 기저의 원소끼리의 괄호를 적은 수로 괄호가 정해진다고 말하고, (5)의 (iii)과 (7)의 (iii)이 같은 생각을 쓴다. 중심의 정의는 4장의 연습문제 1 안에도 있다((9)의 (iii))."
  - ref: etingof-lie-groups
    loc: "8절 Lie algebras, 8.1 The Jacobi identity 의 첫 문장, Corollary 8.2, 8.2 Lie algebras 의 Definition 8.4, Remark 8.5, Example 8.6, p.45, Example 8.7 과 가환의 정의, 8.3 Lie subalgebras and ideals 의 첫 문단, p.46"
    checked: original
    note: "출처 Definition 8.4 는 임의의 체 k 위의 벡터공간에서 [x, x] = 0 과 야코비 항등식을 조건으로 둔다. 이 항목의 정의가 이 꼴이다(항등식의 괄호 순서만 다르고, (1)의 (i)로 같은 식이 된다). Remark 8.5 가 (1)의 (iii)과, 표수 2 에서 [x, x] = 0 이 더 강하다는 것을 적는다. 반례 '표수가 2인 체에서 부호 조건만 만족하는 쌍선형 연산' 은 그 말의 예이다. Example 8.6 은 괄호에 닫힌 gl_n(k) 의 부분공간이 리 대수라는 것이다((2)의 (i)과 (5)의 (i)). 8.3 의 첫 문단이 부분 리 대수와 'Lie ideal' 을 정의하고, 가환('commutative or abelian')의 정의는 그 앞 문단에 있다. Corollary 8.2 와 Example 8.7 이 (9)의 (ii)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 부분공간과 생성은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 쌍선형사상은 [[bilinear-map-over-a-field|쌍선형사상]], 선형사상과 핵 $\operatorname{Ker}$, 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 아래에서 $n$은 자연수이다.

**리 대수.** $L \times L$에서 $L$로의 함수가 하나 주어졌다고 하고 그 $(x, y)$에서의 값을 $[x, y]$로 쓰자. $L$이 (이 함수에 관한) **$F$ 위의 리 대수**(Lie algebra over $F$)인 것은 정확히 다음 셋이 모두 성립할 때이다.

- (쌍선형) 이 함수는 $F$ 위의 쌍선형사상이다.
- (교대) 모든 $x \in L$에서 $[x, x] = 0_L$이다.
- (야코비 항등식) 모든 $x, y, z \in L$에서
  $$
  \begin{aligned}
  &[x, [y, z]] + [y, [z, x]] \\
  &\quad + [z, [x, y]] = 0_L
  \end{aligned}
  $$
  이다.

이때 이 함수와 그 값 $[x, y]$를 **리 괄호**(Lie bracket)라 한다. 닫힌구간의 기호나 기저에 관한 행렬의 기호 $[T]$와는 다른 것이다. $L$의 차원에는 가정을 두지 않고, $L = \{0_L\}$도 허락한다. 모든 $x, y \in L$에서 $[x, y] = 0_L$인 리 대수를 **가환 리 대수**(abelian Lie algebra)라 한다.

**부분 리 대수와 아이디얼.** $L$이 $F$ 위의 리 대수이고 $W$가 $L$의 부분공간이라 하자. $W$가 $L$의 **부분 리 대수**(Lie subalgebra)인 것은 정확히 모든 $x, y \in W$에서 $[x, y] \in W$일 때이다. $W$가 **리 대수 $L$의 아이디얼**(ideal)인 것은 정확히 모든 $x \in L$과 모든 $y \in W$에서 $[x, y] \in W$일 때이다. [[ideal|환의 아이디얼]]과는 다른 개념이다.

**준동형과 동형.** $L$, $L'$이 $F$ 위의 리 대수라 하자. 함수 $\varphi : L \to L'$이 **리 대수 준동형**(Lie algebra homomorphism)인 것은 정확히 $\varphi$가 $F$-선형사상이고 모든 $x, y \in L$에서 $\varphi([x, y]) = [\varphi(x), \varphi(y)]$일 때이다. 리 대수 준동형 $\varphi : L \to L'$이 [[injective-surjective-bijective|전단사]]이면 **리 대수의 동형사상**(isomorphism)이라 하고, $L$에서 $L'$으로의 리 대수의 동형사상이 있을 때 $L$과 $L'$이 **리 대수로서 동형**이라 한다.

다음이 성립한다. (1), (5), (7), (9)에서 $L$, $L'$, $L''$은 $F$ 위의 리 대수이다.

1. (부호와 야코비 항등식의 다른 꼴) $x, y, z \in L$이라 하자.
   - (i) $[y, x] = -[x, y]$이고 $[0_L, x] = 0_L = [x, 0_L]$이다.
   - (ii) $[x, [y, z]] = [[x, y], z] + [y, [x, z]]$이다.
   - (iii) $F$에서 $1 + 1 \ne 0$이고 $V$가 $F$ 위의 벡터공간이며 $\beta : V \times V \to V$가 쌍선형사상이라 하자. 모든 $x, y \in V$에서 $\beta(y, x) = -\beta(x, y)$인 것은 정확히 모든 $x \in V$에서 $\beta(x, x) = 0_V$일 때이다. 따라서 $1 + 1 \ne 0$이면 정의의 (교대)를 "모든 $x, y$에서 $[y, x] = -[x, y]$"로 바꾸어도 같은 정의이다. $\mathbb{R}$와 $\mathbb{C}$에서는 $1 + 1 \ne 0$이다.
2. (행렬과 선형사상)
   - (i) $A, B \in M_{n \times n}(F)$에 대하여
     $$
     [A, B] = AB - BA
     $$
     로 두면 [[matrix-over-a-ring|행렬]]의 벡터공간 $M_{n \times n}(F)$는 $F$ 위의 리 대수이다. 이 리 대수를 $\mathfrak{gl}_n(F)$로 쓴다. $[A, B] = O$인 것은 정확히 $AB = BA$일 때이다.
   - (ii) $V$가 $F$ 위의 벡터공간이면, $S, T \in L(V, V)$에 대하여 $[S, T] = S \circ T - T \circ S$로 두어 $L(V, V)$는 $F$ 위의 리 대수이다.
   - (iii) $A$에서의 값이 $T_A$인 함수 $\mathfrak{gl}_n(F) \to L(F^n, F^n)$은 리 대수의 동형사상이다.

   앞으로 행렬 사이의 $[A, B]$와 선형사상 사이의 $[S, T]$는 이 리 괄호이다.
3. (가환 리 대수) $F$ 위의 모든 벡터공간 $V$는 모든 $x, y$에서 $[x, y] = 0_V$로 두면 가환 리 대수이다. $L$이 길이 $1$ 이하인 열로 생성되면 $L$은 가환이다. $\mathfrak{gl}_n(F)$가 가환인 것은 정확히 $n = 1$일 때이다.
4. (외적) $\langle \cdot, \cdot \rangle$은 $\mathbb{R}^3$의 [[standard-inner-product|표준내적]]이고 $\times$는 [[cross-product|외적]]이다.
   - (i) 모든 $x, y, z \in \mathbb{R}^3$에서
     $$
     \begin{aligned}
     &x \times (y \times z) \\
     &\quad = \langle x, z \rangle y - \langle x, y \rangle z
     \end{aligned}
     $$
     이다.
   - (ii) $\mathbb{R}^3$은 $[x, y] = x \times y$로 두면 $\mathbb{R}$ 위의 리 대수이고, 가환이 아니다.
5. (부분 리 대수와 아이디얼) $W$가 $L$의 부분공간이라 하자.
   - (i) $W$가 부분 리 대수이면 리 괄호를 $W \times W$로 제한한 함수로 $W$는 $F$ 위의 리 대수이다. 부분 리 대수는 언제나 이렇게 리 대수로 본다.
   - (ii) $W$가 아이디얼이면 모든 $x \in L$, $y \in W$에서 $[y, x] \in W$이기도 하고, $W$는 부분 리 대수이다. $\{0_L\}$과 $L$은 $L$의 아이디얼이다. $L$이 가환이면 $L$의 모든 부분공간이 아이디얼이다.
   - (iii) (생성하는 열로 판정) $W$가 열 $w_1, \dots, w_r$($r \ge 0$)로 생성되면, $W$가 부분 리 대수인 것은 정확히 $j < k$인 모든 $j, k \in \{1, \dots, r\}$에서 $[w_j, w_k] \in W$일 때이다.
6. (대각합이 $0$인 행렬) 모든 $A, B \in M_{n \times n}(F)$에서 $\operatorname{tr}[A, B] = 0$이다([[trace-over-a-field|대각합]]). 따라서
   $$
   \begin{aligned}
   &\mathfrak{sl}_n(F) \\
   &= \{A \in M_{n \times n}(F) : \operatorname{tr} A = 0\}
   \end{aligned}
   $$
   은 리 대수 $\mathfrak{gl}_n(F)$의 아이디얼이고, (5)에 의해 그 자신이 $F$ 위의 리 대수이다. $\mathfrak{sl}_1(F) = \{O\}$이다.
7. (준동형)
   - (i) $i_L$은 리 대수의 동형사상이다. $\varphi : L \to L'$과 $\psi : L' \to L''$이 리 대수 준동형이면 $\psi \circ \varphi$도 리 대수 준동형이다. $\varphi$가 리 대수의 동형사상이면 역함수 $\varphi^{-1}$도 리 대수의 동형사상이다.
   - (ii) $\varphi : L \to L'$이 리 대수 준동형이면 $\operatorname{Ker} \varphi$는 $L$의 아이디얼이고 $\operatorname{Ran} \varphi$는 $L'$의 부분 리 대수이다.
   - (iii) (생성하는 열로 판정) $x_1, \dots, x_r$($r \ge 0$)이 $L$을 생성하는 열이고 $\varphi : L \to L'$이 선형사상이면, $\varphi$가 리 대수 준동형인 것은 정확히 $j < k$인 모든 $j, k \in \{1, \dots, r\}$에서 $\varphi([x_j, x_k]) = [\varphi(x_j), \varphi(x_k)]$일 때이다.
8. (실수 위로 보기) $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (2)의 함수이다.
   - (i) $V$가 $\mathbb{C}$ 위의 벡터공간이면, 덧셈은 그대로 두고 실수 $c$와 $v \in V$의 스칼라배를 $\iota(c)v$로 정하여 $V$는 $\mathbb{R}$ 위의 벡터공간이다. 이것을 **$\mathbb{R}$ 위로 본 $V$**라 한다. $V$의 $\mathbb{C}$ 위의 부분공간은 $\mathbb{R}$ 위로 본 $V$의 부분공간이고, $\mathbb{C}$-선형사상은 $\mathbb{R}$-선형사상이다.
   - (ii) $L$이 $\mathbb{C}$ 위의 리 대수이면 $\mathbb{R}$ 위로 본 $L$은 같은 리 괄호로 $\mathbb{R}$ 위의 리 대수이다. $\mathbb{C}$ 위의 리 대수 $L$의 부분 리 대수와 아이디얼은 $\mathbb{R}$ 위로 본 $L$의 부분 리 대수와 아이디얼이고, $\mathbb{C}$ 위의 리 대수 준동형은 $\mathbb{R}$ 위로 본 것 사이의 리 대수 준동형이다.
9. (딸림 표현) $x \in L$에 대하여 $y \in L$에서의 값이 $[x, y]$인 함수 $L \to L$을 $\operatorname{ad}(x)$로 쓴다.
   - (i) $\operatorname{ad}(x) \in L(L, L)$이다.
   - (ii) $x$에서의 값이 $\operatorname{ad}(x)$인 함수 $\operatorname{ad} : L \to L(L, L)$은 $L$에서 (2)의 (ii)의 리 대수 $L(L, L)$로의 리 대수 준동형이다. 곧 $\operatorname{ad}([x, y]) = [\operatorname{ad}(x), \operatorname{ad}(y)]$이다. $\operatorname{ad}$를 $L$의 **딸림 표현**(adjoint representation)이라 한다.
   - (iii) $\operatorname{Ker} \operatorname{ad} = \{x \in L : \text{모든 } y \in L \text{에서 } [x, y] = 0_L\}$이다. 특히 $L$이 가환인 것은 정확히 $\operatorname{ad}$의 모든 값이 영사상일 때이다.
:::

:::english
Let $F$ be a field and let $L$ be a vector space over $F$. Subspaces and spans are those of the entry on spans and independence over a field, bilinear maps are those of the entry on bilinear maps, linear maps, the kernel $\operatorname{Ker}$ and the range $\operatorname{Ran}$ are those of the entry on linear maps over a field, and $L(V, V)$ and $T_A$ are those of the entry on matrices and linear maps over a field. Below, $n$ is a natural number.

**Lie algebras.** Suppose a function from $L \times L$ to $L$ is given, and write $[x, y]$ for its value at $(x, y)$. Then $L$ is a **Lie algebra over $F$** (with respect to this function) exactly when the following three conditions all hold.

- (Bilinear) The function is a bilinear map over $F$.
- (Alternating) $[x, x] = 0_L$ for every $x \in L$.
- (Jacobi identity) For all $x, y, z \in L$,
  $$
  \begin{aligned}
  &[x, [y, z]] + [y, [z, x]] \\
  &\quad + [z, [x, y]] = 0_L.
  \end{aligned}
  $$

The function, and also its value $[x, y]$, is then called the **Lie bracket**. It is different from the notation for a closed interval and from the notation $[T]$ for a matrix in bases. No assumption is made on the dimension of $L$, and $L = \{0_L\}$ is allowed. A Lie algebra with $[x, y] = 0_L$ for all $x, y \in L$ is called an **abelian Lie algebra**.

**Subalgebras and ideals.** Let $L$ be a Lie algebra over $F$ and let $W$ be a subspace of $L$. Then $W$ is a **Lie subalgebra** of $L$ exactly when $[x, y] \in W$ for all $x, y \in W$. And $W$ is an **ideal of the Lie algebra $L$** exactly when $[x, y] \in W$ for every $x \in L$ and every $y \in W$. This is a different notion from an ideal of a ring.

**Homomorphisms and isomorphisms.** Let $L$, $L'$ be Lie algebras over $F$. A function $\varphi : L \to L'$ is a **Lie algebra homomorphism** exactly when $\varphi$ is $F$-linear and $\varphi([x, y]) = [\varphi(x), \varphi(y)]$ for all $x, y \in L$. A bijective Lie algebra homomorphism $\varphi : L \to L'$ is called an **isomorphism of Lie algebras**, and when there is an isomorphism of Lie algebras from $L$ to $L'$, we say that $L$ and $L'$ are **isomorphic as Lie algebras**.

The following hold. In (1), (5), (7) and (9), $L$, $L'$, $L''$ are Lie algebras over $F$.

1. (Signs and another form of the Jacobi identity) Let $x, y, z \in L$.
   - (i) $[y, x] = -[x, y]$, and $[0_L, x] = 0_L = [x, 0_L]$.
   - (ii) $[x, [y, z]] = [[x, y], z] + [y, [x, z]]$.
   - (iii) Suppose $1 + 1 \ne 0$ in $F$, let $V$ be a vector space over $F$ and let $\beta : V \times V \to V$ be a bilinear map. Then $\beta(y, x) = -\beta(x, y)$ for all $x, y \in V$ exactly when $\beta(x, x) = 0_V$ for all $x \in V$. Hence, when $1 + 1 \ne 0$, replacing (Alternating) in the definition by "$[y, x] = -[x, y]$ for all $x, y$" gives the same definition. In $\mathbb{R}$ and $\mathbb{C}$ we have $1 + 1 \ne 0$.
2. (Matrices and linear maps)
   - (i) With
     $$
     [A, B] = AB - BA
     $$
     for $A, B \in M_{n \times n}(F)$, the vector space $M_{n \times n}(F)$ of matrices is a Lie algebra over $F$. This Lie algebra is written $\mathfrak{gl}_n(F)$. We have $[A, B] = O$ exactly when $AB = BA$.
   - (ii) If $V$ is a vector space over $F$, then $L(V, V)$ is a Lie algebra over $F$ with $[S, T] = S \circ T - T \circ S$ for $S, T \in L(V, V)$.
   - (iii) The function $\mathfrak{gl}_n(F) \to L(F^n, F^n)$ whose value at $A$ is $T_A$ is an isomorphism of Lie algebras.

   From now on $[A, B]$ between matrices and $[S, T]$ between linear maps denote these Lie brackets.
3. (Abelian Lie algebras) Every vector space $V$ over $F$ is an abelian Lie algebra with $[x, y] = 0_V$ for all $x, y$. If $L$ is spanned by a sequence of length at most $1$, then $L$ is abelian. $\mathfrak{gl}_n(F)$ is abelian exactly when $n = 1$.
4. (The cross product) Let $\langle \cdot, \cdot \rangle$ be the standard inner product on $\mathbb{R}^3$ and $\times$ the cross product.
   - (i) For all $x, y, z \in \mathbb{R}^3$,
     $$
     \begin{aligned}
     &x \times (y \times z) \\
     &\quad = \langle x, z \rangle y - \langle x, y \rangle z.
     \end{aligned}
     $$
   - (ii) With $[x, y] = x \times y$, $\mathbb{R}^3$ is a Lie algebra over $\mathbb{R}$, and it is not abelian.
5. (Subalgebras and ideals) Let $W$ be a subspace of $L$.
   - (i) If $W$ is a Lie subalgebra, then $W$ is a Lie algebra over $F$ with the Lie bracket restricted to $W \times W$. A Lie subalgebra is always regarded as a Lie algebra in this way.
   - (ii) If $W$ is an ideal, then also $[y, x] \in W$ for all $x \in L$, $y \in W$, and $W$ is a Lie subalgebra. $\{0_L\}$ and $L$ are ideals of $L$. If $L$ is abelian, every subspace of $L$ is an ideal.
   - (iii) (Criterion on a spanning sequence) If $W$ is spanned by a sequence $w_1, \dots, w_r$ ($r \ge 0$), then $W$ is a Lie subalgebra exactly when $[w_j, w_k] \in W$ for all $j, k \in \{1, \dots, r\}$ with $j < k$.
6. (Matrices of trace $0$) $\operatorname{tr}[A, B] = 0$ for all $A, B \in M_{n \times n}(F)$. Hence
   $$
   \begin{aligned}
   &\mathfrak{sl}_n(F) \\
   &= \{A \in M_{n \times n}(F) : \operatorname{tr} A = 0\}
   \end{aligned}
   $$
   is an ideal of the Lie algebra $\mathfrak{gl}_n(F)$, and by (5) it is itself a Lie algebra over $F$. We have $\mathfrak{sl}_1(F) = \{O\}$.
7. (Homomorphisms)
   - (i) $i_L$ is an isomorphism of Lie algebras. If $\varphi : L \to L'$ and $\psi : L' \to L''$ are Lie algebra homomorphisms, so is $\psi \circ \varphi$. If $\varphi$ is an isomorphism of Lie algebras, so is the inverse function $\varphi^{-1}$.
   - (ii) If $\varphi : L \to L'$ is a Lie algebra homomorphism, then $\operatorname{Ker} \varphi$ is an ideal of $L$ and $\operatorname{Ran} \varphi$ is a Lie subalgebra of $L'$.
   - (iii) (Criterion on a spanning sequence) If $x_1, \dots, x_r$ ($r \ge 0$) is a sequence spanning $L$ and $\varphi : L \to L'$ is linear, then $\varphi$ is a Lie algebra homomorphism exactly when $\varphi([x_j, x_k]) = [\varphi(x_j), \varphi(x_k)]$ for all $j, k \in \{1, \dots, r\}$ with $j < k$.
8. (Viewing over the real numbers) Let $\iota : \mathbb{R} \to \mathbb{C}$ be the function of (2) of the entry on the field of complex numbers.
   - (i) If $V$ is a vector space over $\mathbb{C}$, then keeping the addition and defining the scalar multiple of $v \in V$ by a real number $c$ to be $\iota(c)v$ makes $V$ a vector space over $\mathbb{R}$. We call it **$V$ viewed over $\mathbb{R}$**. A subspace of $V$ over $\mathbb{C}$ is a subspace of $V$ viewed over $\mathbb{R}$, and a $\mathbb{C}$-linear map is $\mathbb{R}$-linear.
   - (ii) If $L$ is a Lie algebra over $\mathbb{C}$, then $L$ viewed over $\mathbb{R}$ is a Lie algebra over $\mathbb{R}$ with the same Lie bracket. Lie subalgebras and ideals of the Lie algebra $L$ over $\mathbb{C}$ are Lie subalgebras and ideals of $L$ viewed over $\mathbb{R}$, and a Lie algebra homomorphism over $\mathbb{C}$ is a Lie algebra homomorphism between the Lie algebras viewed over $\mathbb{R}$.
9. (The adjoint representation) For $x \in L$, write $\operatorname{ad}(x)$ for the function $L \to L$ whose value at $y \in L$ is $[x, y]$.
   - (i) $\operatorname{ad}(x) \in L(L, L)$.
   - (ii) The function $\operatorname{ad} : L \to L(L, L)$ whose value at $x$ is $\operatorname{ad}(x)$ is a Lie algebra homomorphism from $L$ to the Lie algebra $L(L, L)$ of (2)(ii). That is, $\operatorname{ad}([x, y]) = [\operatorname{ad}(x), \operatorname{ad}(y)]$. We call $\operatorname{ad}$ the **adjoint representation** of $L$.
   - (iii) $\operatorname{Ker} \operatorname{ad} = \{x \in L : [x, y] = 0_L \text{ for all } y \in L\}$. In particular, $L$ is abelian exactly when every value of $\operatorname{ad}$ is the zero map.
:::

## 직관

행렬의 곱셈에서는 $AB$와 $BA$가 다를 수 있습니다. 그 차이 $AB - BA$만 떼어 내어 연산으로 삼은 것이 행렬의 리 괄호입니다. 두 행렬이 교환하면 괄호는 영행렬이므로, 괄호는 순서를 바꾸었을 때 생기는 어긋남을 잽니다.

옷을 입는 일에 비유할 수 있습니다. 왼쪽 양말과 오른쪽 양말은 어느 쪽을 먼저 신어도 결과가 같지만, 양말과 신발은 순서를 바꾸면 결과가 달라집니다. 앞의 경우가 괄호가 $0$인 경우이고 뒤의 경우가 $0$이 아닌 경우입니다. 비유가 맞는 곳은 순서를 바꾼 두 결과를 견준다는 점까지입니다. 괄호는 두 결과가 같은지만 말하는 것이 아니라 그 차이를 같은 공간의 원소로 내놓습니다.

리 대수의 정의는 이 연산에서 곱셈은 버리고 괄호가 만족하는 규칙만 남긴 것입니다. 괄호는 결합법칙을 만족하지 않을 수 있고, 그 자리에 야코비 항등식이 들어갑니다. (1)의 (ii)의 꼴로 읽으면, "$x$와 괄호를 취하기"를 $[y, z]$에 하는 것은 $y$에 한 것과 $z$에 한 것을 더하는 것과 같습니다. 곱을 미분하는 규칙과 닮은 모양입니다.

아이디얼이라는 이름은 환에서와 같은 구실을 하기 때문에 붙었습니다. 준동형의 핵이 아이디얼입니다((7)의 (ii)). 그러나 흡수하는 연산이 곱이 아니라 괄호이므로, 같은 행렬들의 모임이 한쪽 뜻으로만 아이디얼일 수 있습니다(아래 반례).

## 성질의 증명

:::proof
**쓰는 사실.** 쌍선형사상에서 $\beta(0, w) = 0 = \beta(v, 0)$이고 일차결합에서의 값이 이중합이라는 것은 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)이다. $\beta(v, -w) = -\beta(v, w)$는 스칼라 $-1$을 꺼낸 것이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)).

**1의 증명.** (i) 쌍선형과 (교대)에 의해
$$
\begin{aligned}
0_L &= [x + y, x + y] \\
&= [x, x] + [x, y] \\
&\quad + [y, x] + [y, y] \\
&= [x, y] + [y, x]
\end{aligned}
$$
이므로 $[y, x] = -[x, y]$이다. 나머지는 쓰는 사실이다. (ii) (i)에 의해 $[y, [z, x]] = -[y, [x, z]]$이고 $[z, [x, y]] = -[[x, y], z]$이다. 이것을 야코비 항등식에 넣고 옮기면 된다.

(iii) 모든 $x$에서 $\beta(x, x) = 0_V$이면 (i)의 첫 계산이 그대로 되어 $\beta(y, x) = -\beta(x, y)$이다. 거꾸로 이 등식이 모든 $x$, $y$에서 성립하면 $y = x$로 두어 $\beta(x, x) = -\beta(x, x)$, 곧 $(1 + 1)\beta(x, x) = 0_V$이고, $1 + 1 \ne 0$이므로 체 위의 벡터공간의 (1)의 (ii)에 의해 $\beta(x, x) = 0_V$이다. $\mathbb{R}$에서 $1 + 1 = 2 \ne 0$이고, $\mathbb{C}$에서 $1 + 1 = \iota(2) \ne 0$이다([[complex-field|복소수체]]의 (2)의 (i)).

**2의 증명.** (ii) $L(V, V)$는 벡터공간이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (i), (ii)에 의해 $S \circ T$는 $S$와 $T$에 대하여 쌍선형이다. 따라서 $T \circ S$도, 둘의 차 $[S, T]$도 $(S, T)$에 대하여 쌍선형이다. $[S, S] = S \circ S - S \circ S = o$이다. $R, S, T \in L(V, V)$에 대하여 합성을 $RST$처럼 이어 쓰면(결합법칙은 같은 항목의 (2)의 (iii)),
$$
\begin{aligned}
[R, [S, T]] &= RST - RTS \\
&\quad - STR + TSR, \\
[S, [T, R]] &= STR - SRT \\
&\quad - TRS + RTS, \\
[T, [R, S]] &= TRS - TSR \\
&\quad - RST + SRT
\end{aligned}
$$
이다. 여섯 가지 곱 $RST$, $RTS$, $STR$, $SRT$, $TRS$, $TSR$가 저마다 부호 $+$로 한 번, $-$로 한 번 나오므로 셋의 합은 $o$이다.

(i) 행렬의 곱도 쌍선형이고 결합법칙을 만족하므로([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)) (ii)의 계산이 그대로 된다. $AB - BA = O$인 것은 정확히 $AB = BA$일 때이다. (iii) 이 함수는 선형이고(체 위의 행렬과 선형사상의 (3)의 (iii)) 전단사이며(같은 항목의 (4)), $T_{AB} = T_A \circ T_B$이므로(같은 항목의 (5)) $T_{[A, B]} = T_{AB} - T_{BA} = [T_A, T_B]$이다.

**3의 증명.** 모든 값이 $0_V$인 함수는 쌍선형이고, (교대)와 야코비 항등식의 왼쪽은 모두 $0_V$이다. $L$이 빈 열로 생성되면 $L = \{0_L\}$이고, $x_1$ 하나로 생성되면 $L$의 원소 $\alpha x_1$, $\gamma x_1$에서 $[\alpha x_1, \gamma x_1] = \alpha\gamma[x_1, x_1] = 0_L$이다. $n = 1$이면 $1 \times 1$ 행렬 $A$, $B$에서 $AB$와 $BA$의 성분은 $a_{1,1}b_{1,1}$과 $b_{1,1}a_{1,1}$로 같다. $n \ge 2$이면, $(1, 1)$ 성분만 $1$이고 나머지가 $0$인 $A$와 $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 $B$에서 $AB = B$이고 $BA = O$이므로 $[A, B] = B \ne O$이다.

**4의 증명.** (i) $w = y \times z$로 두고 $(j, p, q)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나라 하자. $(p, q, j)$와 $(q, j, p)$도 이 셋 가운데 있으므로, 외적의 정의에 의해 $w_p = y_q z_j - y_j z_q$이고 $w_q = y_j z_p - y_p z_j$이다. 그래서 $x \times w$의 $j$에서의 값은
$$
\begin{aligned}
&x_p w_q - x_q w_p \\
&= y_j(x_p z_p + x_q z_q) \\
&\quad - z_j(x_p y_p + x_q y_q) \\
&= y_j(x_j z_j + x_p z_p + x_q z_q) \\
&\quad - z_j(x_j y_j + x_p y_p + x_q y_q) \\
&= \langle x, z \rangle y_j - \langle x, y \rangle z_j
\end{aligned}
$$
이다. 둘째 등호에서는 $x_j y_j z_j$를 더하고 뺐다. $j$는 $1$, $2$, $3$ 모두가 될 수 있으므로 등식이 성립한다.

(ii) $\mathbb{R}^3$은 $\mathbb{R}$ 위의 벡터공간이다(체 위의 벡터공간의 (3)의 (iii)). 쌍선형과 (교대)는 [[cross-product|외적]]의 (1)의 (i), (ii)이다. (i)을 세 번 쓰면
$$
\begin{aligned}
x \times (y \times z) &= \langle x, z \rangle y - \langle x, y \rangle z, \\
y \times (z \times x) &= \langle y, x \rangle z - \langle y, z \rangle x, \\
z \times (x \times y) &= \langle z, y \rangle x - \langle z, x \rangle y
\end{aligned}
$$
이고, 내적의 대칭성에 의해 셋의 합은 $0$이다. $e_1 \times e_2 = e_3 \ne 0$이므로(외적의 (8)) 가환이 아니다.

**5의 증명.** (i) 제한한 함수의 값은 모두 $W$에 속하고, $W$의 연산은 $L$의 연산을 제한한 것이므로 세 조건은 $L$에서의 등식이 그대로 준다. (ii) $[y, x] = -[x, y] \in W$이다. $x \in W$인 경우만 보면 부분 리 대수의 조건이다. $\{0_L\}$은 (1)의 (i)에 의해, $L$은 괄호의 값이 $L$에 속하므로 아이디얼이다. $L$이 가환이면 괄호의 값 $0_L$은 모든 부분공간에 속한다. (iii) 부분 리 대수이면 $w_j, w_k \in W$이므로 $[w_j, w_k] \in W$이다. 거꾸로 조건이 성립한다고 하자. $j > k$이면 $[w_j, w_k] = -[w_k, w_j] \in W$이고 $j = k$이면 $0_L \in W$이므로 모든 $j$, $k$에서 $[w_j, w_k] \in W$이다. $W$의 두 원소는 $w_1, \dots, w_r$의 일차결합이고, 쓰는 사실에 의해 그 괄호는 $[w_j, w_k]$들의 일차결합이므로 $W$에 속한다.

**6의 증명.** [[trace-over-a-field|체 위의 대각합]]의 (1), (3)에 의해 $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$이다. $\mathfrak{sl}_n(F)$는 선형사상 $\operatorname{tr}$의 핵이므로 부분공간이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)), 괄호의 값은 모두 $\mathfrak{sl}_n(F)$에 속하므로 아이디얼이다. $n = 1$이면 $\operatorname{tr} A = a_{1,1}$이다.

**7의 증명.** (i) 항등함수와 합성은 선형이고(체 위의 선형사상과 핵의 (1)), $\psi(\varphi([x, y])) = \psi([\varphi(x), \varphi(y)]) = [\psi(\varphi(x)), \psi(\varphi(y))]$이다. $\varphi$가 동형사상이면 $\varphi^{-1}$은 선형이고 전단사이며(같은 항목의 (4)), $u, v \in L'$에서 $x = \varphi^{-1}(u)$, $y = \varphi^{-1}(v)$로 두면 $\varphi([x, y]) = [u, v]$이므로 $\varphi^{-1}([u, v]) = [x, y]$이다. (ii) 핵과 상은 부분공간이다. $x \in L$이고 $y \in \operatorname{Ker} \varphi$이면 $\varphi([x, y]) = [\varphi(x), 0_{L'}] = 0_{L'}$이다. 상의 두 원소 $\varphi(x)$, $\varphi(y)$의 괄호는 $\varphi([x, y])$이다. (iii) 준동형이면 조건은 그 특별한 경우이다. 거꾸로 조건이 성립하면 (1)의 (i)과 (교대)에 의해 모든 $j$, $k$에서 등식이 성립한다. $x = \sum_{j} \alpha_j x_j$, $y = \sum_{k} \gamma_k x_k$이면 쓰는 사실과 $\varphi$의 선형성에 의해
$$
\begin{aligned}
&\varphi([x, y]) \\
&= \sum_{j=1}^{r} \sum_{k=1}^{r} \alpha_j \gamma_k \varphi([x_j, x_k]) \\
&= \sum_{j=1}^{r} \sum_{k=1}^{r} \alpha_j \gamma_k [\varphi(x_j), \varphi(x_k)] \\
&= [\varphi(x), \varphi(y)]
\end{aligned}
$$
이다.

**8의 증명.** (i) $(V, +)$는 그대로 아벨군이다. $\iota(cd) = \iota(c)\iota(d)$, $\iota(c + d) = \iota(c) + \iota(d)$, $\iota(1) = 1$이므로(복소수체의 (2)) $\mathbb{C}$ 위의 스칼라배의 네 조건에서 스칼라를 $\iota(c)$, $\iota(d)$로 두면 $\mathbb{R}$ 위의 네 조건이 된다. 부분공간과 선형사상의 조건도 모든 복소수 스칼라에서 성립하면 $\iota(c)$ 꼴인 스칼라에서 성립한다. (ii) 쌍선형도 같은 까닭으로 $\mathbb{R}$ 위에서 성립하고, (교대)와 야코비 항등식은 덧셈과 괄호만 쓰므로 같은 등식이다. 나머지는 (i)과, 괄호에 관한 조건이 스칼라를 쓰지 않는다는 것에서 나온다.

**9의 증명.** (i) $x$를 고정하면 $[x, y]$는 $y$에 대하여 선형이다. (ii) $[x, y]$는 $x$에 대하여도 선형이므로 $\operatorname{ad}$는 선형이다. $z \in L$에서 (1)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{ad}([x, y])z = [[x, y], z] \\
&= [x, [y, z]] - [y, [x, z]] \\
&= [\operatorname{ad}(x), \operatorname{ad}(y)]z
\end{aligned}
$$
이다. (iii) $\operatorname{ad}(x)$가 영사상인 것은 정확히 모든 $y$에서 $[x, y] = 0_L$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 행렬이 생성하는 부분 리 대수]
$\mathfrak{sl}_2(\mathbb{R})$에서
$$
\begin{aligned}
H &= \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
X &= \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
라 합시다. $HX = X$이고 $XH = -X$이므로 $[H, X] = 2X$입니다. (5)의 (iii)에 의해 $W = \operatorname{span}_{\mathbb{R}}(H, X)$는 부분 리 대수입니다. $W$의 원소는 대각합이 $0$인 $2 \times 2$ 위삼각행렬입니다. $W$는 $\mathfrak{sl}_2(\mathbb{R})$의 아이디얼은 아닙니다. $(2, 1)$ 성분만 $1$이고 나머지가 $0$인 $Y$에서 $YH = Y$, $HY = -Y$이므로 $[Y, H] = 2Y$이고, 이것은 위삼각행렬이 아닙니다.
:::

:::example[외적의 리 대수에서 괄호의 결합법칙]
(4)의 리 대수 $\mathbb{R}^3$에서 $e_1 \times (e_1 \times e_2) = e_1 \times e_3 = -e_2$이지만 $(e_1 \times e_1) \times e_2 = 0 \times e_2 = 0$입니다. 그래서 이 리 대수의 괄호는 결합법칙을 만족하지 않습니다. 야코비 항등식에 $x = y = e_1$, $z = e_2$를 넣으면 세 항은 $-e_2$, $e_1 \times (e_2 \times e_1) = e_2$, $e_2 \times (e_1 \times e_1) = 0$이고 합은 $0$입니다.
:::

:::counterexample[표수가 2인 체에서 부호 조건만 만족하는 쌍선형 연산]
$F = \mathbb{Z}_2$는 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)) $1 + 1 = 0$입니다. $V = F^2$에서 $\beta(x, y) = x_1 y_1 e_2$라 합시다. $\beta$는 쌍선형이고 $\beta(y, x) = \beta(x, y) = -\beta(x, y)$입니다. $\beta$의 값은 첫째 성분이 $0$이므로 $\beta(x, \beta(y, z)) = 0$이고, 야코비 항등식의 세 항이 모두 $0$입니다. 그러나 $\beta(e_1, e_1) = e_2 \ne 0$이므로 $V$는 $\beta$에 관하여 리 대수가 아닙니다. (1)의 (iii)에서 $1 + 1 \ne 0$을 뺄 수 없습니다.
:::

:::counterexample[리 대수의 아이디얼이지만 환의 아이디얼이 아닌 것]
$n = 2$, $F = \mathbb{R}$이라 합시다. (6)에 의해 $\mathfrak{sl}_2(\mathbb{R})$은 리 대수 $\mathfrak{gl}_2(\mathbb{R})$의 아이디얼입니다. 그러나 행렬의 [[ring-examples|환]] $M_2(\mathbb{R})$의 아이디얼은 아닙니다. 첫 예시의 $X$, $Y$에서 $X \in \mathfrak{sl}_2(\mathbb{R})$이지만 $XY$는 $(1, 1)$ 성분만 $1$이고 나머지가 $0$인 행렬이어서 대각합이 $1$입니다. 두 곱의 차 $XY - YX = H$는 대각합이 $0$입니다.
:::

## 확인 질문

:::check[대각합 $\operatorname{tr} : \mathfrak{gl}_n(F) \to F$는 리 대수 준동형인가? ($F$는 (3)처럼 괄호를 $0$으로 둔 가환 리 대수로 본다.)]
그렇습니다. $\operatorname{tr}$는 선형이고, (6)에 의해 $\operatorname{tr}[A, B] = 0$이며 오른쪽의 괄호 $[\operatorname{tr} A, \operatorname{tr} B]$도 $0$입니다. 그 핵이 $\mathfrak{sl}_n(F)$이므로 (7)의 (ii)로도 $\mathfrak{sl}_n(F)$가 아이디얼임을 알 수 있습니다.
:::

:::check[$W = \operatorname{span}_{\mathbb{R}}(e_1, e_2)$는 외적의 리 대수 $\mathbb{R}^3$의 부분 리 대수인가?]
아닙니다. $e_1 \times e_2 = e_3 \notin W$입니다. 반면 $1$차원 부분공간 $\operatorname{span}_{\mathbb{R}}(u)$는 $u \times u = 0$이므로 (5)의 (iii)에 의해 부분 리 대수입니다.
:::
