---
title: 순열 표현과 정칙 표현
title_en: Permutation Representations and the Regular Representation
aliases: [순열 표현, 정칙 표현, 치환 표현, 작용이 정하는 표현, permutation representation, regular representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 가 유한집합 X 에 작용하면 함수 공간 ℂ^X 위에 e_x 를 e_(g·x) 로 보내는 표현, 곧 순열 표현이 생긴다. 그 차원은 |X| 이고 g 의 대각합은 g 의 고정점의 개수이며, 작용이 모든 점을 고정하는 원소가 e 뿐일 때만 단사이다. 왼쪽 곱 작용의 순열 표현이 정칙 표현이고, 대칭군 S_n 의 ℂⁿ 위의 순열 표현은 표준기저를 자리바꿈한다.
requires: [set, function, injective-surjective-bijective, finite-set, group, group-basic-properties, power-in-a-group, group-homomorphism, homomorphism-kernel-and-image, symmetric-group, group-action, group-action-examples, stabilizer-and-fixed-points, cayley-theorem, vector-space-over-a-field, basis-over-a-field, matrix-in-bases-over-a-field, function-space-on-a-finite-set, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group, general-linear-group-of-a-vector-space, representation-of-a-group, representation-examples]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.8, 2.9, 2.10 (p.12–13), Exercise 2.20 (p.14)"
    checked: original
    note: "출처 Example 2.9(p.12)는 군 G 가 유한집합 X 에 작용할 때 k[X] = {f : X → k} 와 기저 e_x 를 두고 (ρ(g)(f))(x) = f(g⁻¹x) 로 표현을 정의하며, G = S_n, X = {1, …, n} 이면 Example 2.8 을 얻는다고 쓴다. Example 2.8(p.12)은 kⁿ 의 표준기저 위에서 ρ(σ)(e_i) = e_{σ(i)} 로 S_n 의 Permutation Representation 을 정의한다. 이 항목의 정의와 (1), (6)이 그 내용이다. 예시 '$S_3$의 3차원 순열 표현의 행렬과 대각합' 은 Example 2.8 에서 n = 3 으로 둔 표현이다. 출처의 k[X] 를 이 사이트는 ℂ^X 로 쓰고, 출처가 'Clearly' 라고 넘기는 부분(k[X] 의 차원과 기저)과 준동형 조건은 이 사이트에서 '벡터공간의 일반선형군' 항목의 (7)의 L_σ 를 작용의 준동형 θ 와 합성해 증명한다. Example 2.10(p.12–13)은 L(g)(f)(h) = f(g⁻¹h) 를 left regular representation, R(g)(f)(h) = f(hg) 를 right regular representation 이라 하고, 둘이 단사임을 보이라고 하며, 둘이 G 의 왼쪽·오른쪽 곱 작용에서 얻어진다고 쓴다. (5)가 왼쪽의 것이고, 이 사이트는 그것을 정칙 표현이라 부른다. 오른쪽 정칙 표현은 싣지 않는다. Exercise 2.20(p.14)은 모든 유한군이 어떤 GL_m 안에 묻힌다는 것을 보이게 한다. (5)의 ρ_reg 가 단사라는 것과 '군의 표현' 항목의 (3)으로 그 한 가지 길이 나온다. (2)는 출처 Exercise 12.14(p.61)가 k[X] 위의 표현의 지표가 고정점의 개수임을 보이게 하는 것과 같은 내용이다. 이름에 대하여: '순열 표현' 의 '순열' 은 영어 permutation 이고, 군론 강의들이 S_X 의 원소를 부르는 '치환' 과 같은 대상을 가리킨다. 조합론과 그래프 이론 강의의 '순열의 수' P(n, k) 와 'k-순열'(단사인 길이 k 의 열)과 낱말이 같지만, 이 항목의 이름에서는 작용이 X 의 점을 옮기는 치환을 뜻한다. '정칙 표현' 은 케일리 정리 항목의 별명 '왼쪽 정칙 표현'(준동형 λ : G → S_G)과 다른 것이고, 둘은 (5)의 ρ_reg(g) = L_{λ(g)} 로 이어진다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 의 (ii) (p.33); 3.3절 Examples, 4 (p.36); 3.8절 Character tables, examples (p.42)"
    checked: original
    note: "출처 Theorem 3.1 의 (ii)(p.33)는 G 가 양쪽에서 왼쪽 곱으로 작용하는 군대수 k[G] 를 regular representation 이라 부른다. 이 사이트는 군대수를 두지 않으므로 (5)의 정칙 표현은 같은 공간을 함수 공간 ℂ^G 로 보고 정의한다. 출처 3.3절의 4(p.36)는 S₄ 의 표현을 4 점 위의 함수로 다룬다. 3.8절(p.42)은 A₅ 가 {1, 2, 3, 4, 5} 위의 함수 공간에 치환으로 작용하는 5차원 표현의 지표가 g 에서 g 가 고정하는 원소의 개수라고 쓴다. (2)가 그 사실의 일반형이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $X$는 [[finite-set|유한집합]]이고 $G$가 $X$에 [[group-action|작용]]한다. 작용의 값 $g \cdot x$와 작용이 정하는 준동형 $\theta : G \to S_X$는 그 항목의 것이다. $\mathbb{C}^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 치환 $\sigma \in S_X$가 정하는 선형사상 $L_\sigma : \mathbb{C}^X \to \mathbb{C}^X$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 자명한 표현과 영표현은 [[representation-examples|표현의 예]]와 군의 표현의 것이다. 고정점의 집합 $X^g$는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것이고, 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**순열 표현.** $g \in G$에 대하여 $\rho_X(g) = L_{\theta(g)}$로 정한다. 곧 $\rho_X(g)$는 모든 $x \in X$에서 $e_x$를 $e_{g \cdot x}$로 보내는 하나뿐인 선형사상 $\mathbb{C}^X \to \mathbb{C}^X$이다. 아래 (1)에 의해 표현인 $(\mathbb{C}^X, \rho_X)$를 이 작용의 **순열 표현**(permutation representation)이라 한다.

다음이 성립한다.

1. (표현) 모든 $g \in G$, $f \in \mathbb{C}^X$, $y \in X$에서 $(\rho_X(g)f)(y) = f(g^{-1} \cdot y)$이고, $\rho_X(g)f = \sum_{x \in X} f(x)\,e_{g \cdot x}$이다. $\rho_X : G \to GL(\mathbb{C}^X)$는 군 준동형이고, 따라서 $(\mathbb{C}^X, \rho_X)$는 차원이 $|X|$인 $G$의 표현이다. $X = \emptyset$이면 이것은 영표현이고, 작용이 [[group-action-examples|군의 작용의 예]]의 (1)의 자명한 작용이면 $\mathbb{C}^X$ 위의 자명한 표현이다.
2. (대각합) 모든 $g \in G$에서 $\operatorname{tr} \rho_X(g) = |X^g| \cdot 1$이다. 곧 $\rho_X(g)$의 대각합은 이 작용에서 $g$의 고정점의 개수를 $\mathbb{C}$의 원소로 본 것이다.
3. (행렬) $n = |X| \ge 1$이고 $h : \{1, \dots, n\} \to X$가 전단사이며 $\mathcal{B}$가 기저 $e_{h(1)}, \dots, e_{h(n)}$이면, $g \in G$에서 행렬 $[\rho_X(g)]_{\mathcal{B}}$의 $(j, k)$ 성분은 $h(j) = g \cdot h(k)$이면 $1$이고 아니면 $0$이다. 따라서 각 열에는 $1$인 성분이 정확히 하나 있고 나머지 성분은 $0$이다.
4. (단사) $\rho_X$의 핵은 작용의 모든 점을 고정하는 원소 전체 $K = \{g \in G : \text{모든 } x \in X \text{에서 } g \cdot x = x\}$([[group-action|군의 작용]]의 (6))이다. 따라서 $\rho_X$가 단사인 것은 정확히 $K = \{e\}$일 때이다.
5. (정칙 표현) $G$의 집합 $G$ 위의 왼쪽 곱 작용(군의 작용의 예의 (3))의 순열 표현을 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$로 쓰고 $G$의 **정칙 표현**(regular representation)이라 한다. 곧 모든 $g, x \in G$에서 $\rho_{\mathrm{reg}}(g)e_x = e_{gx}$이고, 모든 $f \in \mathbb{C}^G$와 $y \in G$에서 $(\rho_{\mathrm{reg}}(g)f)(y) = f(g^{-1}y)$이다.
   - (i) 정칙 표현의 차원은 $|G|$이고, $\rho_{\mathrm{reg}}$는 단사이다.
   - (ii) $\operatorname{tr} \rho_{\mathrm{reg}}(e) = |G| \cdot 1$이고, $g \ne e$이면 $\operatorname{tr} \rho_{\mathrm{reg}}(g) = 0$이다.
   - (iii) [[cayley-theorem|케일리 정리]]의 (1)의 준동형 $\lambda : G \to S_G$에 대하여 모든 $g$에서 $\rho_{\mathrm{reg}}(g) = L_{\lambda(g)}$이다.
6. (대칭군의 순열 표현) $G$가 $S_X$의 부분군이고 군의 작용의 예의 (2)의 작용 $\sigma \cdot x = \sigma(x)$로 $X$에 작용하면 모든 $\sigma \in G$에서 $\rho_X(\sigma) = L_\sigma$이다. 특히 $n$이 자연수이고 $X = \{1, \dots, n\}$, $G = S_n$이면 $\mathbb{C}^X = \mathbb{C}^n$이고, 표준기저 $e_1, \dots, e_n$에 대하여 $\rho_X(\sigma)e_k = e_{\sigma(k)}$이며, 행렬 $[\rho_X(\sigma)]$의 $(j, k)$ 성분은 $j = \sigma(k)$이면 $1$이고 아니면 $0$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, let $X$ be a finite set, and suppose $G$ acts on $X$. The values $g \cdot x$ of the action and the homomorphism $\theta : G \to S_X$ determined by the action are those of the entry on group actions. $\mathbb{C}^X$ and the point functions $e_x$ are those of the entry on function spaces on a finite set with $F = \mathbb{C}$, and the linear map $L_\sigma : \mathbb{C}^X \to \mathbb{C}^X$ determined by a permutation $\sigma \in S_X$ is that of (7) of the entry on the general linear group of a vector space. Representations are those of the entry on representations of a group, and trivial and zero representations are those of the entries on examples of representations and on representations. The set $X^g$ of fixed points is that of the entry on stabilizers and fixed points, and the trace $\operatorname{tr}$ is that of the entry on the trace of a linear map over a field.

**Permutation representations.** For $g \in G$ define $\rho_X(g) = L_{\theta(g)}$; that is, $\rho_X(g)$ is the unique linear map $\mathbb{C}^X \to \mathbb{C}^X$ sending $e_x$ to $e_{g \cdot x}$ for all $x \in X$. The pair $(\mathbb{C}^X, \rho_X)$, a representation by (1) below, is called the **permutation representation** of this action.

The following hold.

1. (A representation) For all $g \in G$, $f \in \mathbb{C}^X$ and $y \in X$, $(\rho_X(g)f)(y) = f(g^{-1} \cdot y)$, and $\rho_X(g)f = \sum_{x \in X} f(x)\,e_{g \cdot x}$. The map $\rho_X : G \to GL(\mathbb{C}^X)$ is a group homomorphism, so $(\mathbb{C}^X, \rho_X)$ is a representation of $G$ of dimension $|X|$. If $X = \emptyset$ it is the zero representation, and if the action is the trivial action of (1) of the entry on examples of group actions, it is the trivial representation on $\mathbb{C}^X$.
2. (Trace) For all $g \in G$, $\operatorname{tr} \rho_X(g) = |X^g| \cdot 1$; that is, the trace of $\rho_X(g)$ is the number of fixed points of $g$ for this action, viewed as an element of $\mathbb{C}$.
3. (Matrices) If $n = |X| \ge 1$, $h : \{1, \dots, n\} \to X$ is a bijection and $\mathcal{B}$ is the basis $e_{h(1)}, \dots, e_{h(n)}$, then for $g \in G$ the $(j, k)$ entry of the matrix $[\rho_X(g)]_{\mathcal{B}}$ is $1$ if $h(j) = g \cdot h(k)$ and $0$ otherwise. Hence each column has exactly one entry equal to $1$ and all other entries $0$.
4. (Injectivity) The kernel of $\rho_X$ is the set $K = \{g \in G : g \cdot x = x \text{ for all } x \in X\}$ of elements fixing every point of the action. Hence $\rho_X$ is injective exactly when $K = \{e\}$.
5. (The regular representation) The permutation representation of the left multiplication action of $G$ on the set $G$ is written $(\mathbb{C}^G, \rho_{\mathrm{reg}})$ and called the **regular representation** of $G$. That is, $\rho_{\mathrm{reg}}(g)e_x = e_{gx}$ for all $g, x \in G$, and $(\rho_{\mathrm{reg}}(g)f)(y) = f(g^{-1}y)$ for all $f \in \mathbb{C}^G$ and $y \in G$.
   - (i) The regular representation has dimension $|G|$, and $\rho_{\mathrm{reg}}$ is injective.
   - (ii) $\operatorname{tr} \rho_{\mathrm{reg}}(e) = |G| \cdot 1$, and $\operatorname{tr} \rho_{\mathrm{reg}}(g) = 0$ if $g \ne e$.
   - (iii) For the homomorphism $\lambda : G \to S_G$ of (1) of the entry on Cayley's theorem, $\rho_{\mathrm{reg}}(g) = L_{\lambda(g)}$ for all $g$.
6. (Permutation representations of symmetric groups) If $G$ is a subgroup of $S_X$ acting on $X$ by $\sigma \cdot x = \sigma(x)$ as in (2) of the entry on examples of group actions, then $\rho_X(\sigma) = L_\sigma$ for all $\sigma \in G$. In particular, if $n$ is a natural number, $X = \{1, \dots, n\}$ and $G = S_n$, then $\mathbb{C}^X = \mathbb{C}^n$, $\rho_X(\sigma)e_k = e_{\sigma(k)}$ for the standard basis $e_1, \dots, e_n$, and the $(j, k)$ entry of the matrix $[\rho_X(\sigma)]$ is $1$ if $j = \sigma(k)$ and $0$ otherwise.
:::

## 직관

군이 유한집합의 점들을 옮기면, 점마다 하나씩 좌표축을 세운 공간 $\mathbb{C}^X$에서는 좌표축들이 같은 방식으로 자리를 바꿉니다. 점 $x$의 축 $e_x$가 점 $g \cdot x$의 축 $e_{g \cdot x}$로 가는 것입니다. 이렇게 작용을 그대로 선형사상으로 옮긴 것이 순열 표현입니다.

비유하자면 의자 $|X|$개에 사람이 한 명씩 앉아 있고, 군의 원소는 "누가 어느 의자로 옮기는지"의 규칙입니다. 함수 $f$는 의자마다 적힌 숫자이고, $\rho_X(g)f$는 사람들이 옮긴 뒤 의자 $y$에 적힌 숫자입니다. 의자 $y$에 새로 온 사람은 원래 $g^{-1} \cdot y$에 있던 사람이므로 값은 $f(g^{-1} \cdot y)$입니다. 비유가 맞아떨어지는 곳이 이 $g^{-1}$이고, 이것이 있어야 곱의 순서가 맞습니다(아래 반례).

행렬로 쓰면 각 열에 $1$이 하나씩만 있는 행렬이 나오고, 대각성분의 $1$은 제자리에 남는 점에 해당합니다. 그래서 대각합은 고정점의 개수입니다. 군이 자기 자신에 왼쪽 곱으로 작용할 때의 순열 표현이 정칙 표현이고, $e$가 아닌 원소는 어떤 점도 고정하지 않으므로 그 대각합은 $0$입니다.

## 성질의 증명

:::proof
**1의 증명.** [[group-action|군의 작용]]의 (2)에 의해 $\theta : G \to S_X$는 준동형이고, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 (ii)에 의해 $\sigma \in S_X$를 $L_\sigma \in GL(\mathbb{C}^X)$로 보내는 함수도 준동형이다. $\rho_X$는 이 둘의 합성이므로 [[group-homomorphism|군 준동형]]의 (4)에 의해 준동형이다. 일반선형군의 (7)의 (i)에 의해 $L_{\theta(g)}e_x = e_{\theta(g)(x)} = e_{g \cdot x}$이고, $(L_{\theta(g)}f)(y) = f(\theta(g)^{-1}(y))$이다. 군의 작용의 (2)에 의해 $\theta(g)^{-1} = \theta(g^{-1})$이므로 이 값은 $f(g^{-1} \cdot y)$이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)에 의해 $e_x$를 $e_{g \cdot x}$로 보내는 선형사상은 하나뿐이고 $f$에서의 값이 $\sum_{x \in X} f(x)\,e_{g \cdot x}$이다. 그 (4)에 의해 $\mathbb{C}^X$는 유한차원이고 차원이 $|X|$이다. $X = \emptyset$이면 그 (4)에 의해 $\mathbb{C}^X$의 차원은 $0$이므로 [[representation-of-a-group|군의 표현]]의 (5)에 의해 영표현이다. 작용이 자명하면 [[group-action-examples|군의 작용의 예]]의 (1)에 의해 $\theta(g) = i_X$이고, 일반선형군의 (7)의 (ii)에 의해 $\rho_X(g) = L_{i_X} = i_{\mathbb{C}^X}$이다.

