---
title: 군대수
title_en: The Group Algebra of a Finite Group
aliases: [군환, 군대수의 보편 성질, 증강 사상, 증강 아이디얼, 자명 가군, 합성곱 대수, group algebra, group ring, augmentation ideal, convolution algebra]
kind: definition
field: ring-theory
msc: ["16S34", "20C05"]
level: undergrad
summary: 유한군 위의 함수 공간에 합성곱을 곱셈으로 주어 군의 원소를 기저로 하는 대수를 만든다. 이 대수 위의 왼쪽 가군은 군이 선형으로 작용하는 벡터공간과 같고, 복소수체 위에서는 군의 표현과 같다. 계수의 합을 읽는 준동형과 그 핵의 기저도 구한다.
requires: [group, field, center-and-opposite-ring, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, general-linear-group-of-a-vector-space, group-homomorphism, left-module, homomorphism-of-left-modules, representation-of-a-group, subrepresentation, intertwining-map, composition-series-of-a-left-module, irreducible-representation, permutation-representation, cyclic-subgroup, minimal-polynomial-in-a-finite-dimensional-algebra, sums-over-a-finite-group]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 1.6 의 5번, Definition 1.7 뒤의 글, p.7; Example 1.19 의 3번, p.10; 3장의 첫머리, p.33; 3.1절, Proposition 3.2 의 증명, p.34; 3.2절, Corollary 3.6 뒤의 Exercise 의 힌트, p.35"
    checked: original
    note: "출처는 군의 원소를 기저로 하는 대수로 군대수를 소개하고, 그 표현이 군의 표현과 같은 것이라고 적는다. 이 항목은 군이 유한일 때만 다루고, 이미 있는 유한집합 위의 함수 공간에 합성곱을 주어 만든다. 군대수가 가환인 것이 군이 가환일 때와 같다는 (1)의 (iii)은 Definition 1.7 뒤에 증명 없이 적혀 있다. (6)의 ε 과 N 은 Proposition 3.2 의 증명에 나오는 두 준동형 ε 과 Λ 의 값 Λ(1) 이고, 거기에 ε(N) = |G| 가 있다. 위수가 체에서 0 일 때 N² = 0 이라는 것은 p.35 의 힌트에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한집합인 [[group|군]]이고 $e$가 그 항등원이며 $k$가 [[field|체]]라 하자. $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이고, 반대환도 그 항목의 것이다. $k$ 위의 벡터공간 $k^G$와 한 점의 함수 $e_g$($g \in G$)는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이고, 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 벡터공간 $V$의 일반선형군 $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 것이다.

**군대수.** 벡터공간 $k^G$에, $f, h \in k^G$와 $x \in G$에 대하여
$$
(f \ast h)(x) = \sum_{g \in G} f(g)\,h(g^{-1}x)
$$
인 곱셈 $\ast$를 준 것을 $G$의 $k$ 위의 **군대수**(group algebra)라 하고 $k[G]$로 쓴다. $e_g$를 줄여서 $g$로 쓰고, $g$에서의 값이 $a_g$인 함수를 $\sum_{g \in G} a_g g$로 쓴다. 곱의 기호 $\ast$도 줄인다.

**자명 가군.** 모든 $g \in G$에서 $gv = v$인 왼쪽 $k[G]$-가군 $V$를 **자명**(trivial)하다고 한다. 아래 (3)에 의해 $k$ 위의 벡터공간마다 이런 구조가 하나 있고, 벡터공간 $k$를 자명한 왼쪽 $k[G]$-가군으로 본 것을 **자명 가군** $k$라 한다.

다음이 성립한다.

1. (대수)
   - (i) $g, h \in G$이면 $k[G]$에서 $e_ge_h = e_{gh}$이다. $k[G]$는 단위원 $e_e$를 갖고 $c$를 $c\,e_e$로 보내는 함수를 구조 사상으로 하는 $k$-대수이며, $\dim_k k[G] = |G|$이고 $G$의 원소를 늘어놓은 열이 그 기저이다.
   - (ii) $g$를 $e_g$로 보내는 함수는 $k[G]$의 가역원의 군 $k[G]^{\times}$로 가는 단사인 [[group-homomorphism|군 준동형]]이다.
   - (iii) $k[G]$가 가환환인 것은 정확히 $G$가 아벨군일 때이다.
