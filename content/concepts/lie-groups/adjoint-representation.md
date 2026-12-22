---
title: 행렬군의 딸림 표현
title_en: The Adjoint Representation of a Matrix Group
aliases: [딸림 표현 Ad, 행렬군의 딸림 작용, adjoint representation, adjoint mapping, adjoint action]
kind: definition
field: lie-groups
msc: ["22E15", "22A05"]
level: undergrad
summary: 닫힌 행렬군의 원소 A 가 켤레 X ↦ AXA⁻¹ 로 리 대수에 하는 일 Ad(A) 를 정의한다. 이것이 리 대수의 자기동형이고 기저를 정하면 연속 준동형이 된다는 것, 언제 항등함수인지, SU(2) 와 SO(3) 에서는 회전 그 자체라는 것을 보인다.
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, lie-algebra, matrix-exponential, complex-matrix-exponential-laws, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, identity-component-and-exponentials, connected-space, subgroup-examples, matrix-in-bases, change-of-basis-and-similarity, matrix-space-metric, composition-of-continuous-maps, conjugation-by-unit-quaternions, quaternion, rotation-about-an-axis, cross-product, standard-basis, lie-algebras-of-classical-groups, rotation-group, special-unitary-group, matrix-group-examples]
sources:
  - ref: hall-groups-and-representations
    loc: "1장 Groups, 5절 Exercises, 연습문제 7, p.6; 3장 Lie Algebras and the Exponential Mapping, 6절 Properties of the Lie Algebra, Definition 3.19, Proposition 3.20 과 그 다음 문단, p.43; 10절 Exercises, 연습문제 12, p.51; 5장 Basic Representation Theory, 3.3소절 The Adjoint Representation, p.70; 5장 10절 Exercises, 연습문제 4, p.96, 연습문제 17, p.99"
    checked: original
    note: "Definition 3.19 는 (Ad A)(X) = AXA⁻¹ 를 딸림 사상(adjoint mapping)이라 부르고, Proposition 3.20 은 Ad(A) 가 가역 선형사상이고 역이 Ad(A⁻¹) 이며 Ad 가 군 준동형이라는 것이다. 출처의 증명은 'Easy.' 와, AXA⁻¹ 이 리 대수에 든다는 것은 Proposition 3.15 가 보장한다는 말이다. 다음 문단은 GL(𝔤) 를 GL(k; ℝ) 로 보고((3)) 연속은 쉽게 보일 수 있다고만 한다. 3장 연습문제 12 는 Ad(A) 가 리 대수의 자기동형이라는 것이다((1)). 5장 연습문제 4 는 SO(3) 의 딸림 표현이 표준 표현과 동치라는 것으로 (6)의 (ii)에 해당한다. 5장 연습문제 17 은 SU(2) 의 딸림 표현의 상이 SO(3) 이고 핵이 {I, −I} 임을 보이라는 것으로, (6)의 (i)과 첫째 확인 질문에 겹친다. 1장 연습문제 7 은 h 를 ghg⁻¹ 로 보내는 자기동형과, g 에 그것을 대응시키는 준동형의 핵이 중심이라는 것이다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.3절 Exponential map and adjoint representation, Definition 1.39 와 식 (1.3.2)–(1.3.4), p.17; Exercise 1.41, p.18; 1.4절 Closed subgroups, Corollary 1.55 의 (i)과 증명, p.23"
    checked: original
    note: "출처는 Ad(g) 를 켤레 함수의 단위원에서의 미분으로 정의하고 켤레한 것의 지수의 식을 적는다. (1)의 마지막 문장과 (2)이다. Exercise 1.41 의 (ii)는 행렬군에서 Ad(g)Y = gYg⁻¹ 임을 보이라는 것이고, Corollary 1.55 의 (i)은 연결인 리 군의 중심이 Ad 의 핵이라는 것이다((4)의 둘째 문장)."
  - ref: etingof-lie-groups
    loc: "4.5절 Left translation, right translation, and adjoint action, Definition 4.18, p.30; 7.1절 The exponential map, Theorem 7.5 의 (iv), p.42; 7.2절 The commutator, Proposition 7.11 의 (ii), p.44; 9.2절 The center of G and g, Proposition 9.8 과 증명, p.50–51"
    checked: original
    note: "Theorem 7.5 의 (iv)는 켤레한 것의 지수의 식이고((2)), Proposition 7.11 의 (ii)는 딸림 작용이 괄호를 지킨다는 것이다((1)). Proposition 9.8 의 증명은 연결인 리 군의 중심이 딸림 표현의 핵이라는 것을 보인다((4)의 둘째 문장). 연결이 아닌 군에서의 (4)는 단위행렬의 경로 성분으로 적었다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]이고, $F = \mathbb{C}$여도 $\mathbb{R}$ 위의 [[lie-algebra|리 대수]]로만 본다. $\exp$는 [[matrix-exponential|행렬 지수]], 연속 준동형과 행렬군의 동형사상은 [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]], $\operatorname{Lie}(\varphi)$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다.

