---
title: 선형사상의 F[X]-가군
title_en: The F[X]-Module of a Linear Map
aliases: [선형사상이 정하는 가군, 행렬이 정하는 가군, V_T, Fⁿ_A, "F[X]-module of a linear operator", module of a matrix]
kind: definition
field: ring-theory
msc: ["13C05", "15A21"]
level: undergrad
summary: 체 F 위의 벡터공간 V 와 선형사상 T 에 대하여, V 의 덧셈과 f(T)v 를 스칼라배로 삼은 F[X]-가군 V_T 를 정의하고, 행렬 A 에는 Fⁿ_A 를 둔다. 스칼라를 상수 다항식으로 제한하면 처음의 벡터공간이 되고 X 는 T 로 작용하며, 모든 F[X]-가군은 X 를 곱하는 사상으로 이렇게 얻어진다. 부분가군은 T-불변 부분공간이고, 준동형은 T 와 S 를 맞바꾸는 선형사상이며, V_T 의 소멸 아이디얼은 T 의 소멸 아이디얼 I_T 이다. V 가 유한차원이면 V_T 는 유한생성이고 소멸 아이디얼은 m_T F[X] 이다.
requires: [function, injective-surjective-bijective, inverse-function, function-composition, adding-or-removing-an-element, mathematical-induction, field, ideal, quotient-ring, polynomial-ring, finite-products-in-a-commutative-ring, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring, module, modules-vector-spaces-and-abelian-groups, restriction-of-scalars, submodule, generated-submodule, module-homomorphism, module-homomorphism-examples, quotient-module, cyclic-module-and-annihilator]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Making Transformations into Modules 소절(subsec-fx): Proposition '$F[x]$-modules'(prop-fx-modules), source/main.ptx:17688–17716; 머리말 없는 remark, 17740–17749; Definition '$F[x]$-Module $V_g$'(def-fx-module-vg), 17751–17764; Proposition '$V_g$ is Actually a $F[x]$-Module'(prop-vg-is-actually-a-fx-module), 17766–17772; Example 'Special Case of $V_g$'(ex-special-case-of-v_g), 17774–17789; Example '$\\Mat_{2\\times 2}(\\Q)$'(ex-mat_2times-2q), 17791–17829; Proposition 'Equality of $F[x]$-Modules'(prop-equality-of-fx-modules), 17831–17839. The Cayley-Hamilton Theorem 절: Proposition '$g(A)=0$ iff $g(x)$ Annihilates $F^n_A$'(prop-ga0-iff-gx-annihilates-fn_a), 18209–18234; Definition 'Minimum Polynomial'(def-minimum-polynomial-linear-transformation), 18236–18244. Field Extensions 장, Field Extension Basics 절의 Degree of a Field Extension 소절: Example(exe-rxx21), 19218–19227"
    checked: original
    note: "출처 'F[x]-modules' 는 F[x]-가군과 'F-벡터공간과 T ∈ End_F(V)' 의 쌍 사이에 전단사가 있다고 진술하고(17692–17694), 증명에서 상수로 제한한 벡터공간 위의 T(v) = xv 가 선형임을 보이며(17701–17703), 거꾸로 대입 준동형 f(x) ↦ f(T) 를 따라 f(x)v = (f(T))(v) 로 가군을 만든다(17707–17712). 출처는 이어 같은 대응을 다시 적는다. F[x]-가군 M 을 상수로 제한해 본 벡터공간 M|_F 와 x 를 곱하는 사상 \\l_x 의 쌍 (M|_F, \\l_x) 을 만들고 'This process is reversible' 라 한 뒤(17742–17747), 유한차원 벡터공간 V 와 선형사상 g 에 대하여 (c_nx^n + ⋯ + c_0)v = c_n g^{∘n}(v) + ⋯ + c_0 v 로 F[x]-가군 V_g 를 정의한다(17754–17759). 이 항목의 V_T 와 같은 정의이고, 이 항목은 V 가 유한차원이라는 가정을 두지 않고 (6)의 (ii), (iii)에서만 쓴다. 'V_g is Actually a F[x]-Module' 의 증명은 출처에서 비어 있다(17766–17772). 출처 예 'Special Case of V_g' 는 행렬 A 에 대하여 f(x)·v = f(A)v 인 F^n_A 를 둔다(17780–17786. 17787 의 'f(x) ∈ k[x]' 는 F[x] 를 뜻한다). 이 항목의 (1)의 끝 문장이다. 출처 'Equality of F[x]-Modules' 는 두 대응이 서로 역이라는 것, 곧 M = (M|_F)_{\\l_x} 와 ((V_g)|_F, \\l_x) = (V, g) 를 진술하고 증명을 적지 않는다(17834–17835). 이 항목의 (2), (3)의 (i)이 이것이다. (3)의 (ii)(몫가군 F[X]/fF[X] 의 X 곱하기가 μ_X 라는 것)는 출처가 thm-rcf 의 증명에서 'the matrix representing \\l_x on F[x]/f_i' 로 쓰는 사상(17882)과 같다. 출처 'g(A)=0 iff g(x) Annihilates F^n_A' 는 g(A) = 0 인 것이 정확히 g 가 F^n_A 를 죽일 때라고 진술하고 e_i 를 넣어 증명하며, 따라서 최소다항식 mp_A 가 소멸 아이디얼의 모닉 생성원이라 한다(18212–18231). 출처 'Minimum Polynomial'(18236–18244)은 차원 n 인 공간 위의 g 에 대해서도 최소다항식이 ann_{F[x]}(V_g) 의 생성원이라 적는다. 이 항목의 (6)이 이것이다. 출처는 부분가군과 준동형을 이 대응으로 옮기는 (4), (5)를 따로 진술하지 않고(검색어 'invariant', 'homomorphism', 'commut' 로 17647–18626 을 찾았다. 이 장에는 연습문제 블록이 없다), (5)의 판정은 이웃 항목 similarity-and-isomorphism-of-modules 에서 쓴다. 예시 '실수 위의 대각행렬 diag(2, 3)이 정하는 가군'에서 한 원소가 가군 전체를 생성함을 일차결합으로 보이는 것은 출처 예 'Mat_{2×2}(Q)' 가 v = (0, 1) 이 Q^2_A 를 생성함을 (b − a + ax)v = (a, b) 로 보이는 것(17805–17807)과 같은 발상이다. 예시 '몫가군 ℝ[X]/(X² + 1)ℝ[X]의 X 곱하기'는 출처 예 exe-rxx21(19218–19227)과 같은 몫 ℝ[x]/(x^2 + 1) 을 다루며, 출처는 x 의 잉여류의 제곱이 −1 임을 본다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이며, $T \in L(V, V)$라 하자. $L(V, V)$, 그 덧셈과 스칼라배, 영사상 $o$, 행렬이 정하는 사상 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $i_V$는 [[inverse-function|항등함수]], $S \circ T$는 [[function-composition|합성]]이다. 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, 부분공간과 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 유한차원은 [[dimension-over-a-field|체 위의 차원]], $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 것이다. $F^n$, $M_{n \times n}(F)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 다항식환 $F[X]$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, 거듭제곱 $T^k$, 대입한 것 $f(T)$와 $f(A)$, 소멸 아이디얼 $I_T$와 $I_A$, 최소다항식 $m_T$와 $m_A$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이며, 몫환 $F[X]/fF[X]$ 위의 스칼라배와 곱하는 사상 $\mu_h$는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 것이다. $F[X]$-가군은 [[module|가군]], 스칼라의 제한은 [[restriction-of-scalars|스칼라의 제한]], 부분가군은 [[submodule|부분가군]], $\operatorname{span}_{F[X]}$와 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]], $F[X]$-준동형과 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]], $a$를 곱하는 사상은 [[module-homomorphism-examples|가군 준동형의 예]]의 (1), 몫가군은 [[quotient-module|몫가군]], 소멸 아이디얼 $\operatorname{Ann}_{F[X]}$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. 아래에서 $n$은 자연수이다.