2. (보편 성질) $A$가 $k$-대수이고 $u : G \to A^{\times}$가 군 준동형이면, 모든 $g \in G$에서 $\widehat{u}(g) = u(g)$인 $k$-대수 준동형 $\widehat{u} : k[G] \to A$가 정확히 하나 있고
   $$
   \widehat{u}\Bigl(\sum_{g \in G} a_g g\Bigr) = \sum_{g \in G} a_g\,u(g)
   $$
   이다.
3. (가군과 표현)
   - (i) $V$가 왼쪽 $k[G]$-[[left-module|가군]]이면, $v$를 $gv$로 보내는 함수를 $\rho(g)$로 쓸 때 $\rho : G \to GL(V)$는 군 준동형이다. 거꾸로 $V$가 $k$ 위의 벡터공간이고 $\rho : G \to GL(V)$가 군 준동형이면, $k$의 스칼라배를 그대로 두고 $gv = \rho(g)(v)$인 왼쪽 $k[G]$-가군 구조가 $V$에 정확히 하나 있다.
   - (ii) $V$의 부분집합 $W$가 부분가군인 것은 정확히 $W$가 부분공간이고 모든 $g \in G$, $w \in W$에서 $gw \in W$일 때이다. 왼쪽 $k[G]$-가군 사이의 함수 $T : V \to V'$이 $k[G]$-[[homomorphism-of-left-modules|준동형]]인 것은 정확히 $T$가 $k$-선형이고 모든 $g \in G$, $v \in V$에서 $T(gv) = g\,T(v)$일 때이다.
   - (iii) $k = \mathbb{C}$이면, 유한차원인 왼쪽 $\mathbb{C}[G]$-가군은 (i)에 의해 $G$의 [[representation-of-a-group|표현]]과 같다. 이때 부분가군은 [[subrepresentation|부분표현]], 준동형은 [[intertwining-map|얽힘 사상]], [[composition-series-of-a-left-module|단순가군]]은 [[irreducible-representation|기약 표현]]이고, 왼쪽 가군 $\mathbb{C}[G]$는 [[permutation-representation|정칙 표현]]이다.
4. (반대환) $\sum_{g \in G} a_g g$를 $\sum_{g \in G} a_g g^{-1}$로 보내는 함수는 $k$-대수의 동형사상 $k[G] \to k[G]^{\mathrm{op}}$이다.
5. (순환군) $G$가 $g$가 생성하는 [[cyclic-subgroup|순환군]]이고 $n = |G|$이면, $f$를 $f(g)$로 보내는 함수는 $k$-대수의 동형 $k[X]/(X^n - 1)k[X] \cong k[G]$를 준다. $f(g)$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 대입이다.
6. (계수의 합) $\varepsilon\bigl(\sum_{g \in G} a_g g\bigr) = \sum_{g \in G} a_g$인 함수 $\varepsilon : k[G] \to k$를 **증강 사상**(augmentation)이라 하고, 그 핵을 **증강 아이디얼**(augmentation ideal)이라 한다. 증강 아이디얼을 $I_G$로 쓰고 $N = \sum_{g \in G} g \in k[G]$라 하자.
   - (i) $\varepsilon$은 전사인 $k$-대수 준동형이다. $I_G$는 $k[G]$의 양쪽 아이디얼이고 $k[G]/I_G \cong k$이다. $x \in k[G]$는 자명 가군 $k$에 $\varepsilon(x)$를 곱하는 것으로 작용한다.
   - (ii) $e$와 다른 $g \in G$의 $g - e$를 늘어놓은 열은 $I_G$의 기저이고 $\dim_k I_G = |G| - 1$이다.
   - (iii) $x \in k[G]$이면 $xN = Nx = \varepsilon(x)N$이다. 특히 모든 $g \in G$에서 $gN = N$이고, $N^2 = |G| \cdot N$이다. 모든 $g \in G$에서 $gx = x$인 $x \in k[G]$는 정확히 $cN$($c \in k$)이다.
:::

:::english
Let $G$ be a group which is a finite set, with identity $e$, and let $k$ be a field. The conventions on $k$-algebras are those of (6) of the entry on the center and the opposite ring, which also defines the opposite ring. The vector space $k^G$ over $k$ and the functions $e_g$ ($g \in G$) supported at one point are those of the entry on function spaces on a finite set, and $\sum_{g \in G}$ is the sum over a finite set with values in an abelian group. The general linear group $GL(V)$ of a vector space $V$ is that of the entry with this name.