**정의.** $A \in G$이고 $X \in \operatorname{Lie}(G)$이면 $AXA^{-1} \in \operatorname{Lie}(G)$이다(행렬군의 리 대수의 (2)). $X$에서의 값이
$$
\operatorname{Ad}(A)X = AXA^{-1}
$$
인 함수를 $\operatorname{Ad}(A) : \operatorname{Lie}(G) \to \operatorname{Lie}(G)$로 쓰고, $A$에서의 값이 $\operatorname{Ad}(A)$인 함수 $\operatorname{Ad}$를 $G$의 **딸림 표현**(adjoint representation)이라 한다.

다음이 성립한다. 아래에서 $A, B \in G$이다.

1. (리 대수의 자기동형) $\operatorname{Ad}(A)$는 $\operatorname{Lie}(G)$에서 자기 자신으로의 리 대수의 동형사상이다. $\operatorname{Ad}(I_n)$은 항등함수이고 $\operatorname{Ad}(AB) = \operatorname{Ad}(A) \circ \operatorname{Ad}(B)$이며 $\operatorname{Ad}(A^{-1}) = \operatorname{Ad}(A)^{-1}$이다. $C$에서의 값이 $ACA^{-1}$인 함수 $c_A : G \to G$는 행렬군의 동형사상이고 $\operatorname{Lie}(c_A) = \operatorname{Ad}(A)$이다.
2. (지수) $X \in \operatorname{Lie}(G)$이면
   $$
   \exp(\operatorname{Ad}(A)X) = A\exp(X)A^{-1}
   $$
   이다.
3. (행렬로 쓴 딸림 표현) $d = \dim \operatorname{Lie}(G) \ge 1$이고 $\mathcal{B}$가 $\operatorname{Lie}(G)$의 기저이면, $A$에서의 값이 $d \times d$ 실행렬
   $$
   \operatorname{Ad}_{\mathcal{B}}(A) = [\operatorname{Ad}(A)]_{\mathcal{B}}
   $$
   인 함수 $\operatorname{Ad}_{\mathcal{B}} : G \to GL_d(\mathbb{R})$는 연속 준동형이다. $\mathcal{C}$도 $\operatorname{Lie}(G)$의 기저이면, $A$에 따르지 않는 $Q \in GL_d(\mathbb{R})$이 있어 모든 $A \in G$에서 $\operatorname{Ad}_{\mathcal{C}}(A) = Q^{-1}\operatorname{Ad}_{\mathcal{B}}(A)Q$이다.
4. (항등함수가 되는 원소) $G_0$이 $G$에서 $I_n$을 포함하는 경로 성분일 때([[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]])
   $$
   \begin{aligned}
   &\{A \in G : \operatorname{Ad}(A)\text{는 항등함수}\} \\
   &= \{A \in G : \text{모든 } C \in G_0\text{에서} \\
   &\qquad AC = CA\}
   \end{aligned}
   $$
   이다. $G$가 [[connected-space|연결]]이면 이 집합은 중심 $Z(G)$이다.