**2의 증명.** 일반선형군의 (7)의 (iii)에 의해 $\operatorname{tr} L_{\theta(g)} = |\{x \in X : \theta(g)(x) = x\}| \cdot 1$이다. $\theta(g)(x) = g \cdot x$이므로 이 집합은 [[stabilizer-and-fixed-points|안정자와 고정점]]의 정의의 $X^g$이다.

**3의 증명.** [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $[\rho_X(g)]_{\mathcal{B}}$의 $k$번째 열은 $\rho_X(g)e_{h(k)} = e_{g \cdot h(k)}$의 $\mathcal{B}$에 관한 좌표벡터이고, 유한집합 위의 함수 공간의 (4)에 의해 그 $j$번째 성분은 $e_{g \cdot h(k)}(h(j))$이다. 이 값은 $h(j) = g \cdot h(k)$이면 $1$이고 아니면 $0$이다. $h$는 전단사이므로 $h(j) = g \cdot h(k)$인 $j$는 정확히 하나 있다.

**4의 증명.** $a, b \in X$이고 $a \ne b$이면 $e_a(a) = 1 \ne 0 = e_b(a)$이므로 $e_a \ne e_b$이다. 그래서 $\rho_X(g)e_x = e_x$인 것은 정확히 $g \cdot x = x$일 때이다. $g \in K$이면 모든 $x$에서 $\rho_X(g)e_x = e_x = i_{\mathbb{C}^X}e_x$이므로 유한집합 위의 함수 공간의 (6)의 마지막 문장에 의해 $\rho_X(g) = i_{\mathbb{C}^X}$이다. 거꾸로 $\rho_X(g) = i_{\mathbb{C}^X}$이면 모든 $x$에서 $\rho_X(g)e_x = e_x$이므로 $g \in K$이다. 일반선형군의 (1)에 의해 $GL(\mathbb{C}^X)$의 항등원은 $i_{\mathbb{C}^X}$이므로 $\rho_X$의 핵은 $K$이고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\rho_X$가 단사인 것은 정확히 $K = \{e\}$일 때이다.

**5의 증명.** 군의 작용의 예의 (3)에 의해 왼쪽 곱 작용의 값은 $g \cdot x = gx$이고, $\theta$는 [[cayley-theorem|케일리 정리]]의 (1)의 $\lambda$와 같은 함수이다. 그래서 (1)에 의해 $\rho_{\mathrm{reg}}(g)e_x = e_{gx}$, $(\rho_{\mathrm{reg}}(g)f)(y) = f(g^{-1}y)$이고, 정의에 의해 $\rho_{\mathrm{reg}}(g) = L_{\theta(g)} = L_{\lambda(g)}$이므로 (iii)이 나온다. (i) 차원은 (1)에 의해 $|G|$이다. $g \in G$가 모든 $x \in G$에서 $gx = x$이면 $x = e$로 두어 $g = ge = e$이므로 (4)의 $K$는 $\{e\}$이고, (4)에 의해 $\rho_{\mathrm{reg}}$는 단사이다. (ii) [[group-basic-properties|군의 기본 성질]]의 (7)(오른쪽 소거)에 의해 $gx = x$, 곧 $gx = ex$인 것은 정확히 $g = e$일 때이다. 그래서 왼쪽 곱 작용에서 $e$의 고정점 전체는 $G$이고, $g \ne e$이면 $g$의 고정점은 없다. (2)에 의해 $\operatorname{tr} \rho_{\mathrm{reg}}(e) = |G| \cdot 1$이고, $g \ne e$이면 [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $\operatorname{tr} \rho_{\mathrm{reg}}(g) = 0 \cdot 1 = 0$이다.

**6의 증명.** 군의 작용의 예의 (2)에 의해 이 작용에서 $\theta(\sigma) = \sigma$이므로 $\rho_X(\sigma) = L_\sigma$이다. 유한집합 위의 함수 공간의 (5)에 의해 $X = \{1, \dots, n\}$이면 $\mathbb{C}^X$는 $\mathbb{C}^n$이고 $e_k$는 표준기저의 $e_k$이다. (1)에 의해 $\rho_X(\sigma)e_k = e_{\sigma \cdot k} = e_{\sigma(k)}$이다. 일반선형군의 (3)에 의해 표준기저에 관한 행렬은 $[\,\cdot\,]$이므로, (3)에서 $h$를 항등함수로 두면 $(j, k)$ 성분은 $j = \sigma(k)$이면 $1$이고 아니면 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$S_3$의 3차원 순열 표현의 행렬과 대각합]
$X = \{1, 2, 3\}$ 위의 $S_3$의 순열 표현에서 $\sigma = (1\ 2\ 3)$은 $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$이므로 (6)에 의해
$$
[\rho_X(\sigma)] = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
입니다. 첫째 열은 $e_{\sigma(1)} = e_2$입니다. 대각성분이 모두 $0$이므로 대각합은 $0$이고, $\sigma$의 고정점도 없습니다. 호환 $\tau = (1\ 2)$의 행렬은 첫째와 둘째 열을 바꾼 단위행렬이라 대각합이 $1$이고, $\tau$의 고정점은 $3$ 하나입니다. 둘 다 (2)와 맞습니다.
:::

:::example[두 원소의 군의 정칙 표현]
$G = \mathbb{Z}_2 = \{[0], [1]\}$에서 정칙 표현은 $\mathbb{C}^G$ 위에서 $\rho_{\mathrm{reg}}([1])e_{[0]} = e_{[1]}$, $\rho_{\mathrm{reg}}([1])e_{[1]} = e_{[0]}$입니다. 기저 $e_{[0]}, e_{[1]}$에 관한 행렬은 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고, 대각합은 $0$입니다. $\rho_{\mathrm{reg}}([0])$은 항등사상이고 대각합은 $2 = |G|$입니다. (5)의 (ii)와 맞습니다.
:::

:::counterexample[$g^{-1}$ 없이 정하면 곱의 순서가 뒤집힌다]
$f \in \mathbb{C}^X$에서의 값이 $f \circ \theta(g)$인 사상 $M_g$로 정해 보면, $M_g e_x = e_{g^{-1} \cdot x}$가 되어 $M_{gh} = M_h \circ M_g$가 됩니다. $S_3$에서 $g = (1\ 2)$, $h = (2\ 3)$으로 계산하면 $gh = (1\ 2\ 3)$이고
$$
\begin{aligned}
M_{gh}e_1 &= e_{(gh)^{-1}(1)} = e_3, \\
(M_g \circ M_h)e_1 &= M_g e_{h^{-1}(1)} \\
&= M_g e_1 = e_2
\end{aligned}
$$
입니다. 따라서 $M_{gh} \ne M_g \circ M_h$이고, $g$에서의 값이 $M_g$인 함수는 준동형이 아닙니다. 정의의 $f(g^{-1} \cdot y)$의 $g^{-1}$은 이 순서를 바로잡습니다.
:::

## 확인 질문

:::check[$S_3$의 $\mathbb{C}^3$ 위의 순열 표현에서 $\operatorname{tr} \rho_X(\sigma)$는 어떤 값들을 가지는가?]
(2)에 의해 대각합은 고정점의 개수입니다. 항등치환은 고정점이 $3$개, 호환 세 개는 각각 $1$개, 길이 $3$인 순환치환 두 개는 $0$개이므로 값은 $3$, $1$, $0$입니다.
:::

:::check[$G$가 원소가 하나인 집합 $X = \{x\}$에 작용하면 순열 표현은 무엇인가?]
$S_X = \{i_X\}$이므로 모든 $g$에서 $g \cdot x = x$이고, 작용은 자명한 작용입니다. (1)에 의해 순열 표현은 $1$차원 공간 $\mathbb{C}^X$ 위의 자명한 표현입니다. $G$에 원소가 둘 이상이면 (4)의 $K$가 $G$ 전체이므로 $\rho_X$는 단사가 아닙니다.
:::