**The group algebra.** The vector space $k^G$ with the multiplication $\ast$ given, for $f, h \in k^G$ and $x \in G$, by
$$
(f \ast h)(x) = \sum_{g \in G} f(g)\,h(g^{-1}x)
$$
is called the **group algebra** of $G$ over $k$ and written $k[G]$. We abbreviate $e_g$ to $g$, and write $\sum_{g \in G} a_g g$ for the function whose value at $g$ is $a_g$. The symbol $\ast$ is omitted as well.

**The trivial module.** A left $k[G]$-module $V$ with $gv = v$ for all $g \in G$ is called **trivial**. By (3) below every vector space over $k$ has exactly one such structure, and the vector space $k$ regarded as a trivial left $k[G]$-module is called the **trivial module** $k$.

The following hold.

1. (Algebra)
   - (i) If $g, h \in G$, then $e_ge_h = e_{gh}$ in $k[G]$. $k[G]$ is a $k$-algebra with identity $e_e$ whose structure map sends $c$ to $c\,e_e$; $\dim_k k[G] = |G|$, and the elements of $G$, listed in some order, form a basis.
   - (ii) The function sending $g$ to $e_g$ is an injective group homomorphism into the group $k[G]^{\times}$ of units of $k[G]$.
   - (iii) $k[G]$ is commutative exactly when $G$ is abelian.
2. (Universal property) If $A$ is a $k$-algebra and $u : G \to A^{\times}$ is a group homomorphism, there is exactly one $k$-algebra homomorphism $\widehat{u} : k[G] \to A$ with $\widehat{u}(g) = u(g)$ for all $g \in G$, and
   $$
   \widehat{u}\Bigl(\sum_{g \in G} a_g g\Bigr) = \sum_{g \in G} a_g\,u(g).
   $$
3. (Modules and representations)
   - (i) If $V$ is a left $k[G]$-module and $\rho(g)$ denotes the function sending $v$ to $gv$, then $\rho : G \to GL(V)$ is a group homomorphism. Conversely, if $V$ is a vector space over $k$ and $\rho : G \to GL(V)$ is a group homomorphism, there is exactly one left $k[G]$-module structure on $V$ which keeps the scalar multiplication by $k$ and satisfies $gv = \rho(g)(v)$.
   - (ii) A subset $W$ of $V$ is a submodule exactly when $W$ is a subspace and $gw \in W$ for all $g \in G$, $w \in W$. A function $T : V \to V'$ between left $k[G]$-modules is a $k[G]$-homomorphism exactly when $T$ is $k$-linear and $T(gv) = g\,T(v)$ for all $g \in G$, $v \in V$.
   - (iii) If $k = \mathbb{C}$, the finite-dimensional left $\mathbb{C}[G]$-modules are, by (i), the same as the representations of $G$. Submodules are then subrepresentations, homomorphisms are intertwining maps, simple modules are irreducible representations, and the left module $\mathbb{C}[G]$ is the regular representation.
4. (Opposite ring) The function sending $\sum_{g \in G} a_g g$ to $\sum_{g \in G} a_g g^{-1}$ is an isomorphism of $k$-algebras $k[G] \to k[G]^{\mathrm{op}}$.
5. (Cyclic groups) If $G$ is a cyclic group generated by $g$ and $n = |G|$, the function sending $f$ to $f(g)$ gives an isomorphism of $k$-algebras $k[X]/(X^n - 1)k[X] \cong k[G]$. Here $f(g)$ is the substitution of the entry on elements of finite-dimensional algebras and minimal polynomials.
6. (Sum of the coefficients) The function $\varepsilon : k[G] \to k$ with $\varepsilon\bigl(\sum_{g \in G} a_g g\bigr) = \sum_{g \in G} a_g$ is called the **augmentation**, and its kernel the **augmentation ideal**. Write $I_G$ for the augmentation ideal, and let $N = \sum_{g \in G} g \in k[G]$.
   - (i) $\varepsilon$ is a surjective $k$-algebra homomorphism. $I_G$ is a two-sided ideal of $k[G]$ and $k[G]/I_G \cong k$. An element $x \in k[G]$ acts on the trivial module $k$ as multiplication by $\varepsilon(x)$.
   - (ii) The elements $g - e$ for $g \in G$ other than $e$, listed in some order, form a basis of $I_G$, and $\dim_k I_G = |G| - 1$.
   - (iii) If $x \in k[G]$, then $xN = Nx = \varepsilon(x)N$. In particular $gN = N$ for all $g \in G$, and $N^2 = |G| \cdot N$. The elements $x \in k[G]$ with $gx = x$ for all $g \in G$ are exactly the $cN$ with $c \in k$.