5. (아벨군) $G$가 아벨군이면 모든 $A \in G$에서 $\operatorname{Ad}(A)$는 항등함수이다.
6. ($\operatorname{SU}(2)$와 $\operatorname{SO}(3)$)
   - (i) $G = \operatorname{SU}(2)$이고 $\mathcal{B}$가 $\mathfrak{su}(2)$의 기저 $\mathbf{i}, \mathbf{j}, \mathbf{k}$이면 $\operatorname{Ad}_{\mathcal{B}}$의 값은 모두 $\operatorname{SO}(3)$에 속하고 $\operatorname{Ad}_{\mathcal{B}}(q) = \Phi_{\mathrm{rot}}(q)$이다. $\Phi_{\mathrm{rot}}$는 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 것이다.
   - (ii) $G = \operatorname{SO}(3)$이면 모든 $v \in \mathbb{R}^3$에서 $\operatorname{Ad}(A)K_v = K_{Av}$이다. $K_v$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. 따라서 $\mathcal{B}$가 $\mathfrak{so}(3)$의 기저 $K_{e_1}, K_{e_2}, K_{e_3}$이면 $\operatorname{Ad}_{\mathcal{B}}(A) = A$이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$. Even if $F = \mathbb{C}$, we regard $\operatorname{Lie}(G)$ only as a Lie algebra over $\mathbb{R}$.

**Definition.** If $A \in G$ and $X \in \operatorname{Lie}(G)$, then $AXA^{-1} \in \operatorname{Lie}(G)$. Write $\operatorname{Ad}(A) : \operatorname{Lie}(G) \to \operatorname{Lie}(G)$ for the function whose value at $X$ is
$$
\operatorname{Ad}(A)X = AXA^{-1}.
$$
The function $\operatorname{Ad}$ whose value at $A$ is $\operatorname{Ad}(A)$ is the **adjoint representation** of $G$.

The following hold, where $A, B \in G$.

1. (Automorphisms of the Lie algebra) $\operatorname{Ad}(A)$ is an isomorphism of Lie algebras from $\operatorname{Lie}(G)$ to itself. $\operatorname{Ad}(I_n)$ is the identity function, $\operatorname{Ad}(AB) = \operatorname{Ad}(A) \circ \operatorname{Ad}(B)$ and $\operatorname{Ad}(A^{-1}) = \operatorname{Ad}(A)^{-1}$. The function $c_A : G \to G$ with value $ACA^{-1}$ at $C$ is an isomorphism of matrix groups and $\operatorname{Lie}(c_A) = \operatorname{Ad}(A)$.
2. (Exponentials) If $X \in \operatorname{Lie}(G)$, then
   $$
   \exp(\operatorname{Ad}(A)X) = A\exp(X)A^{-1}.
   $$
3. (The adjoint representation in matrices) Let $d = \dim \operatorname{Lie}(G) \ge 1$ and let $\mathcal{B}$ be a basis of $\operatorname{Lie}(G)$. The function $\operatorname{Ad}_{\mathcal{B}} : G \to GL_d(\mathbb{R})$ whose value at $A$ is the $d \times d$ real matrix
   $$
   \operatorname{Ad}_{\mathcal{B}}(A) = [\operatorname{Ad}(A)]_{\mathcal{B}}
   $$
   is a continuous homomorphism. If $\mathcal{C}$ is another basis of $\operatorname{Lie}(G)$, there is $Q \in GL_d(\mathbb{R})$, not depending on $A$, such that $\operatorname{Ad}_{\mathcal{C}}(A) = Q^{-1}\operatorname{Ad}_{\mathcal{B}}(A)Q$ for every $A \in G$.