**정의.** 각 $(f, v) \in F[X] \times V$에서 값이 $f(T)v$인 함수 $F[X] \times V \to V$를 스칼라배로, $V$의 덧셈을 덧셈으로 하는 $F[X]$-가군((1))을 $V_T$로 쓰고 **$T$가 정하는 $F[X]$-가군**(the $F[X]$-module of $T$)이라 한다. $V_T$에서 $f$와 $v$의 스칼라배는 늘 $f(T)v$로 쓴다. $A \in M_{n \times n}(F)$이면 $(F^n)_{T_A}$를 $F^n_A$로 쓰고 **$A$가 정하는 $F[X]$-가군**이라 한다.

다음이 성립한다. 아래에서 $f$, $h$는 $F[X]$의 원소이고, $c \in F$이다.

1. (가군) $V_T$는 $F[X]$-가군이고, 그 영원은 $0_V$, $v$의 덧셈의 역원은 $-v$이다. $F^n_A$에서 $f$와 $x \in F^n$의 스칼라배는 $f(T_A)x = f(A)x$이다.
2. (상수로 제한하기) $\kappa$를 따라 본 $F$-가군 $V_T$는 처음의 벡터공간 $V$와 같다. 곧 그 스칼라배는 $\kappa(c)(T)v = cv$이다. 또 $X(T)v = Tv$이다.
3. (모든 $F[X]$-가군) $M$이 $F[X]$-가군이라 하자. 스칼라의 제한의 (5)의 (iii)에 의해 $\kappa$를 따라 본 $M$은 $F$ 위의 벡터공간이다.
   - (i) $X$를 곱하는 사상, 곧 모든 $x \in M$에서 값이 $Xx$인 함수를 $\xi_M : M \to M$으로 쓰면, $\xi_M$은 그 벡터공간 위의 선형사상이고 모든 $h \in F[X]$와 $x \in M$에서 $hx = h(\xi_M)x$이다. 따라서 $M_{\xi_M}$은 $M$과 같은 집합, 같은 덧셈, 같은 스칼라배를 갖는다. 곧 $M = M_{\xi_M}$이다. 거꾸로 $\kappa$를 따라 본 $V_T$는 $V$이고 $\xi_{V_T} = T$이다.
   - (ii) (몫가군 $F[X]/fF[X]$) $f \ne 0$이고 $I = fF[X]$라 하자. 몫가군의 (6)의 $F[X]$-가군 $F[X]/I$를 $\kappa$를 따라 본 벡터공간은 다항식으로 나눈 몫환의 기저의 (1)의 벡터공간 $F[X]/I$와 같고, $\xi_{F[X]/I} = \mu_X$이며, $h$를 곱하는 사상은 $\mu_h$이다. 따라서 $F[X]$-가군 $F[X]/I$는 $(F[X]/I)_{\mu_X}$와 같다.
