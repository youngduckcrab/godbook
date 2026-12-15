---
title: 벡터공간의 일반선형군
title_en: The General Linear Group of a Vector Space
aliases: [GL(V), 가역 선형사상의 군, 벡터공간의 자기동형군, 일반선형군 (벡터공간), general linear group of a vector space, group of invertible linear maps]
kind: definition
field: linear-algebra
msc: ["15A04", "20G99"]
level: undergrad
summary: 체 F 위의 벡터공간 V 의 가역 선형사상 전체 GL(V) 는 합성에 대하여 대칭군 S_V 의 부분군이다. V 가 유한차원이면 가역은 단사, 전사, 행렬식이 0 이 아님과 같고 한쪽 역만 있어도 되며, 기저를 하나 잡으면 T 를 [T]_ℬ 로 보내는 함수가 GL(V) 에서 GL_n(F) 로의 군 동형사상이다. V = {0} 이면 GL(V) 는 항등사상 하나이고, 실수의 ℝⁿ 에서는 다변수 해석학의 가역 선형사상 전체와 같다. 유한집합 X 의 치환 σ 는 F^X 의 가역 선형사상 L_σ 를 정하고, 그 대각합은 σ 의 고정점의 개수에 1 을 곱한 것이다.
requires: [function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, group, subgroup, group-homomorphism, group-isomorphism, symmetric-group, general-linear-group, field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invertible-matrix-over-a-field, invertible-matrix-over-a-domain, determinant-over-a-field, invertible-linear-maps, function-space-on-a-finite-set, finite-integral-domain-is-a-field, integers-modulo-n, subset-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, trace-over-a-field, trace-of-linear-map-over-a-field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Example 1.19 의 3, p.10; 3장 Representations of finite groups: basic results 첫 문단, p.33; 3.8절 Character tables, examples, p.42; 3.10절 Problems, Problem 3.19, p.43"
    checked: original
    note: "출처 Example 1.19 의 3(p.10)은 군 G 의 표현을 준동형 ρ : G → Aut(V) 로 적고, Aut(V) = GL(V) 를 V 의 가역 선형사상의 군이라고 쓴다(출처의 철자는 'whre'). 출처는 그것이 군이라는 것을 증명하지 않는다. 이 항목의 (1)이 그 사실이다. 3장 첫 문단(p.33)은 표현을 같은 꼴의 준동형 ρ : G → GL(V) 로 다시 적고, Problem 3.19(p.43)는 GL(V) 를 V 의 가역 선형변환의 군이라고 다시 쓴다. 3.8절(p.42)은 A5 의 표현 C4 를 설명하며 {1, 2, 3, 4, 5} 위의 함수 공간에 A5 가 치환으로 작용하는 5차원 순열 표현의 지표가 g 에서 g 가 고정하는 원소의 개수라고 쓴다. 이 항목의 (7)의 (iii)이 그 사실의 일반형이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "1장 Introduction, p.7; 2장 Representation of a Group, Definition 2.1, p.11, Example 2.8, Example 2.9, p.12; 11장 Main Theorem of Character Theory, Exercise 11.21 의 힌트, p.52; 12장 Examples, 12.2절 Character Table of Some Groups, Exercise 12.14, p.61; 22장 Characters of the Group GL2(q), Exercise 22.1, p.101"
    checked: original
    note: "출처 Introduction(p.7)은 독자가 일반선형군 GL(V) 또는 GLn(k) 에 익숙하다고 가정한다. Definition 2.1(p.11)은 표현을 준동형 ρ : G → GL(V) 로 정의하고, 기저를 잡으면 준동형 ρ̃ : G → GLn(k) 를 얻는다고 쓴다. 이 항목의 (3)이 그 대응, 곧 T 를 [T]_ℬ 로 보내는 함수가 군 동형사상이라는 것이다. Example 2.9(p.12)는 유한집합 X 위의 작용에서 (ρ(g)(f))(x) = f(g⁻¹x) 로 GL(k[X]) 의 원소를 만들고, Example 2.8(p.12)은 kⁿ 위에서 ρ(σ)(e_i) = e_{σ(i)} 로 S_n 의 표현을 정의한다. 이 항목의 (7)의 (i), (ii)가 그 두 꼴과 준동형이라는 것이다. Exercise 11.21 의 힌트(p.52)는 치환행렬의 대각합이 고정점의 개수라고 쓰고, Exercise 12.14 의 (2)(p.61)는 유한집합 X 위의 작용이 k[X] 에 주는 표현의 지표가 g 의 X 에서의 고정점의 개수임을 보이라고 한다. 이 항목의 (7)의 (iii)이 그 계산이다. 예 '세 점 위에서 자리를 옮기는 사상' 은 Example 2.8 에서 n = 3 으로 둔 꼴이다. 예 '유한체 위의 평면의 일반선형군' 의 셈은 Exercise 22.1 의 (1)(p.101)이 보이게 하는 |GL₂(q)| = (q² − 1)(q² − q) 에서 q = 2 로 둔 것과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$F$는 [[field|체]]이고 $V$는 $F$ 위의 벡터공간이다. 선형사상, 동형사상, 핵 $\operatorname{Ker}$, $L(V, V)$와 합성, 항등함수 $i_V$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]과 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, 대칭군 $S_V$는 [[symmetric-group|대칭군]]의 것이다. 차원은 [[dimension-over-a-field|체 위의 차원]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$와 좌표 동형사상 $C_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], $GL_n(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]], 선형사상의 행렬식 $\det T$는 [[determinant-over-a-field|체 위의 행렬식]]의 (6)의 것이다.

**일반선형군.** $V$에서 $V$로의 선형사상 가운데 전단사인 것, 곧 동형사상 $V \to V$ 전체의 집합을
$$
\begin{aligned}
GL(V) = \{T \in{} &L(V, V) : \\
&T \text{는 전단사}\}
\end{aligned}
$$
로 쓰고, $GL(V)$의 원소를 $V$의 **가역 선형사상**이라 한다. 아래 (1)에 의해 $GL(V)$는 합성에 대하여 군이고, 이 군을 $V$의 **일반선형군**(general linear group)이라 한다.

다음이 성립한다.

1. (군) $GL(V)$는 $S_V$의 [[subgroup|부분군]]이다. 곧 $GL(V)$는 합성에 대해 닫혀 있고, 합성을 $GL(V)$로 제한한 연산으로 군이며, 항등원은 $i_V$이고 $T$의 역원은 역함수 $T^{-1}$이다. $T^{-1}$은 선형이다. $T \in L(V, V)$가 $GL(V)$에 속하는 것은 정확히 $S \circ T = T \circ S = i_V$인 $S \in L(V, V)$가 있을 때이고, 이때 $S = T^{-1}$이다.
2. (유한차원에서의 판정) $V$가 유한차원이고 $T \in L(V, V)$라 하자.
   - (i) $T \in GL(V)$인 것, $T$가 단사인 것, $\operatorname{Ker} T = \{0_V\}$인 것, $T$가 전사인 것은 서로 같다.
   - (ii) $\dim_F V \ge 1$이면 이것은 $\det T \ne 0$인 것과 같고, $V$의 기저 $\mathcal{B}$에 대해 $[T]_{\mathcal{B}}$가 가역인 것과도 같다.
   - (iii) $S \in L(V, V)$이고 $S \circ T = i_V$이거나 $T \circ S = i_V$이면 $T \in GL(V)$이고 $S = T^{-1}$이다.
3. (행렬의 군) $\dim_F V = n \ge 1$이고 $\mathcal{B}$가 $V$의 기저이면, $T \in GL(V)$에서의 값이 $[T]_{\mathcal{B}}$인 함수 $GL(V) \to GL_n(F)$는 군의 [[group-isomorphism|동형사상]]이다. 그 역함수는 $A$에서의 값이 $C_{\mathcal{B}} \circ T_A \circ C_{\mathcal{B}}^{-1}$인 함수이다. $\mathcal{A}$도 $V$의 기저이고 $Q = [i_V]_{\mathcal{B}\mathcal{A}}$이면 모든 $T \in GL(V)$에서 $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$이다. 특히 $V = F^n$이고 $\mathcal{B}$가 표준기저이면 이 동형사상은 $T$를 $[T]$로 보내고, 그 역은 $A$를 $T_A$로 보낸다.
4. (영공간) $V = \{0_V\}$이면 $GL(V) = \{i_V\}$이고, 이것은 원소가 하나인 군이다.
5. (동형사상으로 옮기기) $W$가 $F$ 위의 벡터공간이고 $R : V \to W$가 동형사상이면, $T \in GL(V)$에서의 값이 $R \circ T \circ R^{-1}$인 함수는 $GL(V)$에서 $GL(W)$로의 군 동형사상이다.
6. (실수의 경우) $n$이 자연수이고 $F = \mathbb{R}$, $V = \mathbb{R}^n$이면, $GL(\mathbb{R}^n)$은 [[invertible-linear-maps|가역 선형사상]]의 뜻에서 가역인 선형사상 $\mathbb{R}^n \to \mathbb{R}^n$ 전체의 집합이고, (3)의 동형사상, 곧 $T$를 $[T]$로 보내는 함수는 $GL(\mathbb{R}^n)$에서 [[general-linear-group|일반선형군]] $GL_n(\mathbb{R})$로의 군 동형사상이다.
7. (자리를 옮기는 사상) $X$가 유한집합이고 $\sigma \in S_X$라 하자. $F^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이고, 선형사상의 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.
   - (i) 모든 $x \in X$에서 $L_\sigma e_x = e_{\sigma(x)}$인 $F$-선형사상 $L_\sigma : F^X \to F^X$가 정확히 하나 있고, 모든 $f \in F^X$와 $y \in X$에서 $(L_\sigma f)(y) = f(\sigma^{-1}(y))$이다.
   - (ii) $\tau \in S_X$이면 $L_{\sigma\tau} = L_\sigma \circ L_\tau$이고, $L_{i_X} = i_{F^X}$이다. 따라서 $L_\sigma \in GL(F^X)$이고 $(L_\sigma)^{-1} = L_{\sigma^{-1}}$이며, $\sigma \in S_X$에서의 값이 $L_\sigma$인 함수 $S_X \to GL(F^X)$는 [[group-homomorphism|군 준동형]]이다.
   - (iii) $\operatorname{tr} L_\sigma = |\{x \in X : \sigma(x) = x\}| \cdot 1$이다. 곧 $L_\sigma$의 대각합은 $\sigma$의 고정점의 개수에 $F$의 $1$을 곱한 것이다.
:::

:::english
$F$ is a field and $V$ is a vector space over $F$. Linear maps, isomorphisms, kernels $\operatorname{Ker}$, $L(V, V)$ with composition, and the identity $i_V$ are as in the entries on linear maps over a field and matrices and linear maps over a field, and the symmetric group $S_V$ is as in its entry. Dimension is as in the entry on dimension over a field; matrices $[T]_{\mathcal{B}}$ with respect to bases and coordinate isomorphisms $C_{\mathcal{B}}$ as in the entry on matrices with respect to bases over a field; $GL_n(F)$ as in the entry on invertible matrices over a domain; and the determinant $\det T$ of a linear map as in item (6) of the entry on determinants over a field.

**General linear group.** The set of linear maps from $V$ to $V$ that are bijective, that is, of all isomorphisms $V \to V$, is written
$$
\begin{aligned}
GL(V) = \{T \in{} &L(V, V) : \\
&T \text{ is bijective}\},
\end{aligned}
$$
and its elements are called **invertible linear maps** of $V$. By (1) below, $GL(V)$ is a group under composition, called the **general linear group** of $V$.

The following hold.

1. (Group) $GL(V)$ is a subgroup of $S_V$; that is, $GL(V)$ is closed under composition and is a group under the restricted operation, with identity $i_V$ and with the inverse function $T^{-1}$ as the inverse of $T$. $T^{-1}$ is linear. A map $T \in L(V, V)$ lies in $GL(V)$ exactly when there is $S \in L(V, V)$ with $S \circ T = T \circ S = i_V$, and then $S = T^{-1}$.
2. (Criteria in finite dimension) Let $V$ be finite-dimensional and $T \in L(V, V)$.
   - (i) $T \in GL(V)$, $T$ is injective, $\operatorname{Ker} T = \{0_V\}$, and $T$ is surjective are equivalent.
   - (ii) If $\dim_F V \ge 1$, these are equivalent to $\det T \ne 0$, and to $[T]_{\mathcal{B}}$ being invertible for a basis $\mathcal{B}$ of $V$.
   - (iii) If $S \in L(V, V)$ and $S \circ T = i_V$ or $T \circ S = i_V$, then $T \in GL(V)$ and $S = T^{-1}$.
3. (Groups of matrices) If $\dim_F V = n \ge 1$ and $\mathcal{B}$ is a basis of $V$, then the function $GL(V) \to GL_n(F)$ with value $[T]_{\mathcal{B}}$ at $T \in GL(V)$ is an isomorphism of groups. Its inverse is the function with value $C_{\mathcal{B}} \circ T_A \circ C_{\mathcal{B}}^{-1}$ at $A$. If $\mathcal{A}$ is also a basis of $V$ and $Q = [i_V]_{\mathcal{B}\mathcal{A}}$, then $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$ for all $T \in GL(V)$. In particular, if $V = F^n$ and $\mathcal{B}$ is the standard basis, this isomorphism sends $T$ to $[T]$, and its inverse sends $A$ to $T_A$.
4. (The zero space) If $V = \{0_V\}$, then $GL(V) = \{i_V\}$, a group with one element.
5. (Transport by isomorphisms) If $W$ is a vector space over $F$ and $R : V \to W$ is an isomorphism, then the function with value $R \circ T \circ R^{-1}$ at $T \in GL(V)$ is a group isomorphism from $GL(V)$ to $GL(W)$.
6. (The real case) If $n$ is a natural number, $F = \mathbb{R}$, and $V = \mathbb{R}^n$, then $GL(\mathbb{R}^n)$ is the set of all linear maps $\mathbb{R}^n \to \mathbb{R}^n$ that are invertible in the sense of the entry on invertible linear maps, and the isomorphism of (3), the function sending $T$ to $[T]$, is a group isomorphism from $GL(\mathbb{R}^n)$ to the general linear group $GL_n(\mathbb{R})$.
7. (Maps that move points) Let $X$ be a finite set and $\sigma \in S_X$. $F^X$ and the point functions $e_x$ are as in the entry on function spaces on a finite set, and the trace $\operatorname{tr}$ of a linear map is as in the entry on the trace of a linear map over a field.
   - (i) There is exactly one $F$-linear map $L_\sigma : F^X \to F^X$ with $L_\sigma e_x = e_{\sigma(x)}$ for all $x \in X$, and $(L_\sigma f)(y) = f(\sigma^{-1}(y))$ for all $f \in F^X$ and $y \in X$.
   - (ii) If $\tau \in S_X$, then $L_{\sigma\tau} = L_\sigma \circ L_\tau$, and $L_{i_X} = i_{F^X}$. Hence $L_\sigma \in GL(F^X)$ with $(L_\sigma)^{-1} = L_{\sigma^{-1}}$, and the function $S_X \to GL(F^X)$ with value $L_\sigma$ at $\sigma \in S_X$ is a group homomorphism.
   - (iii) $\operatorname{tr} L_\sigma = |\{x \in X : \sigma(x) = x\}| \cdot 1$; that is, the trace of $L_\sigma$ is the number of fixed points of $\sigma$ times the element $1$ of $F$.
:::

## 직관

공간을 되돌릴 수 있게 바꾸는 선형 변환들을 모은 것이 $GL(V)$입니다. 두 변환을 잇달아 하면 다시 되돌릴 수 있는 변환이고, 아무것도 하지 않는 변환이 있으며, 각 변환을 되돌리는 변환이 있으므로 군이 됩니다. 행렬의 군 $GL_n(F)$는 같은 것을 좌표로 적은 것입니다. 좌표를 잡으면 변환이 행렬로 바뀌고, 변환의 합성이 행렬의 곱으로 바뀌므로 두 군은 같은 모양입니다((3)). 좌표를 바꾸면 행렬은 $Q^{-1}AQ$로 바뀌지만 군의 모양은 그대로입니다.

표현론에서 군 $G$의 표현은 $G$에서 $GL(V)$로의 준동형입니다. 좌표 없이 $GL(V)$로 말하면 기저를 고르지 않고 생각할 수 있고, 계산이 필요할 때 (3)으로 행렬로 옮깁니다.

## 증명

:::proof
**1의 증명.** [[symmetric-group|대칭군]]의 (1)에 의해 $S_V$는 합성에 대해 군이고 항등원은 $i_V$, $T$의 역원은 역함수 $T^{-1}$이다. $GL(V) \subseteq S_V$이다. $i_V$는 선형이고 전단사이므로 $i_V \in GL(V)$이다. $S, T \in GL(V)$이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $S \circ T$는 선형이고, [[composition-preserves-injectivity-and-surjectivity|합성의 단사·전사]]의 3에 의해 전단사이므로 $S \circ T \in GL(V)$이다. $T \in GL(V)$이면 $T$는 동형사상이므로 그 (4)에 의해 $T^{-1}$은 선형이고 동형사상이며, $T^{-1} \in GL(V)$이다. 그래서 [[subgroup|부분군]]의 판정에 의해 $GL(V)$는 $S_V$의 부분군이고, 부분군의 연산은 $S_V$의 연산을 제한한 것이다. 마지막 문장: $T \in GL(V)$이면 $S = T^{-1}$이 그런 선형사상이다. 거꾸로 그런 $S$가 있으면 $T$는 왼쪽 역과 오른쪽 역을 가지므로 전단사이고([[inverse-function|역관계와 역함수]]), 역함수의 하나뿐임에 의해 $S = T^{-1}$이다.

**2의 증명.** (i) 체 위의 선형사상과 핵의 (2)에 의해 단사인 것은 $\operatorname{Ker} T = \{0_V\}$인 것과 같고, 그 (6)을 $W = V$에 쓰면 단사, 전사, 동형사상이 서로 같다. 동형사상인 것은 정의에 의해 $T \in GL(V)$인 것이다. (ii) [[determinant-over-a-field|체 위의 행렬식]]의 (6)의 (ii)와 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (5)이다. (iii) $S \circ T = i_V$이면 $T$는 단사이다($Tv = Tv'$이면 $v = S(Tv) = S(Tv') = v'$). (i)에 의해 $T \in GL(V)$이고, $S = S \circ (T \circ T^{-1}) = (S \circ T) \circ T^{-1} = T^{-1}$이다. $T \circ S = i_V$이면 $T$는 전사이고($v = T(Sv)$), 같은 방법으로 $S = (T^{-1} \circ T) \circ S = T^{-1}$이다.

**3의 증명.** 이 함수를 $\Phi$라 하자. 체 위의 기저에 관한 행렬의 (5)에 의해 $T \in GL(V)$이면 $[T]_{\mathcal{B}}$는 가역이고, [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (7)에 의해 체 위의 가역과 $GL_n(F)$의 가역은 같으므로 $\Phi$의 값은 $GL_n(F)$에 속한다. 체 위의 기저에 관한 행렬의 (4)에 의해 $\Phi(S \circ T) = [S]_{\mathcal{B}}[T]_{\mathcal{B}} = \Phi(S)\Phi(T)$이므로 $\Phi$는 [[group-homomorphism|군 준동형]]이다. 그 (3)에 의해 $\Phi(S) = \Phi(T)$이면 $S = T$이다. $A \in GL_n(F)$라 하자. 체 위의 가역행렬의 (2)에 의해 $T_A$는 동형사상이고, 그 기저에 관한 행렬의 (1)에 의해 $C_{\mathcal{B}}$도 동형사상이므로 $T = C_{\mathcal{B}} \circ T_A \circ C_{\mathcal{B}}^{-1}$은 (1)에 의해 $GL(V)$의 원소이다. 기저에 관한 행렬의 정의에 의해 $[T]_{\mathcal{B}}$는 $C_{\mathcal{B}}^{-1} \circ T \circ C_{\mathcal{B}} = T_A$의 행렬 $[T_A]$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 이것은 $A$이다. 그래서 $\Phi$는 전사이고, 군 준동형이고 전단사이므로 동형사상이며, 역함수는 이 $A$에서 $T$로의 함수이다. 기저 바꿈의 등식은 체 위의 기저에 관한 행렬의 (6)이다. $V = F^n$이고 $\mathcal{B}$가 표준기저 $\mathcal{E}$이면 그 (8)에 의해 $C_{\mathcal{E}} = i_{F^n}$이고 $[T]_{\mathcal{E}} = [T]$이므로 마지막 문장이 나온다.

**4의 증명.** $V = \{0_V\}$이면 $V$에서 $V$로의 함수는 $i_V$ 하나뿐이고, 이것은 선형이고 전단사이다.

**5의 증명.** 체 위의 선형사상과 핵의 (4)에 의해 $R^{-1}$은 선형인 동형사상이므로, $T \in GL(V)$이면 $R \circ T \circ R^{-1}$은 선형이고 전단사인 $W \to W$이다. 이 함수를 $\Psi$라 하면 $\Psi(S \circ T) = R \circ S \circ R^{-1} \circ R \circ T \circ R^{-1} = \Psi(S) \circ \Psi(T)$이므로 준동형이고, $U \in GL(W)$에서의 값이 $R^{-1} \circ U \circ R$인 함수가 같은 방법으로 $GL(W)$에서 $GL(V)$로 가며 $\Psi$의 역함수이다. 그래서 $\Psi$는 전단사이고 동형사상이다.

**6의 증명.** [[invertible-linear-maps|가역 선형사상]]은 $T \in L(\mathbb{R}^n, \mathbb{R}^n)$이 동형사상, 곧 전단사일 때 가역이라 한다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (6)과 체 위의 선형사상과 핵의 (9)에 의해 두 쪽의 $L(\mathbb{R}^n, \mathbb{R}^n)$은 같은 집합이므로 두 쪽의 가역인 사상 전체도 같다. 그 (6)에 의해 $[T]$도 두 쪽에서 같고, [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (7)에 의해 군 $GL_n(\mathbb{R})$은 [[general-linear-group|일반선형군]]의 것과 같다. 따라서 (3)의 동형사상이 그대로 이 동형사상이다.

**7의 증명.** (i) [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)을 $W = F^X$와 $x$에서의 값이 $e_{\sigma(x)}$인 함수 $w$에 쓰면 모든 $x$에서 $L_\sigma e_x = e_{\sigma(x)}$인 선형사상 $L_\sigma$가 정확히 하나 있다. $M$을 $f \in F^X$에서의 값이 $f \circ \sigma^{-1}$인 함수 $F^X \to F^X$라 하자. 그 (1)에 의해 $F^X$의 연산은 점마다의 연산이므로 $y \in X$에서 $(f + g)(\sigma^{-1}(y)) = f(\sigma^{-1}(y)) + g(\sigma^{-1}(y))$이고 $(\alpha f)(\sigma^{-1}(y)) = \alpha f(\sigma^{-1}(y))$이며, $M$은 선형이다. $x, y \in X$이면 $e_x(\sigma^{-1}(y))$는 $\sigma^{-1}(y) = x$, 곧 $y = \sigma(x)$일 때 $1$이고 아니면 $0$이므로 $M e_x = e_{\sigma(x)}$이다. 하나뿐임에 의해 $L_\sigma = M$이고, 이것이 둘째 식이다.

(ii) [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $L_\sigma \circ L_\tau$는 선형이고, $x \in X$에서 $L_\sigma(L_\tau e_x) = L_\sigma e_{\tau(x)} = e_{\sigma(\tau(x))}$이다. [[symmetric-group|대칭군]]의 (1)에 의해 $S_X$의 곱은 합성이므로 $\sigma\tau = \sigma \circ \tau$이고, 이 값은 $L_{\sigma\tau} e_x$이다. (i)의 하나뿐임에 의해 $L_{\sigma\tau} = L_\sigma \circ L_\tau$이다. 선형사상 $i_{F^X}$는 $e_x$를 $e_x = e_{i_X(x)}$로 보내므로 같은 방법으로 $L_{i_X} = i_{F^X}$이다. 그러면 $L_\sigma \circ L_{\sigma^{-1}} = L_{\sigma\sigma^{-1}} = L_{i_X} = i_{F^X}$이고 같은 방법으로 $L_{\sigma^{-1}} \circ L_\sigma = i_{F^X}$이므로, (1)의 마지막 문장에 의해 $L_\sigma \in GL(F^X)$이고 $(L_\sigma)^{-1} = L_{\sigma^{-1}}$이다. 첫 등식이 준동형의 조건이다.

(iii) $E = \{x \in X : \sigma(x) = x\}$로 두면 $E \subseteq X$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $E$는 유한집합이다. $X = \emptyset$이면 유한집합 위의 함수 공간의 (4)에 의해 $\dim_F F^X = 0$이므로 대각합의 정의에 의해 $\operatorname{tr} L_\sigma = 0$이고, $E = \emptyset$이므로 $|E| \cdot 1 = 0$이다. $n = |X| \ge 1$이고 $h$가 $X$의 나열이라 하자. 그 (4)에 의해 $\mathcal{B} = (e_{h(1)}, \dots, e_{h(n)})$은 $F^X$의 기저이고 $g \in F^X$의 좌표는 $g(h(1)), \dots, g(h(n))$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $[L_\sigma]_{\mathcal{B}}$의 $k$번째 열은 $[L_\sigma e_{h(k)}]_{\mathcal{B}} = [e_{\sigma(h(k))}]_{\mathcal{B}}$이고, 그 $k$번째 성분은 $e_{\sigma(h(k))}(h(k))$이다. 그래서 대각합의 정의와 [[trace-over-a-field|체 위의 대각합]]의 정의에 의해 $\operatorname{tr} L_\sigma = \sum_{k=1}^{n} u(h(k))$이고, 여기서 $u : X \to F$는 $x$에서의 값이 $e_{\sigma(x)}(x)$인 함수이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 정의에 의해 이것은 $\sum_{x \in X} u(x)$이다. $x \in X - E$이면 $\sigma(x) \ne x$이므로 $u(x) = 0$이고, $x \in E$이면 $u(x) = e_x(x) = 1$이다. 그 (7)의 (iii)과 (4)의 (iii)에 의해 $\sum_{x \in X} u(x) = \sum_{x \in E} u(x) = |E| \cdot 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[유한체 위의 평면의 일반선형군]
$F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3))이고 $V = F^2$이라 합시다. (3)에 의해 $GL(V)$는 $GL_2(\mathbb{Z}_2)$와 동형입니다. $2 \times 2$ 행렬이 가역인 것은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해 두 열이 $F^2$의 기저일 때이고, 첫째 열은 $0$이 아닌 벡터 $3$개 가운데 하나, 둘째 열은 $0$과 첫째 열이 아닌 벡터 $2$개 가운데 하나이므로 $|GL(V)| = 3 \cdot 2 = 6$입니다.
:::

:::example[세 점 위에서 자리를 옮기는 사상]
$X = \{1, 2, 3\}$이면 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (5)에 의해 $F^X = F^3$입니다. $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$인 $\sigma \in S_3$에 대해 (7)의 (i)의 $L_\sigma$는 $e_1, e_2, e_3$을 차례로 $e_2, e_3, e_1$로 보내므로, 표준기저에 관한 행렬 $[L_\sigma]$는 행이 $(0, 0, 1)$, $(1, 0, 0)$, $(0, 1, 0)$인 행렬이고 $L_\sigma(f_1, f_2, f_3) = (f_3, f_1, f_2)$입니다. 둘째 식으로도 $(L_\sigma f)(1) = f(\sigma^{-1}(1)) = f(3)$입니다. 대각성분이 모두 $0$이므로 $\operatorname{tr} L_\sigma = 0$이고, $\sigma$는 고정점이 없으므로 (7)의 (iii)과 맞습니다. $1$과 $2$만 맞바꾸는 $\tau$이면 $L_\tau$의 행렬은 행이 $(0, 1, 0)$, $(1, 0, 0)$, $(0, 0, 1)$이고 대각합 $1$은 고정점 $3$ 하나에 해당합니다.
:::

:::counterexample[무한차원에서는 단사만으로 부족하다]
(2)의 (i)은 유한차원의 진술입니다. $V = \mathbb{R}^{\mathbb{N}}$(자연수에서 실수로의 함수 전체)에서 $T$를 $(Tf)(1) = 0$, $n \ge 2$이면 $(Tf)(n) = f(n - 1)$인 사상이라 하면 $T$는 선형이고 단사이지만, 모든 $Tf$의 $1$에서의 값이 $0$이므로 $e_1$이 상에 없어 전사가 아닙니다. 그래서 $T \notin GL(V)$입니다. 이 $T$에 대해 $S$를 $(Sf)(n) = f(n + 1)$로 두면 $S \circ T = i_V$이지만 $T \circ S \ne i_V$이므로, 이 $V$에서는 (2)의 (iii)의 결론도 성립하지 않습니다.
:::

## 확인 질문

:::check[$GL(V)$에 영사상 $o$가 들어 있는가? $GL(V)$는 $L(V, V)$의 부분공간인가?]
$V \ne \{0_V\}$이면 $o$는 단사가 아니므로 $o \notin GL(V)$이고, 영벡터를 포함하지 않으므로 $GL(V)$는 부분공간이 아닙니다. $V = \{0_V\}$이면 $o = i_V$이므로 $GL(V) = L(V, V) = \{o\}$이고, 이때는 부분공간입니다.
:::

:::check[$\mathbb{Z}_2$ 위에서 $\operatorname{tr} L_\sigma = [0]$이면 $\sigma$에 고정점이 없는가?]
아닙니다. $F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3))이고 $X = \{1, 2\}$, $\sigma = i_X$이면 (7)의 (ii)에 의해 $L_\sigma = i_{F^X}$이고, (7)의 (iii)에 의해 $\operatorname{tr} L_\sigma = 2 \cdot [1] = [0]$이지만 고정점은 $2$개입니다. (7)의 (iii)은 고정점의 개수 자체가 아니라 그 개수에 $1$을 곱한 체의 원소를 줍니다.
:::

:::check[$\dim_F V = 1$이면 $GL(V)$는 아벨군인가?]
그렇습니다. (3)에 의해 $GL(V)$는 $GL_1(F)$와 동형이고, $1 \times 1$ 행렬의 곱은 성분의 곱이므로 체의 곱셈의 교환법칙에 의해 아벨군입니다. $GL(V)$의 원소는 $0$이 아닌 $\lambda \in F$에 대한 $\lambda\, i_V$ 꼴입니다.
:::