4. (Elements acting as the identity) If $G_0$ is the path component of $G$ containing $I_n$, then
   $$
   \begin{aligned}
   &\{A \in G : \operatorname{Ad}(A)\text{ is the identity}\} \\
   &= \{A \in G : AC = CA \\
   &\qquad \text{for every } C \in G_0\}.
   \end{aligned}
   $$
   If $G$ is connected, this set is the center $Z(G)$.
5. (Abelian groups) If $G$ is abelian, then $\operatorname{Ad}(A)$ is the identity function for every $A \in G$.
6. ($\operatorname{SU}(2)$ and $\operatorname{SO}(3)$)
   - (i) If $G = \operatorname{SU}(2)$ and $\mathcal{B}$ is the basis $\mathbf{i}, \mathbf{j}, \mathbf{k}$ of $\mathfrak{su}(2)$, then every value of $\operatorname{Ad}_{\mathcal{B}}$ is in $\operatorname{SO}(3)$ and $\operatorname{Ad}_{\mathcal{B}}(q) = \Phi_{\mathrm{rot}}(q)$.
   - (ii) If $G = \operatorname{SO}(3)$, then $\operatorname{Ad}(A)K_v = K_{Av}$ for every $v \in \mathbb{R}^3$. Hence if $\mathcal{B}$ is the basis $K_{e_1}, K_{e_2}, K_{e_3}$ of $\mathfrak{so}(3)$, then $\operatorname{Ad}_{\mathcal{B}}(A) = A$.
:::

## 직관

팽이가 연직인 축 둘레로 돌고 있습니다. 팽이가 놓인 상자를 통째로 기울이면 팽이는 같은 빠르기로, 기울어진 축 둘레로 돕니다. 상자를 기울이는 회전이 $A$이고 팽이의 속도가 $X$일 때, 기울인 뒤의 속도가 $AXA^{-1}$입니다. 군의 원소가 속도를 다른 속도로 바꾸는 이 일이 $\operatorname{Ad}(A)$입니다. (6)의 (ii)는 바로 이 그림입니다. 축이 $v$이던 것이 축이 $Av$인 것으로 바뀝니다.

$n \times n$ 행렬의 군이 $d$차원 공간 $\operatorname{Lie}(G)$에 작용하게 되므로, 군마다 저절로 딸려 오는 새 행렬 표현이 하나 생깁니다. 크기 $d$는 $n$과 다를 수 있습니다. $2 \times 2$ 복소 행렬의 군 $\operatorname{SU}(2)$에서는 $3 \times 3$ 실행렬이 나오고, 그것이 앞에서 만난 $\Phi_{\mathrm{rot}}$입니다.

(4)는 이 표현이 무엇을 잊는지 말합니다. 가까운 원소들과 모두 순서를 바꿀 수 있는 $A$는 속도를 하나도 바꾸지 않습니다.

## 성질의 증명

:::proof
**(1)의 증명.** $\operatorname{Ad}(A)$는 $\mathbb{R}$-선형이고
$$
\begin{aligned}
&[AXA^{-1}, AYA^{-1}] \\
&\quad = AXYA^{-1} - AYXA^{-1} \\
&\quad = A[X, Y]A^{-1}
\end{aligned}
$$
이므로 리 대수 준동형이다. $\operatorname{Ad}(I_n)X = X$이고 $\operatorname{Ad}(AB)X = ABXB^{-1}A^{-1} = \operatorname{Ad}(A)(\operatorname{Ad}(B)X)$이다. $B = A^{-1}$로 두면 $\operatorname{Ad}(A)$와 $\operatorname{Ad}(A^{-1})$은 서로 역함수이므로 $\operatorname{Ad}(A)$는 동형사상이다. $AGA^{-1} = G$이므로 $c_A$는 행렬군의 연속 준동형의 (3)의 (iv)에서 $P = A$로 둔 함수이고 행렬군의 동형사상이다. 모든 실수 $t$에서 $c_A(\exp(tX)) = A\exp(tX)A^{-1} = \exp(tAXA^{-1})$이므로(행렬 지수의 (7)) 연속 준동형이 주는 리 대수 준동형의 (1)의 유일성에 의해 $\operatorname{Lie}(c_A)X = AXA^{-1}$이다.