4. (부분가군) $E \subseteq V$라 하자. $E$가 $V_T$의 부분가군인 것은 정확히 $E$가 $V$의 $T$-불변 부분공간일 때이다. 그때 $E$에 제한한 연산으로 본 $F[X]$-가군 $E$는 $E_{T|_E}$와 같다. 곧 모든 $v \in E$에서 $f(T|_E)v = f(T)v$이다.
5. (준동형) $W$가 $F$ 위의 벡터공간이고 $S \in L(W, W)$이며 $\varphi : V \to W$가 함수라 하자. $\varphi$가 $V_T$에서 $W_S$로의 $F[X]$-준동형인 것은 정확히 $\varphi$가 선형사상이고 $\varphi \circ T = S \circ \varphi$일 때이다. 그때 모든 $f$에서 $\varphi \circ f(T) = f(S) \circ \varphi$이다. $\varphi$가 $V_T$에서 $W_S$로의 동형사상인 것은 정확히 $\varphi$가 $V$에서 $W$로의 동형사상이고 $\varphi \circ T = S \circ \varphi$일 때이다. 따라서 $V_T \cong W_S$인 것은 정확히 $\varphi \circ T = S \circ \varphi$인 동형사상 $\varphi : V \to W$가 있을 때이다.
6. (소멸 아이디얼)
   - (i) $v \in V$이면 $\operatorname{Ann}_{F[X]}(v) = \{f \in F[X] : f(T)v = 0_V\}$이고, $\operatorname{Ann}_{F[X]}(V_T) = I_T$이다. 여기서 $\operatorname{Ann}_{F[X]}(v)$는 $V_T$의 원소 $v$의 소멸 아이디얼이다.
   - (ii) $V$가 유한차원이면, $V$를 생성하는 $V$의 원소의 열은 $F[X]$-가군 $V_T$도 생성하고, 따라서 $V_T$는 유한생성 가군이다. 또 $\operatorname{Ann}_{F[X]}(V_T) = m_T F[X] \ne \{0\}$이고, 모든 $v \in V$에서 $m_T \in \operatorname{Ann}_{F[X]}(v)$이다.
   - (iii) $A \in M_{n \times n}(F)$이면 $F^n_A$는 유한생성 가군이고 $\operatorname{Ann}_{F[X]}(F^n_A) = I_A = m_A F[X]$이다.
:::

:::english
Let $F$ be a field, let $V$ be a vector space over $F$, and let $T \in L(V, V)$. $L(V, V)$ with its addition and scalar multiplication, the zero map $o$, and the map $T_A$ given by a matrix are as in the entry on matrices and linear maps over a field; $i_V$ is the identity function and $S \circ T$ is composition. Linear maps and isomorphisms are as in the entry on linear maps over a field; subspaces and $\operatorname{span}_F$ are as in the entry on span and independence over a field, finite-dimensionality as in the entry on dimension over a field, and $T$-invariant subspaces and the restriction $T|_E$ as in the entry on invariant subspaces over a field. $F^n$ and $M_{n \times n}(F)$ are as in the entry on matrices over a ring, and the matrix product is as in the entry on products and transposes of matrices over a ring. The polynomial ring $F[X]$, the constant polynomial $\kappa(c)$ with its reading convention, and the indeterminate $X$ are as in the entry on polynomial rings; powers $T^k$, the substitutions $f(T)$ and $f(A)$, the annihilating ideals $I_T$ and $I_A$, and the minimal polynomials $m_T$ and $m_A$ are as in the entry on substituting a linear map over a field into a polynomial; the scalar multiplication on the quotient ring $F[X]/fF[X]$ and the multiplication map $\mu_h$ are as in the entry on the basis of a quotient of the polynomial ring. $F[X]$-modules are as in the entry on modules, restriction of scalars as in that entry, submodules as in the entry on submodules, $\operatorname{span}_{F[X]}$ and finite generation as in the entry on generated submodules and finitely generated modules, $F[X]$-homomorphisms, isomorphisms and $\cong$ as in the entry on module homomorphisms, the map of multiplication by $a$ as in (1) of the entry on examples of module homomorphisms, quotient modules as in that entry, and the annihilator $\operatorname{Ann}_{F[X]}$ as in the entry on cyclic modules and annihilators. Below, $n$ is a natural number.

