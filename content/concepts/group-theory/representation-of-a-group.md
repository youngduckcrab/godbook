---
title: 군의 표현
title_en: Representation of a Group
aliases: [표현, 복소 표현, 표현의 차원, 영표현, 행렬 표현, representation, complex representation, dimension of a representation, linear representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 표현은 복소수 위의 유한차원 벡터공간 V 와 G 에서 GL(V) 로의 군 준동형 ρ 의 쌍 (V, ρ) 이고, V 의 차원을 표현의 차원이라 한다. 표현은 V 위의 작용으로서 원소마다 선형인 것과 같고, 기저를 잡으면 GL_n(ℂ) 로의 준동형, 곧 행렬로 적은 표현이 되며 기저를 바꾸면 행렬이 한 가역행렬로 켤레된다. 영공간 위에도 표현이 하나 있다.
requires: [function, cartesian-product, group, number-groups, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, power-in-a-group, order-of-an-element, order-divides-group-order, symmetric-group, group-action, complex-field, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invertible-matrix-over-a-domain, general-linear-group-of-a-vector-space]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Definition 2.1 과 그 뒤 문단 (p.11), Example 2.8 (p.12), Definition 2.13 과 그 뒤 문단 (p.13), Exercise 2.18 (p.14)"
    checked: original
    note: "출처 Definition 2.1(p.11)은 체 k 위의 유한차원 벡터공간 V 에 대한 준동형 ρ : G → GL(V) 를 표현이라 하고, V 를 'representation space', 그 차원을 'dimension of representation' 이라 한다. 그 뒤 문단은 엄밀히는 쌍 (ρ, V) 가 표현이라고 쓰고, 기저를 하나 정하면 각 ρ(g) 를 행렬로 써서 준동형 ρ̃ : G → GLn(k) 를 얻는다고 쓰고, 그래서 표현을 GLn(k) 로의 준동형으로 생각할 수도 있다고 쓴다. 이 항목은 스칼라를 ℂ 로 정하고 쌍을 (V, ρ) 의 순서로 쓰며, 'representation space' 에는 이름을 두지 않는다. 출처의 ρ̃ 에는 기호를 두지 않고 g 에서의 값이 [ρ(g)]_ℬ 인 함수라고 쓴다. (3)이 출처의 ρ̃ 가 준동형이라는 문장과 같은 내용이고, (4)는 GLn(k) 로의 준동형에서 표현으로 가는 반대 방향을 진술한 것이다. 출처 Definition 2.13 뒤 문단(p.13)은 기저를 바꾸면 같은 ρ 에서 다른 준동형을 얻고 둘은 기저 변환 행렬로 켤레된다고 쓴다. (3)의 기저 바꿈 등식이 그 내용이다. Definition 2.13(p.13)은 선형 동형사상 T : V → V′ 가 모든 g 에서 ρ′(g) = Tρ(g)T⁻¹ 을 만족하면 두 표현이 동치라고 한다. (6)의 표현은 동형사상 R 로 이 꼴이 되도록 만든 것이다. Exercise 2.18(p.14)은 표현의 정의에서 V 가 유한차원이라는 가정을 빼 보게 한다. 이 항목은 출처처럼 V 를 유한차원으로 둔다. (1)–(6)의 증명은 이 사이트가 썼다. 예시 '두 자리를 바꾸는 2차원 표현' 의 행렬은 출처 Example 2.8(p.12)에서 n = 2 로 둔 S₂ 의 순열 표현의 행렬과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3장 Representations of finite groups: basic results 첫 문단 (p.33); 1.3절 Example 1.10, Example 1.19 의 3 (p.8–10)"
    checked: original
    note: "출처 3장 첫 문단(p.33)은 체 k 위의 군 G 의 표현을 k-벡터공간 V 와 준동형 ρ : G → GL(V) 의 쌍으로 적는다. 쌍의 순서 (V, ρ) 는 이 항목과 같다. 출처는 1장에서 결합대수의 표현을 먼저 정의하고 Example 1.19 의 3(p.10)에서 군대수의 표현과 군의 표현이 같은 것이라고 쓴다. 이 항목은 군대수를 두지 않는다. 출처 Example 1.10(p.8)은 V = 0 을 대수의 표현의 예로 든다. (5)의 영표현이 군의 경우의 같은 예이다. 이름 '영표현' 은 출처에 나오지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 [[group|군]]의 뜻의 유한군이고 $e$가 그 항등원이다. 체 $\mathbb{C}$는 [[complex-field|복소수체]]의 (1)의 것이다. $\mathbb{C}$ 위의 벡터공간, 유한차원과 차원 $\dim_{\mathbb{C}}$, 기저, 선형사상, $L(V, V)$, 합성, 항등함수 $i_V$, 행렬이 정하는 사상 $T_A$와 표준기저에 관한 행렬 $[T]$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$와 기저 변환 행렬 $[i_V]_{\mathcal{B}\mathcal{A}}$는 [[vector-space-over-a-field|체 위의 벡터공간]], [[basis-over-a-field|체 위의 기저와 좌표]], [[dimension-over-a-field|체 위의 차원]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]], [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]에서 $F = \mathbb{C}$로 둔 것이다. 일반선형군 $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 것이고, $GL_n(\mathbb{C})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이다. 준동형은 [[group-homomorphism|군 준동형]]의 뜻이다.

**표현.** $V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $\rho : G \to GL(V)$가 군 $G$에서 군 $GL(V)$로의 준동형일 때, 쌍 $(V, \rho)$를 $G$의 **표현**(representation)이라 한다. $\dim_{\mathbb{C}} V$를 이 표현의 **차원**(dimension)이라 한다. $\rho$가 문맥에서 분명하면 $(V, \rho)$를 "표현 $V$"라고도 부른다. $g \in G$이면 $\rho(g)$는 $V$의 가역 선형사상이고, 그 $v \in V$에서의 값을 $\rho(g)v$로 쓴다.

다음이 성립한다. (1)–(3)에서 $(V, \rho)$는 $G$의 표현이다.

1. (준동형의 성질) $g, h \in G$이고 $k$가 정수이면 $\rho(gh) = \rho(g) \circ \rho(h)$, $\rho(e) = i_V$, $\rho(g^{-1}) = \rho(g)^{-1}$이고, $\rho(g^k) = \rho(g)^k$이다. 여기서 $\rho(g)^{-1}$은 역함수이고 $\rho(g)^k$는 군 $GL(V)$에서의 [[power-in-a-group|거듭제곱]]이다. $m = \operatorname{ord}(g)$([[order-of-an-element|원소의 위수]])이면 $\rho(g)^m = i_V$이고, $\rho(g)^{|G|} = i_V$이다.
2. (선형인 작용) $(g, v) \in G \times V$에서의 값이 $\rho(g)v$인 함수 $G \times V \to V$는 $G$의 $V$ 위의 [[group-action|작용]]이고, 그 작용이 정하는 준동형 $\theta : G \to S_V$는 모든 $g$에서 $\theta(g) = \rho(g)$이다. 거꾸로 $V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $G$가 $V$에 작용하며, 모든 $g \in G$에서 $v$에서의 값이 $g \cdot v$인 함수 $V \to V$가 선형이면, 그 함수를 $\rho(g)$로 둔 $\rho$는 준동형 $G \to GL(V)$이고, 이 표현 $(V, \rho)$에서 앞 문장의 작용은 처음의 작용이다.
3. (행렬로 적은 표현) $n = \dim_{\mathbb{C}} V \ge 1$이고 $\mathcal{B}$가 $V$의 기저이면, $g$에서의 값이 $[\rho(g)]_{\mathcal{B}}$인 함수 $G \to GL_n(\mathbb{C})$는 준동형이다. $\mathcal{A}$도 $V$의 기저이고 $Q = [i_V]_{\mathcal{B}\mathcal{A}}$이면 모든 $g \in G$에서 $[\rho(g)]_{\mathcal{A}} = Q^{-1}[\rho(g)]_{\mathcal{B}}Q$이다.
4. (행렬에서 표현으로) $n$이 자연수이고 $R : G \to GL_n(\mathbb{C})$가 준동형이면, $g$에서의 값이 $T_{R(g)}$인 함수 $\rho : G \to GL(\mathbb{C}^n)$은 준동형이다. 따라서 $(\mathbb{C}^n, \rho)$는 차원이 $n$인 $G$의 표현이고, 모든 $g$에서 $[\rho(g)] = R(g)$이다.
5. (영표현) $V = \{0_V\}$이면 준동형 $G \to GL(V)$는 모든 $g$에서 값이 $i_V$인 함수 하나뿐이다. 이 표현 $(V, \rho)$를 **영표현**(zero representation)이라 하고, 그 차원은 $0$이다.
6. (동형사상으로 옮기기) $(V, \rho)$가 $G$의 표현이고 $W$가 $\mathbb{C}$ 위의 벡터공간이며 $R : V \to W$가 동형사상이면, $g$에서의 값이 $R \circ \rho(g) \circ R^{-1}$인 함수 $G \to GL(W)$는 준동형이다. 따라서 이것과 $W$의 쌍은 $G$의 표현이고, 그 차원은 $\dim_{\mathbb{C}} V$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. The field $\mathbb{C}$ is that of the entry on the complex field. Vector spaces over $\mathbb{C}$, finite-dimensionality and the dimension $\dim_{\mathbb{C}}$, bases, linear maps, $L(V, V)$, composition, the identity function $i_V$, the map $T_A$ given by a matrix and the matrix $[T]$ with respect to the standard basis, the matrix $[T]_{\mathcal{B}}$ with respect to a basis and the change-of-basis matrix $[i_V]_{\mathcal{B}\mathcal{A}}$ are those of the entries on linear algebra over a field with $F = \mathbb{C}$. The general linear group $GL(V)$ is that of the entry on the general linear group of a vector space, and $GL_n(\mathbb{C})$ is that of the entry on invertible matrices over a domain. Homomorphisms are group homomorphisms.

**Representations.** If $V$ is a finite-dimensional vector space over $\mathbb{C}$ and $\rho : G \to GL(V)$ is a homomorphism from the group $G$ to the group $GL(V)$, the pair $(V, \rho)$ is called a **representation** of $G$. The number $\dim_{\mathbb{C}} V$ is called the **dimension** of the representation. When $\rho$ is clear from context, $(V, \rho)$ is also called "the representation $V$". For $g \in G$, $\rho(g)$ is an invertible linear map of $V$, and its value at $v \in V$ is written $\rho(g)v$.

The following hold. In (1)–(3), $(V, \rho)$ is a representation of $G$.

1. (Properties of a homomorphism) If $g, h \in G$ and $k$ is an integer, then $\rho(gh) = \rho(g) \circ \rho(h)$, $\rho(e) = i_V$, $\rho(g^{-1}) = \rho(g)^{-1}$, and $\rho(g^k) = \rho(g)^k$. Here $\rho(g)^{-1}$ is the inverse function and $\rho(g)^k$ is the power in the group $GL(V)$. If $m = \operatorname{ord}(g)$, then $\rho(g)^m = i_V$, and $\rho(g)^{|G|} = i_V$.
2. (A linear action) The function $G \times V \to V$ with value $\rho(g)v$ at $(g, v)$ is an action of $G$ on $V$, and the homomorphism $\theta : G \to S_V$ determined by the action satisfies $\theta(g) = \rho(g)$ for all $g$. Conversely, if $V$ is a finite-dimensional vector space over $\mathbb{C}$, $G$ acts on $V$, and for every $g \in G$ the function $V \to V$ with value $g \cdot v$ at $v$ is linear, then the map $\rho$ sending $g$ to that function is a homomorphism $G \to GL(V)$, and for this representation $(V, \rho)$ the action of the previous sentence is the original action.
3. (Representations written as matrices) If $n = \dim_{\mathbb{C}} V \ge 1$ and $\mathcal{B}$ is a basis of $V$, then the function $G \to GL_n(\mathbb{C})$ with value $[\rho(g)]_{\mathcal{B}}$ at $g$ is a homomorphism. If $\mathcal{A}$ is another basis of $V$ and $Q = [i_V]_{\mathcal{B}\mathcal{A}}$, then $[\rho(g)]_{\mathcal{A}} = Q^{-1}[\rho(g)]_{\mathcal{B}}Q$ for all $g \in G$.
4. (From matrices to representations) If $n$ is a natural number and $R : G \to GL_n(\mathbb{C})$ is a homomorphism, then the function $\rho : G \to GL(\mathbb{C}^n)$ with value $T_{R(g)}$ at $g$ is a homomorphism. Hence $(\mathbb{C}^n, \rho)$ is a representation of $G$ of dimension $n$, and $[\rho(g)] = R(g)$ for all $g$.
5. (The zero representation) If $V = \{0_V\}$, the only homomorphism $G \to GL(V)$ is the function with value $i_V$ at every $g$. This representation $(V, \rho)$ is called the **zero representation**, and its dimension is $0$.
6. (Transport by an isomorphism) If $(V, \rho)$ is a representation of $G$, $W$ is a vector space over $\mathbb{C}$, and $R : V \to W$ is an isomorphism, then the function $G \to GL(W)$ with value $R \circ \rho(g) \circ R^{-1}$ at $g$ is a homomorphism. Hence the pair of $W$ and this function is a representation of $G$, of dimension $\dim_{\mathbb{C}} V$.
:::

## 직관

군은 원소를 곱하는 규칙만 가진 추상적인 대상입니다. 표현은 군의 원소 하나하나를 벡터공간의 가역 선형사상으로 바꾸되, 곱이 합성으로 가도록 바꾸는 것입니다. 그러면 군의 계산을 선형대수의 계산, 특히 행렬의 곱셈으로 할 수 있습니다.

비유하자면 표현은 군이라는 악보를 한 악기로 연주한 것입니다. 같은 악보를 피아노로도 바이올린으로도 연주할 수 있듯이 한 군에 여러 표현이 있고, 악기의 음역에 해당하는 것이 공간의 차원입니다. 비유가 맞아떨어지는 곳은 "곱하고 나서 연주한 것"과 "따로 연주한 것을 이어 붙인 것"이 같다는 조건, 곧 $\rho(gh) = \rho(g) \circ \rho(h)$입니다. 악보에 없는 소리가 나는 연주도 있을 수 있는데, 서로 다른 $g$가 같은 사상으로 갈 수 있다는 점이 그것입니다. 극단적으로 영표현은 모든 원소를 항등사상 하나로 보냅니다.

(2)는 표현을 다른 말로 한 것입니다. 군의 작용은 원소마다 집합의 치환을 주는데, 그 치환이 모두 선형이면 표현이고 거꾸로도 그렇습니다. (3)과 (4)는 표현을 행렬로 적는 법입니다. 기저를 하나 고르면 행렬이 나오고, 기저를 바꾸면 모든 원소의 행렬이 같은 $Q$로 한꺼번에 켤레됩니다.

## 성질의 증명

:::proof
**1의 증명.** $\rho$는 준동형이므로 $\rho(gh) = \rho(g)\rho(h)$이고, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $GL(V)$의 곱은 합성이므로 이것은 $\rho(g) \circ \rho(h)$이다. [[group-homomorphism|군 준동형]]의 (1), (2), (3)에 의해 $\rho(e)$는 $GL(V)$의 항등원이고, $\rho(g^{-1})$는 $\rho(g)$의 $GL(V)$에서의 역원이며, $\rho(g^k) = \rho(g)^k$이다. 일반선형군의 (1)에 의해 그 항등원은 $i_V$이고 $\rho(g)$의 역원은 역함수 $\rho(g)^{-1}$이다. $G$는 유한군이므로 [[order-of-an-element|원소의 위수]]의 (6)에 의해 $g$의 위수는 유한하고, 위수의 정의에 의해 $g^m = e$이다. 그래서 $\rho(g)^m = \rho(g^m) = \rho(e) = i_V$이다. [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (2)에 의해 $g^{|G|} = e$이므로 같은 방법으로 $\rho(g)^{|G|} = i_V$이다.

**2의 증명.** 이 함수의 값을 $g \cdot v = \rho(g)v$로 쓰자. (1)에 의해 $e \cdot v = i_V(v) = v$이고, $(gh) \cdot v = (\rho(g) \circ \rho(h))(v) = \rho(g)(\rho(h)v) = g \cdot (h \cdot v)$이다. 그래서 작용의 조건 (i), (ii)가 성립한다. [[group-action|군의 작용]]의 (1)에서 $\theta(g)$는 $v$에서의 값이 $g \cdot v = \rho(g)v$인 함수이므로 $\theta(g) = \rho(g)$이다.

거꾸로 처음의 작용을 생각하자. 군의 작용의 (1)과 (2)에 의해 그 작용이 정하는 $\theta(g)$는 $v$에서의 값이 $g \cdot v$인 함수로서 $S_V$의 원소이고, $\theta : G \to S_V$는 준동형이다. 가정에 의해 $\theta(g)$는 선형이고 전단사이므로 $\theta(g) \in GL(V)$이다. 일반선형군의 (1)에 의해 $GL(V)$는 $S_V$의 부분군이므로, 군 준동형의 (5)의 (ii)에 의해 같은 함수를 $\rho : G \to GL(V)$로 선언한 것은 준동형이다. 이 표현에서 앞 문장의 작용의 값은 $\rho(g)v = \theta(g)(v) = g \cdot v$이므로 처음의 작용과 같다.

**3의 증명.** 일반선형군의 (3)에 의해 $T \in GL(V)$에서의 값이 $[T]_{\mathcal{B}}$인 함수 $\Phi : GL(V) \to GL_n(\mathbb{C})$는 군의 동형사상이고, 특히 준동형이다. 문장의 함수는 합성 $\Phi \circ \rho$이므로 군 준동형의 (4)에 의해 준동형이다. 기저 바꿈의 등식은 일반선형군의 (3)의 마지막 등식에서 $T = \rho(g)$로 둔 것이다.

**4의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^n$은 $\mathbb{C}$ 위에서 $n$차원이므로 유한차원이다. 일반선형군의 (3)을 $V = \mathbb{C}^n$과 표준기저에 쓰면 $T \in GL(\mathbb{C}^n)$을 $[T]$로 보내는 함수는 동형사상이고 그 역은 $A$를 $T_A$로 보낸다. [[group-isomorphism|군의 동형]]의 (1)에 의해 이 역함수 $\Psi : GL_n(\mathbb{C}) \to GL(\mathbb{C}^n)$도 동형사상이다. $\rho = \Psi \circ R$이므로 군 준동형의 (4)에 의해 $\rho$는 준동형이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 $[T_{R(g)}] = R(g)$이다.

**5의 증명.** 일반선형군의 (4)에 의해 $GL(V) = \{i_V\}$이므로 $G$에서 $GL(V)$로의 함수는 모든 값이 $i_V$인 것 하나뿐이다. 이 함수는 군 준동형의 (4)의 자명한 준동형이다. 체 위의 차원의 (6)에 의해 $\dim_{\mathbb{C}} V = 0$이다.

**6의 증명.** 일반선형군의 (5)에 의해 $T \in GL(V)$에서의 값이 $R \circ T \circ R^{-1}$인 함수 $\Psi : GL(V) \to GL(W)$는 군 동형사상이다. 문장의 함수는 $\Psi \circ \rho$이므로 군 준동형의 (4)에 의해 준동형이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $W$는 유한차원이고 $\dim_{\mathbb{C}} W = \dim_{\mathbb{C}} V$이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 자리를 바꾸는 2차원 표현]
$G = \mathbb{Z}_2 = \{[0], [1]\}$([[number-groups|수로 이루어진 군]]의 (4)의 덧셈군)로 두고
$$
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
에 대하여 $R([0]) = I_2$, $R([1]) = P$로 둡니다. $PP = I_2$이므로 $R([1] + [1]) = R([0]) = I_2 = PP = R([1])R([1])$이고, $[0]$이 들어간 나머지 세 경우는 $I_2$를 곱하는 것이라 바로 맞습니다. 그래서 $R : \mathbb{Z}_2 \to GL_2(\mathbb{C})$는 준동형이고, (4)에 의해 $\rho([1]) = T_P$, 곧 $\rho([1])(x_1, x_2) = (x_2, x_1)$인 2차원 표현 $(\mathbb{C}^2, \rho)$가 됩니다.

기저를 $\mathcal{A} = ((1, 1), (1, -1))$로 바꾸어 봅니다. $Q = [i_{\mathbb{C}^2}]_{\mathcal{E}\mathcal{A}}$(표준기저 $\mathcal{E}$)의 열은 $(1, 1)$, $(1, -1)$이고
$$
Q^{-1}PQ = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
입니다. 실제로 $\rho([1])$은 $(1, 1)$을 그대로 두고 $(1, -1)$을 $(-1, 1)$로 보냅니다. (3)에 의해 이 기저에서 $\rho([1])$의 행렬은 대각행렬이 됩니다.
:::

:::counterexample[원소마다 가역 사상을 주어도 표현이 아닐 수 있다]
$V = \mathbb{C}^1$이고 $G = \mathbb{Z}_2$일 때 $\rho([0]) = i_V$, $\rho([1]) = 2\,i_V$로 두어 봅니다. 두 값은 모두 $GL(V)$에 속합니다. 그러나 $\rho([1] + [1]) = \rho([0]) = i_V$인데 $\rho([1]) \circ \rho([1]) = 4\,i_V$이므로 $\rho$는 준동형이 아니고, $(V, \rho)$는 표현이 아닙니다. (1)의 $\rho(g)^{|G|} = i_V$로도 볼 수 있습니다. $\rho([1])^2 = 4\,i_V \ne i_V$입니다. 표현이 되려면 $\rho([1])$을 $\pm i_V$처럼 제곱이 $i_V$인 사상으로 골라야 합니다.
:::

## 확인 질문

:::check[$(V, \rho)$가 $G$의 표현이고 $g, h \in G$에서 $\rho(g) = \rho(h)$이면 $g = h$인가?]
아닙니다. $V = \{0_V\}$이면 (5)에 의해 모든 원소가 $i_V$로 가므로, $G$에 서로 다른 두 원소가 있으면 $\rho(g) = \rho(h)$인데 $g \ne h$입니다. 준동형 $\rho$는 단사일 필요가 없고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에 의해 $\rho(g) = \rho(h)$인 것은 정확히 $g^{-1}h$가 $\rho$의 핵에 속할 때입니다.
:::

:::check[$1$차원 표현 $(V, \rho)$의 $\rho$가 단사이면 $G$는 아벨군인가?]
그렇습니다. (3)에 의해 $g$를 $[\rho(g)]_{\mathcal{B}}$로 보내는 함수 $G \to GL_1(\mathbb{C})$는 준동형이고, $\rho$가 단사이며 $[\,\cdot\,]_{\mathcal{B}}$가 동형사상이므로 이 함수도 단사입니다. $1 \times 1$ 행렬의 곱은 성분의 곱이므로 $GL_1(\mathbb{C})$는 아벨군입니다. [[group-isomorphism|군의 동형]]의 (4)와 (3)의 (i)에 의해 $G$는 이 함수의 상과 동형이고, 상은 준동형의 핵과 상의 (4)에 의해 아벨군 $GL_1(\mathbb{C})$의 [[subgroup|부분군]]이라 부분군의 (7)에 의해 아벨군이므로 $G$도 아벨군입니다. 예를 들어 아벨군이 아닌 $S_3$의 $1$차원 표현은 단사가 아닙니다.
:::