**(2)의 증명.** 행렬 지수의 (7)이다.

**(3)의 증명.** 기저에 관한 행렬의 (4), (6)과 (1)에 의해 $\operatorname{Ad}_{\mathcal{B}}(AB) = \operatorname{Ad}_{\mathcal{B}}(A)\operatorname{Ad}_{\mathcal{B}}(B)$이고 $\operatorname{Ad}_{\mathcal{B}}(A)$는 가역이다. 연속을 보이자. $\mathcal{B} = Y_1, \dots, Y_d$라 하고 $j, k \in \{1, \dots, d\}$라 하자. 기저에 관한 행렬의 (2)에 의해 $\operatorname{Ad}_{\mathcal{B}}(A)$의 $(j, k)$ 성분은 $AY_kA^{-1}$의 $\mathcal{B}$에 관한 $j$번째 좌표이다. $A$에서의 값이 $AY_kA^{-1}$인 함수 $G \to \operatorname{Lie}(G)$는 연속이다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i), (iv)). $Z \in \operatorname{Lie}(G)$에서의 값이, $j$번째 좌표 하나를 성분으로 하는 $1 \times 1$ 행렬인 함수는 $\mathbb{R}$-선형이므로 연속 준동형이 주는 리 대수 준동형의 (6)의 (i)에 의해 연속이다. 따라서 합성인 $(j, k)$ 성분은 연속이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)), 성분이 모두 연속이므로 $\operatorname{Ad}_{\mathcal{B}}$는 연속이다(행렬 공간의 노름과 거리의 (3)의 (ii)).

$Q = [i_{\operatorname{Lie}(G)}]_{\mathcal{B}\mathcal{C}}$로 두면 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (2)와 (3)에 의해 $Q$는 가역이고 $[\operatorname{Ad}(A)]_{\mathcal{C}} = Q^{-1}[\operatorname{Ad}(A)]_{\mathcal{B}}Q$이다. $Q$는 $A$에 따르지 않는다.

**(4)의 증명.** $\operatorname{Ad}(A)$가 항등함수라 하자. $C \in G_0$이면 $C = \exp(X_1) \cdots \exp(X_k)$인 $X_1, \dots, X_k \in \operatorname{Lie}(G)$가 있다(단위행렬의 경로 성분과 지수의 곱의 (1)). (2)에 의해 $A\exp(X_l)A^{-1} = \exp(X_l)$이므로 $A$는 각 $\exp(X_l)$과, 따라서 $C$와 교환한다. 거꾸로 $A$가 $G_0$의 모든 원소와 교환한다고 하자. $X \in \operatorname{Lie}(G)$이고 $t$가 실수이면 $\exp(tX) \in G_0$이므로(같은 (1)) $\exp(tAXA^{-1}) = A\exp(tX)A^{-1} = \exp(tX)$이다. 모든 $t$에서 그러하므로 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (7)에 의해 $AXA^{-1} = X$이다. $G$가 연결이면 $G$의 모든 원소가 지수의 곱이므로 $G_0 = G$이다(단위행렬의 경로 성분과 지수의 곱의 (1), (5)).

**(5)의 증명.** (4)에서 나온다.

**(6)의 증명.** (i) $\mathbf{i}, \mathbf{j}, \mathbf{k}$는 $\widehat{e_1}, \widehat{e_2}, \widehat{e_3}$이고, $\widehat{v}$의 이 기저에 관한 좌표벡터는 $v$이다([[quaternion|사원수]]의 정의). $q\,\widehat{e_k}\,q^{-1} = (\Phi_{\mathrm{rot}}(q)e_k)^{\wedge}$이므로(켤레 작용의 (1)) $\operatorname{Ad}_{\mathcal{B}}(q)$의 $k$번째 열은 $\Phi_{\mathrm{rot}}(q)e_k$, 곧 $\Phi_{\mathrm{rot}}(q)$의 $k$번째 열이다.