**Definition.** The $F[X]$-module (see (1)) whose addition is that of $V$ and whose scalar multiplication is the function $F[X] \times V \to V$ with value $f(T)v$ at each $(f, v) \in F[X] \times V$ is denoted $V_T$ and called **the $F[X]$-module of $T$**. In $V_T$ the scalar multiple of $v$ by $f$ is always written $f(T)v$. For $A \in M_{n \times n}(F)$ we write $F^n_A$ for $(F^n)_{T_A}$ and call it **the $F[X]$-module of $A$**.

The following hold. Below, $f$ and $h$ are elements of $F[X]$ and $c \in F$.

1. (Module) $V_T$ is an $F[X]$-module, its zero is $0_V$, and the additive inverse of $v$ is $-v$. In $F^n_A$ the scalar multiple of $x \in F^n$ by $f$ is $f(T_A)x = f(A)x$.
2. (Restricting to constants) The $F$-module $V_T$ viewed along $\kappa$ is the original vector space $V$; that is, its scalar multiplication is $\kappa(c)(T)v = cv$. Also $X(T)v = Tv$.
3. (Every $F[X]$-module) Let $M$ be an $F[X]$-module. By (5)(iii) of restriction of scalars, $M$ viewed along $\kappa$ is a vector space over $F$.
   - (i) Write $\xi_M : M \to M$ for the map of multiplication by $X$, that is, the function with value $Xx$ at every $x \in M$. Then $\xi_M$ is a linear map on that vector space, and $hx = h(\xi_M)x$ for all $h \in F[X]$ and $x \in M$. Hence $M_{\xi_M}$ has the same underlying set, the same addition and the same scalar multiplication as $M$; that is, $M = M_{\xi_M}$. Conversely, $V_T$ viewed along $\kappa$ is $V$, and $\xi_{V_T} = T$.
   - (ii) (The quotient module $F[X]/fF[X]$) Let $f \ne 0$ and $I = fF[X]$. The vector space obtained by viewing the $F[X]$-module $F[X]/I$ of (6) of the entry on quotient modules along $\kappa$ is the vector space $F[X]/I$ of (1) of the entry on the basis of a quotient of the polynomial ring, $\xi_{F[X]/I} = \mu_X$, and the map of multiplication by $h$ is $\mu_h$. Hence the $F[X]$-module $F[X]/I$ equals $(F[X]/I)_{\mu_X}$.
4. (Submodules) Let $E \subseteq V$. $E$ is a submodule of $V_T$ if and only if $E$ is a $T$-invariant subspace of $V$. In that case the $F[X]$-module $E$ with the restricted operations equals $E_{T|_E}$; that is, $f(T|_E)v = f(T)v$ for all $v \in E$.
5. (Homomorphisms) Let $W$ be a vector space over $F$, let $S \in L(W, W)$, and let $\varphi : V \to W$ be a function. $\varphi$ is an $F[X]$-homomorphism from $V_T$ to $W_S$ if and only if $\varphi$ is a linear map and $\varphi \circ T = S \circ \varphi$. In that case $\varphi \circ f(T) = f(S) \circ \varphi$ for every $f$. $\varphi$ is an isomorphism from $V_T$ to $W_S$ if and only if $\varphi$ is an isomorphism from $V$ to $W$ and $\varphi \circ T = S \circ \varphi$. Hence $V_T \cong W_S$ if and only if there is an isomorphism $\varphi : V \to W$ with $\varphi \circ T = S \circ \varphi$.
6. (Annihilators)
   - (i) If $v \in V$, then $\operatorname{Ann}_{F[X]}(v) = \{f \in F[X] : f(T)v = 0_V\}$, and $\operatorname{Ann}_{F[X]}(V_T) = I_T$. Here $\operatorname{Ann}_{F[X]}(v)$ is the annihilator of the element $v$ of $V_T$.
   - (ii) If $V$ is finite-dimensional, then every sequence of elements of $V$ that spans $V$ also generates the $F[X]$-module $V_T$, so $V_T$ is finitely generated. Moreover $\operatorname{Ann}_{F[X]}(V_T) = m_T F[X] \ne \{0\}$, and $m_T \in \operatorname{Ann}_{F[X]}(v)$ for every $v \in V$.
   - (iii) If $A \in M_{n \times n}(F)$, then $F^n_A$ is finitely generated and $\operatorname{Ann}_{F[X]}(F^n_A) = I_A = m_A F[X]$.
:::

## 직관