:::

## 직관

군의 원소끼리는 곱할 수 있지만 더할 수는 없습니다. 군대수는 덧셈을 억지로 만들어 준 것입니다. $G$의 원소를 기저로 하는 벡터공간을 만들고, 기저끼리는 군에서처럼 곱하고, 나머지는 분배법칙으로 펼칩니다. $\bigl(\sum a_g g\bigr)\bigl(\sum b_h h\bigr)$를 펼쳐 $x$의 계수를 모으면 $gh = x$, 곧 $h = g^{-1}x$인 항들이므로 정의의 식이 나옵니다. 다항식을 곱할 때 같은 차수의 항을 모으는 것과 같은 계산입니다.

이렇게 만드는 까닭은 (3)입니다. 군이 벡터공간에 선형으로 작용하면 그 작용들을 더하고 스칼라배할 수도 있습니다. 그것까지 한꺼번에 담은 환이 군대수이고, 군의 표현을 살피는 일은 환 위의 가군을 살피는 일이 됩니다. 그래서 반단순환과 근기에 관한 정리를 군에 쓸 수 있습니다.

(6)의 $N$은 군의 원소를 모두 더한 것입니다. 어떤 $g$를 곱해도 더하는 순서만 바뀌므로 $N$은 변하지 않습니다. $N^2 = |G| \cdot N$이라는 식은 작아 보이지만, $|G|$가 $k$에서 $0$이 되는지에 따라 군대수의 모양이 갈리는 까닭이 여기에 있습니다.

## 증명

:::idea
곱이 두 변수에 대해 선형이므로 등식은 기저 $e_g$에서만 확인하면 된다. 기저의 곱은 군의 곱이다. (2)도 기저의 상을 정하면 선형사상이 하나로 정해지는 데서 나온다.
:::

:::hint
(5)에서는 $1, g, \dots, g^{n-1}$이 $k[G]$의 기저라는 데서 $g$의 최소다항식을 읽는다. (6)의 (iii)에서 마지막 문장은 함수로 보면 쉽다. $gx = x$는 모든 $h$에서 $x(g^{-1}h) = x(h)$라는 뜻이다.
:::

:::proof
**1의 증명.** (i) $x \in G$에서 $(e_g \ast e_h)(x) = \sum_{t \in G} e_g(t)\,e_h(t^{-1}x) = e_h(g^{-1}x)$이고, 이것은 $x = gh$일 때 $1$, 아닐 때 $0$이다. 따라서 $e_g \ast e_h = e_{gh}$이다. 정의의 식에서 $\ast$는 $f$와 $h$ 각각에 대해 $k$-선형이다. 그러므로 $(f \ast h) \ast l$과 $f \ast (h \ast l)$은 각 변수에 대해 선형이고, $f = e_a$, $h = e_b$, $l = e_c$일 때 둘 다 $e_{abc}$이다. 유한집합 위의 함수 공간의 (6)에 의해 한 점의 함수들에서 같은 두 선형사상은 같으므로, 변수마다 이것을 쓰면 결합법칙을 얻는다. 같은 방법으로 $e_e \ast f = f = f \ast e_e$이다. 분배법칙은 선형성에 들어 있고, $e_e(e) = 1$이므로 $e_e \ne 0$이다. $c \in k$이면 $(c\,e_e) \ast f = cf = f \ast (c\,e_e)$이므로 $c$를 $c\,e_e$로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 스칼라배는 $k^G$의 것이다. 기저와 차원은 유한집합 위의 함수 공간의 (4)이다.

(ii) $e_ge_{g^{-1}} = e_e = e_{g^{-1}}e_g$이므로 $e_g$는 가역원이고, (i)에 의해 군 준동형이다. $g \ne h$이면 $e_g \ne e_h$이다.