(ii) $x \in \mathbb{R}^3$이면 $AK_vA^{-1}x = A(v \times A^{-1}x) = Av \times x$이다(축과 각으로 정한 회전의 (1)의 (i), [[cross-product|외적]]의 (6)). 이 식을 모든 $x$에서 만족하는 행렬은 $K_{Av}$이다. $K_v$는 $v$에 대하여 선형이므로 $K_v$의 기저 $K_{e_1}, K_{e_2}, K_{e_3}$에 관한 좌표벡터는 $v$이고, $\operatorname{Ad}_{\mathcal{B}}(A)$의 $k$번째 열은 $Ae_k$이다.
:::

## 예시와 반례

:::example[직선의 아핀 변환의 군]
$G$가 실수 $a \ne 0$, $b$에 대한 행렬 $\begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$ 전체이면 $\operatorname{Lie}(G)$는 $X = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$을 기저로 갖습니다. $A = \begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$이면 $AXA^{-1} = X - bY$이고 $AYA^{-1} = aY$이므로 기저 $X, Y$에 관한 행렬은 $\begin{pmatrix} 1 & 0 \\ -b & a \end{pmatrix}$입니다. 이 행렬이 $a$와 $b$를 모두 기억하므로 이 군에서 $\operatorname{Ad}_{\mathcal{B}}$는 단사입니다.
:::

:::example[스칼라행렬이 하는 일]
$G = GL_n(F)$이고 $A = cI_n$($c \ne 0$)이면 $AXA^{-1} = X$이므로 $\operatorname{Ad}(A)$는 항등함수입니다. $F = \mathbb{C}$이면 $GL_n(\mathbb{C})$가 연결이므로 (4)에서 $\operatorname{Ad}(A)$가 항등함수인 $A$ 전체가 중심입니다.
:::

:::counterexample[중심에 들지 않지만 딸림 표현이 항등인 원소]
$G = \operatorname{O}(2)$에서 $\operatorname{Lie}(G) = \mathfrak{so}(2)$이고 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이 그 기저입니다. $A \in \operatorname{SO}(2)$이면 $AJA^{-1} = J$이고, $S = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이면 $SJS^{-1} = -J$입니다. $J \in \operatorname{SO}(2)$이기도 하므로 $\operatorname{Ad}(J)$는 항등함수이지만 $SJ \ne JS$이어서 $J$는 $\operatorname{O}(2)$의 중심에 들지 않습니다. (4)의 둘째 문장에서 연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[차원이 0 인 군]
$G = \{I_2, -I_2\}$이면 $\operatorname{Lie}(G) = \{O\}$이고 $\operatorname{Ad}(A)$는 $\{O\}$ 위의 하나뿐인 함수입니다. (3)의 $\operatorname{Ad}_{\mathcal{B}}$는 $d \ge 1$일 때만 정의했으므로 이 군에는 없습니다.
:::

## 확인 질문

:::check[$\operatorname{SU}(2)$의 딸림 표현이 항등함수가 되는 원소는 무엇인가?]
$\mathbf{1}$과 $-\mathbf{1}$입니다. (6)의 (i)에 의해 $\operatorname{Ad}(q)$가 항등함수인 것은 정확히 $\Phi_{\mathrm{rot}}(q) = I_3$일 때입니다. $\operatorname{SU}(2)$는 연결이므로 (4)에 의해 이것은 $\operatorname{SU}(2)$의 중심이기도 합니다.
:::

:::check[$\operatorname{Ad}(A)X = AXA^{-1}$에서 $AX$만 쓰면 안 되는 까닭은 무엇인가?]
$AX$는 $\operatorname{Lie}(G)$에 들지 않을 수 있습니다. $G = \operatorname{SO}(2)$이고 $A = J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $X = J$이면 $AX = -I_2$이고 이것은 반대칭행렬이 아닙니다. $AXA^{-1} = J$는 반대칭행렬입니다.
:::