벡터공간 $V$ 위의 선형사상 $T$ 하나가 주어지면 벡터에 다항식을 "곱할" 수 있습니다. $X$를 곱하는 것을 $T$를 한 번 쓰는 것으로, $X^2$을 곱하는 것을 $T$를 두 번 쓰는 것으로, 상수 $c$를 곱하는 것을 보통의 스칼라배로 읽으면, $f$를 곱하는 것은 $f(T)$를 쓰는 것이 됩니다. 이렇게 하면 벡터공간이 $F[X]$ 위의 가군이 되고, 가군에 관해 배운 것(부분가군, 준동형, 소멸 아이디얼, 몫, 직합)을 선형사상 하나에 관한 이야기로 읽을 수 있습니다.

거꾸로 아무 $F[X]$-가군이 주어져도, 상수만 곱하는 것을 보면 벡터공간이고 $X$를 곱하는 것을 보면 그 위의 선형사상 $\xi_M$입니다((3)의 (i)). 다른 다항식을 곱하는 것은 이 둘로 정해지므로, "$F[X]$-가군"과 "벡터공간과 그 위의 선형사상 하나"는 같은 것을 두 가지로 말한 것입니다. 특히 몫가군 $F[X]/fF[X]$는 $X$를 곱하는 사상 $\mu_X$와 짝지은 벡터공간입니다((3)의 (ii)). 이 몫가군에서 $h$를 곱하는 사상을 가군 준동형의 예에서는 '$h$를 곱하는 사상'이라 불렀고 몫환의 기저 항목에서는 $\mu_h$라 썼는데, 둘은 같은 함수입니다.

이 번역에서 $T$-불변 부분공간은 부분가군이 되고((4)), $T$와 $S$를 맞바꾸는 선형사상 $\varphi \circ T = S \circ \varphi$는 가군 준동형이 됩니다((5)). 소멸 아이디얼은 $T$에 대입해 영사상이 되는 다항식 전체, 곧 선형대수에서 쓰던 $I_T$입니다((6)). 가군 쪽 이름 $\operatorname{Ann}_{F[X]}(V_T)$와 선형사상 쪽 이름 $I_T$는 정의가 다르지만, 이 가군에서는 같은 집합이 됩니다.

## 증명

:::idea
모든 성질은 $f(T)$의 계산 규칙, 곧 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (3), (4), (8)에서 나온다. (3)의 (i)에서는 $X^k$를 곱하는 것이 $\xi_M$을 $k$번 쓰는 것과 같음을 $k$에 대한 귀납법으로 보이고, 다항식을 계수로 풀어 쓴다.
:::

:::hint
가군의 조건 $f(g(T)v) = (fg)(T)v$는 대입의 어느 성질인가? $X^{k+1} = X^k X$와 가군의 조건 (i)로 $X^{k+1}x$를 $X^k(Xx)$로 바꿔 보아라.
:::

:::hint
(5)에서 $\varphi$가 $F[X]$-준동형이면 상수 다항식에 대해서도 스칼라배를 보존하므로 선형이다. 거꾸로 선형이고 $T$와 $S$를 맞바꾸면 대입의 (8)의 (i)을 쓴다.
:::

:::proof
**쓰는 사실.** "대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (n), "제한의 (n)"은 [[restriction-of-scalars|스칼라의 제한]]의 (n), "준동형의 (n)"은 [[module-homomorphism|가군 준동형]]의 (n), "다항식환의 (n)"은 [[polynomial-ring|다항식환]]의 (n)이다. 대입의 정의에 의해 $f(T) \in L(V, V)$이다. $L(V, V)$의 덧셈과 스칼라배는 값마다 정의된다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]).

**(1)의 증명.** $(V, +)$는 벡터공간의 덧셈으로 아벨군이다. $f, g \in F[X]$와 $v, w \in V$에 대하여 가군의 스칼라배의 조건 (i)–(iv)를 확인한다. (i) 대입의 (4)의 (ii)에 의해 $f(T)(g(T)v) = (f(T) \circ g(T))v = (fg)(T)v$이다. (ii) 대입의 (4)의 (i)에 의해 $(f + g)(T)v = (f(T) + g(T))v = f(T)v + g(T)v$이다. (iii) $f(T)$는 선형사상이므로 $f(T)(v + w) = f(T)v + f(T)w$이다. (iv) $F[X]$의 단위원은 $\kappa(1)$이고(다항식환의 (1)) 대입의 (3)에 의해 $\kappa(1)(T) = i_V$이므로 $\kappa(1)(T)v = v$이다. 따라서 $V_T$는 [[module|가군]]의 뜻에서 $F[X]$-가군이고, 덧셈군이 $(V, +)$이므로 영원과 덧셈의 역원은 $V$의 것이다. $F^n_A$에서는 대입의 (8)의 (ii)에 의해 $f(T_A) = T_{f(A)}$이므로 $f(T_A)x = f(A)x$이다.