(iii) $k[G]$가 가환환이면 $e_{gh} = e_{hg}$이므로 $gh = hg$이다. $G$가 아벨군이면 기저끼리 교환되고, 곱이 두 변수에 대해 선형이므로 모든 원소가 교환된다.

**2의 증명.** 유한집합 위의 함수 공간의 (6)에 의해 $\widehat{u}(e_g) = u(g)$인 $k$-선형사상 $\widehat{u} : k[G] \to A$가 정확히 하나 있고 적은 식으로 주어진다. $\widehat{u}(e_e) = u(e) = 1$이고 $\widehat{u}(e_ge_h) = u(gh) = u(g)u(h) = \widehat{u}(e_g)\widehat{u}(e_h)$이다. $\widehat{u}(xy)$와 $\widehat{u}(x)\widehat{u}(y)$는 $x$와 $y$ 각각에 대해 선형이고 기저에서 같으므로 언제나 같다. $\widehat{u}(c\,e_e) = c \cdot 1$이므로 $\widehat{u}$는 $k$-대수 준동형이다. $k$-대수 준동형은 $k$-선형이므로 하나뿐이다.

**3의 증명.** (i) $V$가 왼쪽 $k[G]$-가군이면 왼쪽 가군의 (10)의 (i)에 의해 $\rho(g)$는 $k$-선형이다. $\rho(g)\rho(h) = \rho(gh)$이고 $\rho(e) = i_V$이므로 $\rho(g)$는 역함수 $\rho(g^{-1})$을 갖고 $\rho : G \to GL(V)$는 군 준동형이다. 거꾸로 $\rho$가 주어지면
$$
\lambda\Bigl(\sum_{g \in G} a_g g\Bigr) = \sum_{g \in G} a_g\,\rho(g) \in L(V, V)
$$
로 정한다. $\lambda$는 $k$-선형이고 $\lambda(e) = i_V$이며, (2)의 증명과 같은 계산으로 $\lambda(xy) = \lambda(x) \circ \lambda(y)$이다. 왼쪽 가군의 (10)의 (ii)에 의해 $xv = \lambda(x)(v)$는 스칼라배를 그대로 둔 왼쪽 $k[G]$-가군 구조이다. $\bigl(\sum a_g g\bigr)v = \sum a_g(gv)$이므로 이런 구조는 하나뿐이다.

(ii) 부분가군은 부분공간이고 $gw \in W$를 만족한다. 거꾸로 $W$가 이 두 조건을 만족하면 $\bigl(\sum a_g g\bigr)w = \sum a_g(gw) \in W$이다. $k[G]$-준동형은 왼쪽 가군의 준동형의 (8)의 (ii)에 의해 $k$-선형이고, 거꾸로 $T$가 $k$-선형이고 $T(gv) = gT(v)$이면 $T\bigl(\sum a_g(gv)\bigr) = \sum a_g\,gT(v)$이다.

(iii) 표현은 유한차원 벡터공간 $V$와 군 준동형 $G \to GL(V)$의 쌍이므로 (i)에 의해 유한차원 왼쪽 $\mathbb{C}[G]$-가군과 같다. (ii)의 두 조건은 $G$-불변 부분공간과 얽힘 사상의 정의이고, 단순가군과 기약 표현은 둘 다 영이 아니면서 그런 부분공간이 둘뿐이라는 뜻이다. $\mathbb{C}[G]$에서 $g$를 왼쪽에 곱하면 $e_x$가 $e_{gx}$로 가므로 정칙 표현이다.

**4의 증명.** $S(e_g) = e_{g^{-1}}$인 $k$-선형사상 $S$는 적은 함수이다. $S(e_ge_h) = e_{h^{-1}g^{-1}} = S(e_h)S(e_g)$이므로 선형성에 의해 $S(xy) = S(y)S(x)$이고, $S(e_e) = e_e$이다. 환의 중심과 중심화, 반대환의 (3)의 (iv)에 의해 $S$는 환 준동형 $k[G] \to k[G]^{\mathrm{op}}$이고 $k$-선형이므로 $k$-대수 준동형이다. $S \circ S$가 항등함수이므로 전단사이다.