**(2)의 증명.** 제한의 (5)의 (i)에 의해 $\kappa$를 따라 본 $F$-가군 $V_T$의 스칼라배는 각 $(c, v)$에서 값이 $\kappa(c)(T)v$인 함수이고, 대입의 (3)에 의해 $\kappa(c)(T)v = (c\, i_V)v = cv$이다. 덧셈은 $V$의 것이므로 두 연산이 모두 벡터공간 $V$의 것과 같다. 대입의 (3)에 의해 $X(T) = T$이다.

**(3)의 (i)의 증명.** $M$을 제한의 (5)의 (iii)의 벡터공간으로 보면 그 스칼라배는 $\kappa(c)x$이다. [[module-homomorphism-examples|가군 준동형의 예]]의 (1)에 의해 $\xi_M$은 $F[X]$-준동형이고, 준동형의 (8)의 (i)을 $\theta = \kappa$에 쓰면 $\kappa$를 따라 본 $F$-가군 사이의 $F$-준동형이며, 준동형의 (6)에 의해 선형사상이다.

먼저 $0$ 이상인 모든 정수 $k$와 모든 $y \in M$에서 $X^k y = \xi_M^{\,k} y$임을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 다항식환의 (4)의 (iii)에 의해 $X^0 = 1$이므로 $X^0 y = y = i_M y = \xi_M^{\,0} y$이다. $k$에서 성립하면, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $X^{k+1} = X^k X$이므로 가군의 조건 (i)과 귀납 가정을 $Xy$에 써서
$$
\begin{aligned}
X^{k+1}y &= X^k(Xy) = \xi_M^{\,k}(\xi_M y) \\
&= (\xi_M^{\,k} \circ \xi_M)y = \xi_M^{\,k+1}y
\end{aligned}
$$
이다. 마지막 등식은 대입의 정의의 $T^{k+1} = T^k \circ T$이다.

$h \in F[X]$이고 $N$이 $l > N$에서 $\operatorname{coef}_l(h) = 0$인 정수, $a_k = \operatorname{coef}_k(h)$라 하자. 다항식환의 (5)의 (ii)에 의해 $h = \sum_{k=0}^{N} \kappa(a_k) X^k$이다. [[module|가군]]의 (2)의 (ii)와 조건 (i), 위의 귀납의 결과, 대입의 (2)에 의해
$$
\begin{aligned}
hx &= \sum_{k=0}^{N} \kappa(a_k)(X^k x) \\
&= \sum_{k=0}^{N} \kappa(a_k)\,\xi_M^{\,k}x = h(\xi_M)x
\end{aligned}
$$
이다. 가운데 식의 $\kappa(a_k)\,\xi_M^{\,k}x$는 벡터공간 $M$에서의 $a_k\,\xi_M^{\,k}x$이다. 그래서 (1)로 정한 $M_{\xi_M}$의 스칼라배, 곧 각 $(h, x)$에서 값이 $h(\xi_M)x$인 함수는 $M$의 스칼라배와 같고, 덧셈은 둘 다 $M$의 것이다.

거꾸로 (2)에 의해 $\kappa$를 따라 본 $V_T$는 $V$이고, 모든 $v$에서 $\xi_{V_T}(v) = X(T)v = Tv$이므로 $\xi_{V_T} = T$이다.

**(3)의 (ii)의 증명.** [[quotient-module|몫가군]]의 (6)의 (i)에 의해 $F[X]$-가군 $F[X]/I$는 몫환 $F[X]/I$와 같은 집합과 같은 덧셈을 갖고, 스칼라배는 $h(g + I) = hg + I$이다. 제한의 (5)의 (i)에 의해 $\kappa$를 따라 본 스칼라배는 $\kappa(c)(g + I) = \kappa(c)g + I$이고, 이것은 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (1)에서 정한 $c(g + I) = cg + I$와 같다. 그래서 두 벡터공간은 같다. $h$를 곱하는 사상은 $g + I$를 $h(g + I) = hg + I$로 보내므로, 몫환의 기저의 (4)의 정의에 의해 $\mu_h$와 같은 함수이다. 특히 $\xi_{F[X]/I} = \mu_X$이다. (3)의 (i)에 의해 $F[X]/I = (F[X]/I)_{\mu_X}$이다.

**(4)의 증명.** $E$가 $V_T$의 부분가군이라 하자. 제한의 (5)의 (ii)에 의해 $E$는 $\kappa$를 따라 본 $F$-가군의 부분가군이고, 그 가군은 (2)에 의해 벡터공간 $V$이므로 [[submodule|부분가군]]의 (7)에 의해 $E$는 $V$의 부분공간이다. $v \in E$이면 $Tv = X(T)v$는 스칼라배이므로 $E$에 속한다. 따라서 $E$는 $T$-불변이다.

거꾸로 $E$가 $T$-불변 부분공간이라 하자. $v \in E$이면 모든 $0$ 이상인 정수 $k$에서 $T^k v \in E$임을 $k$에 대한 귀납법으로 보인다. $T^0 v = v \in E$이고, $T^k v \in E$이면 대입의 (1)의 (i)에 의해 $T^{k+1}v = T(T^k v) \in E$이다. 대입의 (2)에 의해 $f(T)v = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, T^k v$는 $E$의 원소의 일차결합이므로 $E$에 속한다. $E$는 공집합이 아니고 덧셈에 닫혀 있으므로, 부분가군의 (1)의 (b)에 의해 $E$는 $V_T$의 부분가군이다.

그때 $E$에서의 덧셈은 둘 다 $V$의 덧셈을 제한한 것이다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (3)의 (i)에 의해 $T|_E \in L(E, E)$이고, 포함 함수 $\iota : E \to V$는 선형사상이며 모든 $v \in E$에서 $\iota(T|_E v) = Tv = T(\iota v)$이다. 대입의 (8)의 (i)에 의해 $\iota \circ f(T|_E) = f(T) \circ \iota$이고, 곧 $v \in E$이면 $f(T|_E)v = f(T)v$이다. 그래서 두 스칼라배가 같다.

**(5)의 증명.** $\varphi$가 $V_T$에서 $W_S$로의 $F[X]$-준동형이라 하자. 준동형의 (8)의 (i)을 $\theta = \kappa$에 쓰면 $\varphi$는 $\kappa$를 따라 본 $F$-가군 사이의 $F$-준동형이고, (2)에 의해 그 두 가군은 벡터공간 $V$, $W$이므로 준동형의 (6)에 의해 $\varphi$는 선형사상이다. 또 모든 $v$에서 $\varphi(Tv) = \varphi(X(T)v) = X(S)\varphi(v) = S\varphi(v)$이다.

거꾸로 $\varphi$가 선형사상이고 $\varphi \circ T = S \circ \varphi$이면, 대입의 (8)의 (i)에 의해 모든 $f$에서 $\varphi \circ f(T) = f(S) \circ \varphi$이다. 그래서 $v, w \in V$이면
$$
\begin{aligned}
&\varphi(f(T)v + w) \\
&\quad = \varphi(f(T)v) + \varphi(w) \\
&\quad = f(S)\varphi(v) + \varphi(w)
\end{aligned}
$$
이고, 준동형의 (2)에 의해 $\varphi$는 $F[X]$-준동형이다.

동형사상은 두 쪽에서 모두 전단사인 준동형이다([[module-homomorphism|가군 준동형]]과 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 정의). 그래서 $\varphi$가 $V_T$에서 $W_S$로의 동형사상인 것은 정확히 $\varphi$가 $\varphi \circ T = S \circ \varphi$인 [[injective-surjective-bijective|전단사]] 선형사상, 곧 $\varphi \circ T = S \circ \varphi$인 동형사상 $V \to W$일 때이다. 마지막 문장은 $\cong$의 정의이다.