**5의 증명.** $\operatorname{ord}(g) = n$이고 $G = \{e, g, \dots, g^{n-1}\}$이므로 $1, g, \dots, g^{n-1}$은 $k[G]$의 기저이다. 따라서 $f(g) = 0$이고 차수가 $n$보다 작은 다항식 $f$는 영다항식뿐이고, $g$의 최소다항식 $m_g$는 $\deg m_g \ge n$이다. $X^n - 1$에 $g$를 대입하면 $0$이므로 $m_g \mid X^n - 1$이고, 둘 다 모닉이고 차수가 $n$이어서 $m_g = X^n - 1$이다. $k[g]$는 기저를 모두 포함하므로 $k[G]$이다. 유한차원 대수의 원소와 최소다항식의 (3)이 적은 동형을 준다.

**6의 증명.** (i) 모든 $g$를 $1$로 보내는 준동형 $G \to k^{\times}$에 (2)를 쓴 것이 $\varepsilon$이다. $c \in k$이면 $\varepsilon(ce) = c$이므로 전사이고, 핵은 양쪽 아이디얼이며 $k[G]/I_G \cong k$이다. $x = \sum a_g g$와 $c \in k$에 대하여 자명 가군에서 $xc = \sum a_g(gc) = \varepsilon(x)c$이다.

(ii) $\varepsilon(g - e) = 0$이다. $\sum a_g g \in I_G$이면 $a_e = -\sum_{g \ne e} a_g$이므로 $\sum a_g g = \sum_{g \ne e} a_g(g - e)$이다. 또 $\sum_{g \ne e} a_g(g - e) = 0$이면 $g \ne e$에서의 계수가 $a_g$이므로 모든 $a_g = 0$이다.

(iii) $h \in G$이면 $hN = \sum_{g \in G} hg = N$이고 $Nh = \sum_{g \in G} gh = N$이다([[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)). $x = \sum a_h h$에 대하여 더하면 $xN = \varepsilon(x)N = Nx$이고, $\varepsilon(N) = |G| \cdot 1$이다. $x \in k[G]$를 함수로 보면 $(gx)(h) = x(g^{-1}h)$이다. 모든 $g$에서 $gx = x$이면 $h = g$로 두어 $x(e) = x(g)$이므로 $x$는 상수함수이고 $x = x(e)N$이다. 거꾸로 $g(cN) = cN$이다.
:::

## 예시와 반례

:::example[원소가 두 개인 군]
$G = \{e, g\}$이고 $g^2 = e$이면 $k[G]$의 원소는 $a + bg$이고
$$
\begin{aligned}
&(a + bg)(c + dg) \\
&\quad = (ac + bd) + (ad + bc)g
\end{aligned}
$$
입니다. (5)에 의해 $k[X]/(X^2 - 1)k[X]$와 같은 대수입니다. $\varepsilon(a + bg) = a + b$이고 $I_G = k(g - e)$, $N = e + g$이며 $(g - e)N = 0$입니다.
:::

:::counterexample[값마다 곱하는 곱셈이 아니다]
함수 공간 $k^G$에는 값마다 곱하는 곱셈도 있습니다. 그 곱셈에서는 $e_g$와 $e_g$의 곱이 $e_g$이지만, 군대수에서는 $e_ge_g = e_{g^2}$입니다. $g \ne e$이면 $g^2 \ne g$이므로 두 곱은 다릅니다. 값마다 곱하는 곱셈에는 군의 구조가 전혀 들어 있지 않습니다.
:::

:::counterexample[원소가 둘 이상인 군의 군대수는 나눗셈환이 아니다]
$|G| \ge 2$이고 $g \ne e$이면 (6)의 (iii)에 의해 $(g - e)N = N - N = 0$입니다. $g - e \ne 0$이고 $N \ne 0$이므로 $k[G]$에는 곱해서 $0$이 되는 $0$ 아닌 두 원소가 있습니다.
:::

## 확인 질문

:::check[$G = \{e\}$이면 $k[G]$, $I_G$, $N$은 무엇인가?]
$k[G]$는 $1$차원이므로 $k$이고, $I_G = \{0\}$이며 $N = e = 1$입니다.
:::

:::check[$k[G]$의 가역원에는 $G$의 원소와 그 스칼라배만 있는가?]
그렇지 않습니다. $k = \mathbb{Q}$이고 $G = \{e, g\}$이면 $(2 + g)(2 - g) = 4 - g^2 = 3$이므로 $2 + g$는 가역원입니다.
:::