**(6)의 증명.** (i) [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 정의에 의해 $\operatorname{Ann}_{F[X]}(v)$는 $f(T)v = 0_V$인 $f$ 전체이다. $f \in \operatorname{Ann}_{F[X]}(V_T)$인 것은 정확히 모든 $v$에서 $f(T)v = 0_V$일 때, 곧 $f(T) = o$일 때이므로 $\operatorname{Ann}_{F[X]}(V_T) = I_T$이다.

(ii) $V$가 유한차원이면 [[dimension-over-a-field|체 위의 차원]]의 정의에 의해 $V$를 생성하는 열이 있다. $v_1, \dots, v_k$가 $V$를 생성하는 아무 열이라 하자. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (ii)에 의해, $\kappa$를 따라 본 $F$-가군 $V_T$, 곧 (2)에 의해 벡터공간 $V$에서 만든 $\operatorname{span}_F(v_1, \dots, v_k)$는 $V$이다. 제한의 (2)의 (ii)를 $\varphi = \kappa$에 쓰면 이것은 $\operatorname{span}_{F[X]}(v_1, \dots, v_k)$에 포함되므로 $\operatorname{span}_{F[X]}(v_1, \dots, v_k) = V$이다. 따라서 $V_T$는 유한생성 가군이다. 대입의 정의와 (9)의 (ii)에 의해 $I_T = m_T F[X]$이고, $m_T$는 모닉이라 $0$이 아니므로 $m_T \in I_T$이고 $I_T \ne \{0\}$이다. 순환 가군과 소멸 아이디얼의 (1)에 의해 $\operatorname{Ann}_{F[X]}(V_T) \subseteq \operatorname{Ann}_{F[X]}(v)$이므로 $m_T \in \operatorname{Ann}_{F[X]}(v)$이다.

(iii) 체 위의 차원의 (6)에 의해 $F^n$은 유한차원이므로 (ii)에 의해 $F^n_A$는 유한생성이다. (i)과 대입의 (9)의 (i), (iv)에 의해 $\operatorname{Ann}_{F[X]}(F^n_A) = I_{T_A} = I_A = m_A F[X]$이다.
:::

## 예시와 반례

:::example[실수 위의 대각행렬 diag(2, 3)이 정하는 가군]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \in M_{2 \times 2}(\mathbb{R})$이라 합시다. 행렬의 곱으로 $A^k$는 대각성분이 $2^k$, $3^k$인 대각행렬이므로, $f(A)$는 대각성분이 $f(2)$, $f(3)$인 대각행렬입니다. 그래서 (1)에 의해 $\mathbb{R}^2_A$에서
$$
f(A)(x_1, x_2) = (f(2)x_1,\ f(3)x_2)
$$
입니다. 예컨대 $X - 3$을 곱하면 $(x_1, x_2)$가 $(-x_1, 0)$이 되고, $X - 2$를 곱하면 $(0, x_2)$가 됩니다.

$v = (1, 1)$이 이 가군 전체를 생성합니다. $(3 - X)(A)v = (1, 0)$이고 $(X - 2)(A)v = (0, 1)$이므로, $(x_1, x_2) = \bigl(x_1(3 - X) + x_2(X - 2)\bigr)(A)v$입니다. (4)에 의해 부분가군은 $A$로 정한 사상 $T_A$에 대해 불변인 부분공간이고, $\{0\}$, $\operatorname{span}_{\mathbb{R}}(e_1)$, $\operatorname{span}_{\mathbb{R}}(e_2)$, $\mathbb{R}^2$가 그 예입니다. (6)의 (iii)에 의해 소멸 아이디얼은 $m_A\mathbb{R}[X]$입니다. $(X - 2)(X - 3)$에 $A$를 대입하면 대각성분이 $0$, $0$인 영행렬이고, 차수가 $1$인 모닉 다항식 $X - c$는 $2 - c$와 $3 - c$가 둘 다 $0$일 수 없으므로 $A$를 영으로 보내지 않습니다. [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (9)의 (ii), (iv)에 의해 $m_A$는 차수가 $1$ 이상 $2$ 이하인 모닉 다항식이고 차수가 $2$인 모닉 다항식 가운데 $A$를 영으로 보내는 것은 $m_A$뿐이므로, $m_A = (X - 2)(X - 3) = X^2 - 5X + 6$입니다.
:::

:::example[몫가군 ℝ[X]/(X² + 1)ℝ[X]의 X 곱하기]
$f = X^2 + 1 \in \mathbb{R}[X]$이고 $I = f\mathbb{R}[X]$이면, (3)의 (ii)에 의해 $\mathbb{R}[X]$-가군 $\mathbb{R}[X]/I$는 기저 $1 + I$, $X + I$인 $2$차원 벡터공간과 $\mu_X$의 짝입니다. $\mu_X(1 + I) = X + I$이고 $\mu_X(X + I) = X^2 + I = -1 + I$이므로 $\mu_X$는 첫째 기저 벡터를 둘째로, 둘째를 첫째의 $-1$배로 보냅니다. $\mu_X \circ \mu_X = \mu_{X^2} = \mu_{-1}$은 $-1$배 사상이고, $X^2 + 1$을 곱하면 모든 원소가 $0 + I$가 됩니다.
:::

:::counterexample[유한차원이 아니면 소멸 아이디얼이 {0}일 수 있다]
$M = \mathbb{R}[X]$를 [[module|가군]]의 (3)의 (i)로 $\mathbb{R}[X]$-가군으로 봅시다. (3)의 (i)에 의해 $M$은 $\kappa$를 따라 본 벡터공간 $\mathbb{R}[X]$와 $X$를 곱하는 사상 $\xi_M$으로 만든 $M_{\xi_M}$입니다. $h \in \operatorname{Ann}_{\mathbb{R}[X]}(M)$이면 $h = h \cdot 1 = 0$이므로 소멸 아이디얼은 $\{0\}$이고, $I_{\xi_M} = \{0\}$입니다. $\xi_M$에 대입해 영사상이 되는 영이 아닌 다항식이 없으니, (6)의 (ii)의 결론 $\operatorname{Ann} \ne \{0\}$은 이 가군에서 거짓이고 유한차원 가정을 뺄 수 없습니다. (6)의 (ii)를 거꾸로 읽으면, 벡터공간 $\mathbb{R}[X]$는 $\mathbb{R}$ 위에서 유한차원이 아닙니다.
:::

## 확인 질문

:::check[V = {0_V}이면 V_T와 그 소멸 아이디얼은 무엇인가?]
$V_T$는 원소가 $0_V$ 하나인 영가군입니다. 모든 $f$에서 $f(T)0_V = 0_V$이므로 소멸 아이디얼은 $F[X]$ 전체입니다. (6)의 (ii)와 맞추어 보면 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (9)의 (iii)에 의해 $m_T = 1$이고 $1 \cdot F[X] = F[X]$입니다.
:::

:::check[T = c i_V이면 V_T의 부분가군은 무엇인가?]
$V$의 부분공간 $E$는 모두 $c\, i_V$-불변입니다. $v \in E$이면 $cv \in E$이기 때문입니다. (4)에 의해 $V_T$의 부분가군은 정확히 $V$의 부분공간 전체입니다.
:::
