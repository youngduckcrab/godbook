---
title: 근계
title_en: Root System
aliases: [추상 근계, 축소 근계, 쌍대근, 쌍대 근계, 근계의 동형, 근계의 계수, 근이 정하는 반사, root system, abstract root system, reduced root system, coroot, dual root system, isomorphism of root systems, rank of a root system]
kind: definition
field: lie-groups
msc: ["17B22", "20F55"]
level: undergrad
summary: "근계는 유한차원 실내적공간을 생성하는 영이 아닌 벡터의 유한집합으로서, 원소가 정하는 반사마다 자기 자신으로 옮겨지고, 반사에서 빼는 배수가 언제나 정수이며, 한 직선 위의 원소가 부호만 다른 둘뿐인 것이다. 내적의 크기를 바꾸어도 근계는 그대로이고, 부분 근계와 직교하는 합집합과 쌍대 근계를 만들 수 있다."
requires: [inner-product-space, standard-inner-product, orthogonal-vectors, orthogonal-complement, orthogonal-map, subspace, subspace-intersection-and-sum, linear-combination-and-span, spanning-list-contains-basis, basis, dimension, linear-map, isomorphism, finite-set, image-of-finite-set, injective-surjective-bijective]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21.1절 Abstract root systems, Definition 21.1 p.104–105, 그 뒤의 문단과 Definition 21.2, Example 21.4, Definition 21.5 와 그 뒤의 문장 p.105; 21.3절 Root systems of rank 2, Theorem 21.9 뒤의 문단 p.106; 21.5절 Dual root system p.109; 23.1절 Cartan matrices and Dynkin diagrams, Definition 23.1 앞의 문단 p.114"
    checked: original
    note: "Definition 21.1 의 (R1)–(R3)은 이 항목의 조건 (i), (iv), (iii)에 해당한다. 조건 (ii)를 만족하는 것은 Definition 21.2 에서 reduced 라고 따로 부른다. 이 항목은 (ii)를 정의에 넣었으므로 여기의 근계는 출처의 reduced root system 이다. 출처의 n_{αβ} 는 2(α,β)/(α,α) 이고 이 항목의 n(β,α)와 같다. 첨자의 순서가 반대이다. 출처는 coroot 를 쌍대공간의 원소로 두고, 이 항목은 내적으로 E 의 원소로 둔다. Definition 21.5 의 동형은 (4)의 (ii)와 같다. 부분공간과 만나는 집합이 근계라는 것, 쌍대 근계, 직교하는 두 근계의 합집합은 증명 없이 적혀 있다. 예 '정육각형 모양의 근계' 는 Example 21.4 의 1 에서 n = 3 인 경우이고, 반례 '한 직선 위에 근이 넷인 집합' 은 Example 21.4 의 2 와 같은 집합이다. 예 '정사각형의 꼭짓점과 변의 중점' 은 21.3절이 B_2 를 정사각형의 꼭짓점과 변의 중점으로 적은 것과 같은 대상이고, 그 쌍대는 21.5절의 B_n 과 C_n 의 쌍대에서 n = 2 인 경우이다. 동형사상이 내적을 보존할 필요가 없다는 것은 Definition 21.5 뒤의 문장에 있으며, 예 '길이의 비를 바꾸는 동형사상' 은 그것과 이어진다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, 첫 문단 p.2"
    checked: original
    note: "유리수 위의 벡터공간과 양의 정부호인 대칭 쌍선형형식에서 같은 조건으로 정의한다. 한 직선 위의 근이 부호만 다른 둘뿐이라는 조건은 두 근이 서로 부호만 다르지 않으면 일차독립이라는 꼴로 적었다. e 의 쌍대를 2e/(e,e) 로 두는 것이 이 항목의 쌍대근과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
내적과 내적공간은 [[inner-product-space|내적과 내적공간]], $x \perp y$는 [[orthogonal-vectors|직교하는 벡터]], 직교사상은 [[orthogonal-map|직교사상]]의 것이다. 유한차원과 $\dim$은 [[dimension|차원]], 동형사상은 [[isomorphism|벡터공간의 동형사상]]의 것이다. 이 항목에서 $E$, $E'$은 [[dimension|유한차원]] 실내적공간이다. $X$가 $E$의 [[finite-set|유한]] 부분집합이면, $X$의 원소를 늘어놓은 열이 [[linear-combination-and-span|생성하는 부분공간]]은 $X$를 포함하는 가장 작은 [[subspace|부분공간]]이므로 늘어놓는 방법에 따라 달라지지 않는다. 이것을 $\operatorname{span} X$로 쓴다. $\operatorname{span} \emptyset = \{0_E\}$이다. 실수 $c$와 $X \subseteq E$에 대하여 $cX = \{cx : x \in X\}$이고 $-X = (-1)X$, $\mathbb{R}x = \{cx : c \in \mathbb{R}\}$이다.

**반사.** $\alpha \in E$이고 $\alpha \ne 0_E$라 하자. $v \in E$에 대하여
$$
\begin{aligned}
n(v, \alpha) &= \frac{2\langle v, \alpha \rangle}{\langle \alpha, \alpha \rangle}, \\
s_\alpha(v) &= v - n(v, \alpha)\,\alpha
\end{aligned}
$$
로 정한다. $\alpha \ne 0_E$이므로 분모는 양수이다. 함수 $s_\alpha : E \to E$를 $\alpha$가 정하는 **반사**(reflection)라 한다. $n(v, \alpha)$는 첫째 자리 $v$에 대해서만 선형이고, $n(\alpha, \alpha) = 2$이다.

**근계.** $E$의 부분집합 $\Phi$가 $E$ 안의 **근계**(root system)인 것은 정확히 다음 네 조건이 모두 성립할 때이다.

- (i) $\Phi$는 유한집합이고 $0_E \notin \Phi$이며 $\operatorname{span} \Phi = E$이다.
- (ii) $\alpha \in \Phi$이고 $c$가 실수이며 $c\alpha \in \Phi$이면 $c = 1$이거나 $c = -1$이다.
- (iii) 모든 $\alpha, \beta \in \Phi$에서 $s_\alpha(\beta) \in \Phi$이다.
- (iv) 모든 $\alpha, \beta \in \Phi$에서 $n(\beta, \alpha)$는 정수이다.

$\Phi$의 원소를 **근**(root)이라 하고, $\dim E$를 $\Phi$의 **계수**(rank)라 한다. 다항식의 근과는 다른 말이다.

다음이 성립한다. 아래에서 $\Phi$는 $E$ 안의 근계이다.

1. (반사의 성질) $\alpha \in E$, $\alpha \ne 0_E$라 하자.
   - (i) $s_\alpha$는 [[linear-map|선형사상]]이고 직교사상이며, $s_\alpha(\alpha) = -\alpha$이고 $s_\alpha \circ s_\alpha = i_E$이다.
   - (ii) $v \in E$에 대하여 $s_\alpha(v) = v$인 것은 정확히 $v \perp \alpha$일 때이고, $s_\alpha(v) = -v$인 것은 정확히 $v \in \mathbb{R}\alpha$일 때이다.
   - (iii) 실수 $c \ne 0$에 대하여 $n(v, c\alpha) = c^{-1} n(v, \alpha)$이고 $s_{c\alpha} = s_\alpha$이다.
   - (iv) $T : E \to E'$이 선형사상이고 직교사상이면, 모든 $v \in E$에서 $n(Tv, T\alpha) = n(v, \alpha)$이고 $T(s_\alpha(v)) = s_{T\alpha}(Tv)$이다.
2. (첫 성질) $\alpha \in \Phi$이면 $-\alpha \in \Phi$이고 $\mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이며 $s_\alpha(\Phi) = \Phi$이다. $\Phi$의 원소로 이루어진 $E$의 [[basis|기저]]가 있다. 모든 $\alpha \in \Phi$와 직교하는 $v \in E$는 $0_E$뿐이다. 거꾸로 $E$의 유한 부분집합 $X$의 모든 원소와 직교하는 $v \in E$가 $0_E$뿐이면 $\operatorname{span} X = E$이다.
3. (계수가 작을 때) $\Phi = \emptyset$인 것은 정확히 $E = \{0_E\}$일 때이다. $E = \{0_E\}$이면 $\emptyset$은 $E$ 안의 근계이고, 계수는 $0$이다. $\dim E = 1$이면 $E$ 안의 근계는 정확히 $\alpha \in E$, $\alpha \ne 0_E$에 대한 집합 $\{\alpha, -\alpha\}$이다.
4. (내적의 크기와 동형)
   - (i) $c > 0$이 실수이면, $(x, y)$에서의 값이 $c\langle x, y \rangle$인 함수도 $E$ 위의 내적이다. 이 내적으로 바꾸어도 $n(v, \alpha)$, $s_\alpha$, 직교하는지 여부는 그대로이고, $\Phi$는 여전히 $E$ 안의 근계이다.
   - (ii) $\Phi'$이 $E'$ 안의 근계라 하자. 벡터공간의 동형사상 $\varphi : E \to E'$이 $\Phi$에서 $\Phi'$으로의 **동형사상**(isomorphism of root systems)인 것은 정확히 $\varphi(\Phi) = \Phi'$이고 모든 $\alpha, \beta \in \Phi$에서 $n(\varphi(\beta), \varphi(\alpha)) = n(\beta, \alpha)$일 때이다. $\varphi$가 내적을 보존할 것은 요구하지 않는다. 이런 $\varphi$가 있으면 $\Phi$와 $\Phi'$은 **동형**이라 한다.
   - (iii) $\varphi$가 $\Phi$에서 $\Phi'$으로의 동형사상이면, 모든 $\alpha \in \Phi$와 $v \in E$에서 $n(\varphi(v), \varphi(\alpha)) = n(v, \alpha)$이고 $\varphi \circ s_\alpha = s_{\varphi(\alpha)} \circ \varphi$이다.
   - (iv) 항등사상은 $\Phi$에서 $\Phi$로의 동형사상이고, 근계의 동형사상의 역함수와 합성은 근계의 동형사상이다.
   - (v) $T : E \to E'$이 직교사상이고 벡터공간의 동형사상이면 $T(\Phi)$는 $E'$ 안의 근계이고 $T$는 $\Phi$에서 $T(\Phi)$로의 동형사상이다. 실수 $c \ne 0$에 대하여 $c\Phi$는 $E$ 안의 근계이고, $v$를 $cv$로 보내는 사상은 $\Phi$에서 $c\Phi$로의 동형사상이다.
5. (부분 근계) $\Psi \subseteq \Phi$이고 모든 $\alpha, \beta \in \Psi$에서 $s_\alpha(\beta) \in \Psi$이면, $\Psi$는 ($E$의 내적을 제한한 내적으로) 내적공간 $\operatorname{span} \Psi$ 안의 근계이다. 특히 $D$가 $E$의 부분공간이면 $\Phi \cap D$는 $\operatorname{span}(\Phi \cap D)$ 안의 근계이다.
6. (직교하는 합집합)
   - (i) $E_1$, $E_2$가 $E$의 부분공간이고 $E = E_1 + E_2$이며 모든 $x \in E_1$, $y \in E_2$에서 $x \perp y$라 하자. $\Phi_1$이 $E_1$ 안의 근계이고 $\Phi_2$가 $E_2$ 안의 근계이면, $\Phi_1 \cap \Phi_2 = \emptyset$이고 $\Phi_1 \cup \Phi_2$는 $E$ 안의 근계이다.
   - (ii) $\Phi = \Phi_1 \cup \Phi_2$이고 모든 $\alpha \in \Phi_1$, $\beta \in \Phi_2$에서 $\alpha \perp \beta$라 하자. $E_j = \operatorname{span} \Phi_j$로 두면, $E_1$, $E_2$는 (i)의 조건을 만족하고, $j = 1, 2$에서 $\Phi_j = \Phi \cap E_j$이며 $\Phi_j$는 $E_j$ 안의 근계이다.
7. (쌍대 근계) $\alpha \in \Phi$에 대하여 $\alpha^\vee = \dfrac{2}{\langle \alpha, \alpha \rangle}\,\alpha$를 $\alpha$의 **쌍대근**(coroot)이라 하고, $\Phi^\vee = \{\alpha^\vee : \alpha \in \Phi\}$로 둔다.
   - (i) 모든 $v \in E$에서 $n(v, \alpha) = \langle v, \alpha^\vee \rangle$이고, $s_{\alpha^\vee} = s_\alpha$이다.
   - (ii) $\Phi^\vee$는 $E$ 안의 근계이고, $(\alpha^\vee)^\vee = \alpha$이다. 따라서 $(\Phi^\vee)^\vee = \Phi$이고, $\alpha$를 $\alpha^\vee$로 보내는 함수 $\Phi \to \Phi^\vee$는 [[injective-surjective-bijective|전단사]]이다. $\Phi^\vee$를 $\Phi$의 **쌍대 근계**(dual root system)라 한다.
   - (iii) 모든 $\alpha, \beta \in \Phi$에서 $s_\alpha(\beta^\vee) = (s_\alpha(\beta))^\vee$이고 $n(\beta^\vee, \alpha^\vee) = n(\alpha, \beta)$이다.
:::

:::english
Let $E$, $E'$ be finite-dimensional real inner product spaces. For $\alpha \in E$, $\alpha \ne 0$, and $v \in E$ put $n(v,\alpha) = 2\langle v,\alpha\rangle/\langle\alpha,\alpha\rangle$ and $s_\alpha(v) = v - n(v,\alpha)\alpha$; the map $s_\alpha$ is the **reflection** defined by $\alpha$. For a finite set $X \subseteq E$, $\operatorname{span} X$ is the smallest subspace containing $X$.

A subset $\Phi \subseteq E$ is a **root system** in $E$ if (i) $\Phi$ is finite, $0 \notin \Phi$ and $\operatorname{span}\Phi = E$; (ii) $\alpha, c\alpha \in \Phi$ implies $c = \pm 1$; (iii) $s_\alpha(\beta) \in \Phi$ for all $\alpha,\beta \in \Phi$; (iv) $n(\beta,\alpha) \in \mathbb{Z}$ for all $\alpha,\beta\in\Phi$. Elements of $\Phi$ are called **roots**, and $\dim E$ is the **rank**.

1. (Reflections) Let $\alpha \ne 0$. (i) $s_\alpha$ is linear and orthogonal, $s_\alpha(\alpha) = -\alpha$ and $s_\alpha^2 = i_E$. (ii) $s_\alpha(v) = v$ iff $v \perp \alpha$, and $s_\alpha(v) = -v$ iff $v \in \mathbb{R}\alpha$. (iii) For $c \neq 0$, $n(v,c\alpha) = c^{-1}n(v,\alpha)$ and $s_{c\alpha} = s_\alpha$. (iv) If $T : E \to E'$ is linear and orthogonal, then $n(Tv,T\alpha) = n(v,\alpha)$ and $T(s_\alpha(v)) = s_{T\alpha}(Tv)$.
2. (First properties) If $\alpha\in\Phi$ then $-\alpha\in\Phi$, $\mathbb{R}\alpha\cap\Phi = \{\alpha,-\alpha\}$ and $s_\alpha(\Phi) = \Phi$. Some basis of $E$ consists of roots. Only $0$ is orthogonal to every root. Conversely, if $X \subseteq E$ is finite and only $0$ is orthogonal to every element of $X$, then $\operatorname{span}X = E$.
3. (Small rank) $\Phi = \emptyset$ iff $E = \{0\}$, and $\emptyset$ is a root system in $\{0\}$, of rank $0$. If $\dim E = 1$, the root systems in $E$ are exactly the sets $\{\alpha,-\alpha\}$ with $\alpha \neq 0$.
4. (Scaling and isomorphism) (i) For $c > 0$, $c\langle\cdot,\cdot\rangle$ is again an inner product; replacing the inner product by it changes neither $n(v,\alpha)$, nor $s_\alpha$, nor orthogonality, and $\Phi$ is still a root system. (ii) An **isomorphism** from $\Phi$ to a root system $\Phi'$ in $E'$ is an isomorphism of vector spaces $\varphi : E\to E'$ with $\varphi(\Phi) = \Phi'$ and $n(\varphi(\beta),\varphi(\alpha)) = n(\beta,\alpha)$ for all $\alpha,\beta\in\Phi$; it is not required to preserve the inner product. (iii) Then $n(\varphi(v),\varphi(\alpha)) = n(v,\alpha)$ and $\varphi\circ s_\alpha = s_{\varphi(\alpha)}\circ\varphi$ for all $\alpha\in\Phi$, $v\in E$. (iv) Identities, inverses and composites of isomorphisms of root systems are isomorphisms. (v) If $T:E\to E'$ is orthogonal and bijective, $T(\Phi)$ is a root system and $T$ is an isomorphism from $\Phi$ to it. For $c\neq0$, $c\Phi$ is a root system and $v \to cv$ is an isomorphism from $\Phi$ to it.
5. (Subsystems) If $\Psi\subseteq\Phi$ and $s_\alpha(\beta)\in\Psi$ for all $\alpha,\beta\in\Psi$, then $\Psi$ is a root system in $\operatorname{span}\Psi$. In particular $\Phi\cap D$ is a root system in its span for every subspace $D$.
6. (Orthogonal unions) (i) If $E = E_1 + E_2$ with $E_1\perp E_2$ and $\Phi_j$ is a root system in $E_j$, then $\Phi_1\cap\Phi_2=\emptyset$ and $\Phi_1\cup\Phi_2$ is a root system in $E$. (ii) If $\Phi = \Phi_1\cup\Phi_2$ with $\alpha\perp\beta$ for all $\alpha\in\Phi_1$, $\beta\in\Phi_2$, then $E_j=\operatorname{span}\Phi_j$ satisfy the conditions of (i), $\Phi_j = \Phi\cap E_j$, and $\Phi_j$ is a root system in $E_j$.
7. (Dual) Put $\alpha^\vee = 2\alpha/\langle\alpha,\alpha\rangle$ (the **coroot**) and $\Phi^\vee = \{\alpha^\vee : \alpha\in\Phi\}$. (i) $n(v,\alpha) = \langle v,\alpha^\vee\rangle$ and $s_{\alpha^\vee} = s_\alpha$. (ii) $\Phi^\vee$ is a root system in $E$, the **dual root system**, $(\alpha^\vee)^\vee=\alpha$, $(\Phi^\vee)^\vee = \Phi$, and $\alpha \to \alpha^\vee$ is a bijection $\Phi\to\Phi^\vee$. (iii) $s_\alpha(\beta^\vee) = (s_\alpha(\beta))^\vee$ and $n(\beta^\vee,\alpha^\vee) = n(\alpha,\beta)$.
:::

## 직관

정육각형의 중심에서 여섯 꼭짓점으로 화살표를 그어 봅시다. 화살표 하나를 골라 그것과 수직인 직선에 거울을 세우면, 여섯 화살표는 거울에 비쳐 다시 여섯 화살표가 됩니다. 근계는 이런 배치입니다. 어느 화살표를 골라 거울을 세워도 전체가 제자리로 돌아옵니다.

$s_\alpha(v)$는 그 거울에 $v$를 비춘 것입니다. $v$에서 $\alpha$ 방향의 성분을 두 번 빼면 거울 반대편으로 넘어갑니다. 이때 빼는 양이 $\alpha$의 $n(v, \alpha)$배입니다. 조건 (iv)는 근을 근에 비출 때 빼는 양이 언제나 $\alpha$의 정수배라는 것입니다. 정팔각형이나 정십각형의 꼭짓점도 거울 조건은 만족하지만 이 정수 조건에서 탈락합니다. 작은 조건처럼 보여도 가능한 배치를 셀 수 있을 만큼 줄여 줍니다.

조건 (i)의 생성은 쓰지 않는 방향이 공간에 남아 있지 않다는 뜻이고, 조건 (ii)는 한 직선 위에 근이 많아야 두 개라는 뜻입니다.

$n(\beta, \alpha)$는 두 내적의 비이므로 자를 바꾸어도 그대로입니다. 그래서 동형은 길이가 아니라 이 정수들이 같은지만 봅니다. 두 자리의 역할이 다르다는 것에 주의하세요. $n(\beta, \alpha)$는 $\beta$를 $\alpha$의 거울에 비출 때의 수이고, $\alpha$와 $\beta$의 길이가 다르면 $n(\alpha, \beta)$와 다를 수 있습니다. 쌍대 근계는 긴 근과 짧은 근의 역할을 맞바꾸어 이 두 수를 뒤집은 것입니다.

:::figure{name="root-system" alt="정사각형의 꼭짓점과 변의 중점으로 향하는 근 여덟 개. 오른쪽을 향한 짧은 근 α와 수직인 거울이 점선으로 그려져 있고, 근마다 α에 대한 정수가 적혀 있다."}
주황 점선은 $\alpha$와 수직인 거울이고, 근 $\beta$의 끝에 적은 수는 $n(\beta, \alpha)$입니다. 가는 점선은 거울에 비추어 서로 바뀌는 두 근을 잇습니다. 각을 바꾸면 계수가 $2$인 근계 넷이 차례로 나오는데, 이들을 $\mathrm{A}_1 \times \mathrm{A}_1$, $\mathrm{A}_2$, $\mathrm{B}_2$, $\mathrm{G}_2$형이라 부릅니다. 이웃한 근의 각이 $36^\circ$인 정십각형에서는 거울 조건 (iii)은 성립하지만 정수 조건 (iv)가 깨집니다.
:::

## 증명

:::idea
반사의 성질은 식을 그대로 셈하면 나옵니다. 나머지는 "두 선형사상이 근에서 같으면 $E$ 전체에서 같다"와 "모든 근과 직교하는 벡터는 $0_E$뿐이다"라는, 생성 조건의 두 얼굴에서 나옵니다.
:::

:::hint
$\langle s_\alpha(v), s_\alpha(w) \rangle$을 전개해 보세요. $\langle v, w \rangle$ 말고 남는 세 항은 같은 수의 몇 배씩일까요?
:::

:::hint
(6)의 (ii)에서 $\Phi_2$의 근이 $\operatorname{span} \Phi_1$에 든다고 해 보세요. 그 근은 $\Phi_1$의 모든 근과 직교합니다. 자기 자신과는 어떨까요?
:::

:::proof
내적의 양의 정부호성에 의해 $x \ne 0_E$이면 $\langle x, x \rangle > 0$이다. $X \subseteq E$가 유한집합이고 $D$가 $X$를 포함하는 부분공간이면 $\operatorname{span} X \subseteq D$이다. 이것을 "생성의 최소성"이라 부르자.

**(1)** (i) 내적은 첫째 자리에 대해 선형이므로 $v$에서의 값이 $n(v, \alpha)$인 함수 $E \to \mathbb{R}$는 선형이고, 따라서 $s_\alpha$도 선형이다. $n(\alpha, \alpha) = 2$이므로 $s_\alpha(\alpha) = \alpha - 2\alpha = -\alpha$이다. 그러면 $v \in E$에서
$$
\begin{aligned}
&s_\alpha(s_\alpha(v)) \\
&\quad = s_\alpha(v) - n(v, \alpha)\,s_\alpha(\alpha) \\
&\quad = v - n(v, \alpha)\alpha + n(v, \alpha)\alpha \\
&\quad = v
\end{aligned}
$$
이다. $v, w \in E$이고 $k = \langle v, \alpha \rangle \langle w, \alpha \rangle / \langle \alpha, \alpha \rangle$라 하면
$$
\begin{aligned}
&\langle s_\alpha(v), s_\alpha(w) \rangle \\
&\quad = \langle v, w \rangle - n(w, \alpha)\langle v, \alpha \rangle \\
&\qquad - n(v, \alpha)\langle \alpha, w \rangle \\
&\qquad + n(v, \alpha)\,n(w, \alpha)\langle \alpha, \alpha \rangle \\
&\quad = \langle v, w \rangle - 2k - 2k + 4k \\
&\quad = \langle v, w \rangle
\end{aligned}
$$
이므로 $s_\alpha$는 직교사상이다.

(ii) $\alpha \ne 0_E$이므로 $s_\alpha(v) = v$인 것은 정확히 $n(v, \alpha) = 0$, 곧 $\langle v, \alpha \rangle = 0$일 때이다. $s_\alpha(v) = -v$이면 $2v = n(v, \alpha)\alpha$이므로 $v \in \mathbb{R}\alpha$이다. 거꾸로 $v = c\alpha$이면 $s_\alpha(v) = c\,s_\alpha(\alpha) = -v$이다.

(iii) $n(v, c\alpha) = 2c\langle v, \alpha \rangle / (c^2 \langle \alpha, \alpha \rangle) = c^{-1} n(v, \alpha)$이다. 따라서 $s_{c\alpha}(v) = v - c^{-1} n(v, \alpha)\,c\alpha = s_\alpha(v)$이다.

(iv) $T$는 내적을 보존하므로 $\langle T\alpha, T\alpha \rangle = \langle \alpha, \alpha \rangle > 0$이고 $T\alpha \ne 0_{E'}$이며, $n(Tv, T\alpha) = n(v, \alpha)$이다. $T$가 선형이므로 $T(s_\alpha(v)) = Tv - n(v, \alpha)T\alpha = s_{T\alpha}(Tv)$이다.

**(2)** $\alpha \in \Phi$이면 조건 (iii)과 (1)의 (i)에 의해 $-\alpha = s_\alpha(\alpha) \in \Phi$이다. 조건 (ii)에 의해 $\mathbb{R}\alpha \cap \Phi$의 원소는 $\alpha$이거나 $-\alpha$이다. 조건 (iii)에 의해 $s_\alpha(\Phi) \subseteq \Phi$이고, $\beta \in \Phi$이면 $\beta = s_\alpha(s_\alpha(\beta)) \in s_\alpha(\Phi)$이므로 $s_\alpha(\Phi) = \Phi$이다. $\Phi$의 원소를 늘어놓은 열은 $E$를 생성하므로 [[spanning-list-contains-basis|생성하는 열은 기저를 포함한다]]에 의해 그 열에서 항을 지워 얻는 $E$의 기저가 있다.

$X$가 $E$의 유한 부분집합이고 $D = \operatorname{span} X$라 하자. $v \in E$가 $X$의 모든 원소와 직교하면 $v$와 직교하는 벡터 전체는 $X$를 포함하는 부분공간이므로([[orthogonal-vectors|직교하는 벡터]]의 (3)) 생성의 최소성에 의해 $D$를 포함한다. 곧 $v$는 $D$의 모든 원소와 직교한다. $X = \Phi$이면 $D = E$이므로 $v \perp v$이고 $v = 0_E$이다. 거꾸로 $X$의 모든 원소와 직교하는 벡터가 $0_E$뿐이라 하자. $D$의 [[orthogonal-complement|직교 여공간]] $D^\perp$의 원소는 $X \subseteq D$의 모든 원소와 직교하므로 $D^\perp = \{0_E\}$이다. 직교 여공간의 (5)와 (1)에 의해 $D = (D^\perp)^\perp = \{0_E\}^\perp = E$이다.

**(3)** $E = \{0_E\}$이면 $0_E \notin \Phi$이므로 $\Phi = \emptyset$이다. 이때 $\emptyset$은 $\operatorname{span} \emptyset = \{0_E\} = E$이므로 조건 (i)을 만족하고, 조건 (ii)–(iv)는 $\emptyset$에 원소가 없으므로 성립한다. $\Phi = \emptyset$이면 $E = \operatorname{span} \emptyset = \{0_E\}$이다.

$\dim E = 1$이라 하자. $\Phi$가 근계이면 $\Phi \ne \emptyset$이다. $\alpha \in \Phi$를 하나 잡으면 $\alpha \ne 0_E$이므로 $E = \mathbb{R}\alpha$이고, (2)에 의해 $\Phi = \mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이다. 거꾸로 $\alpha \ne 0_E$이고 $\Phi = \{\alpha, -\alpha\}$이면 $\operatorname{span} \Phi = \mathbb{R}\alpha = E$이고 조건 (i), (ii)가 성립한다. $s_\alpha = s_{-\alpha}$는 $\alpha$와 $-\alpha$를 맞바꾸고 $n(\pm\alpha, \pm\alpha)$는 $2$이거나 $-2$이므로 조건 (iii), (iv)도 성립한다.

**(4)** (i) $c > 0$이므로 $c\langle \cdot, \cdot \rangle$는 내적의 조건을 모두 만족한다. $n(v, \alpha)$의 분자와 분모에 모두 $c$가 곱해지므로 $n(v, \alpha)$는 그대로이고, 따라서 $s_\alpha$도 그대로이다. $c\langle x, y \rangle = 0$인 것은 정확히 $\langle x, y \rangle = 0$일 때이다. 조건 (i), (ii)에는 내적이 나오지 않고, 조건 (iii), (iv)는 $s_\alpha$와 $n$만으로 말한 것이므로 $\Phi$는 근계이다.

(iii) $\alpha \in \Phi$를 고정하자. $\varphi$가 선형이므로 $v$에서의 값이 $n(\varphi(v), \varphi(\alpha)) - n(v, \alpha)$인 함수는 $E$에서 $\mathbb{R}$로의 선형사상이고, 그 핵은 부분공간이다. 동형사상의 정의에 의해 그 핵은 $\Phi$를 포함하므로 생성의 최소성에 의해 $E$이다. 따라서 모든 $v \in E$에서
$$
\begin{aligned}
\varphi(s_\alpha(v)) &= \varphi(v) - n(v, \alpha)\varphi(\alpha) \\
&= \varphi(v) - n(\varphi(v), \varphi(\alpha))\varphi(\alpha) \\
&= s_{\varphi(\alpha)}(\varphi(v))
\end{aligned}
$$
이다.

(iv) 항등사상은 정의에서 바로 나온다. $\varphi$가 $\Phi$에서 $\Phi'$으로의 동형사상이면 $\varphi^{-1}$은 벡터공간의 동형사상이고 $\varphi^{-1}(\Phi') = \Phi$이다. $\alpha', \beta' \in \Phi'$이면 $\alpha' = \varphi(\alpha)$, $\beta' = \varphi(\beta)$인 $\alpha, \beta \in \Phi$가 있고 $n(\beta', \alpha') = n(\beta, \alpha) = n(\varphi^{-1}(\beta'), \varphi^{-1}(\alpha'))$이다. 합성은 $n$을 보존하는 등식을 두 번 쓰면 된다.

(v) $T(\Phi)$는 유한집합의 상이므로 [[image-of-finite-set|유한집합]]이다. $T$는 단사이고 선형이므로 $0_{E'} \notin T(\Phi)$이다. $T(\Phi)$를 포함하는 $E'$의 부분공간 $D$의 역상 $T^{-1}(D)$는 $\Phi$를 포함하는 부분공간이므로 $E$이고, $T$가 전사이므로 $D = E'$이다. 따라서 조건 (i)이 성립한다. $c\,T\alpha = T\beta$이면 $c\alpha = \beta$이므로 조건 (ii)가 성립한다. 조건 (iii), (iv)는 (1)의 (iv)에 의해 $s_{T\alpha}(T\beta) = T(s_\alpha(\beta))$이고 $n(T\beta, T\alpha) = n(\beta, \alpha)$인 데서 나온다. 이 마지막 등식에 의해 $T$는 근계의 동형사상이다.

$c \ne 0$이고 $\mu(v) = cv$라 하자. $\mu$는 벡터공간의 동형사상이고, (1)의 (iii)에 의해 모든 $\alpha, \beta \in \Phi$에서
$$
n(c\beta, c\alpha) = c^{-1} c\,n(\beta, \alpha) = n(\beta, \alpha)
$$
이고 $s_{c\alpha}(c\beta) = s_\alpha(c\beta) = c\,s_\alpha(\beta) \in c\Phi$이다. 조건 (i), (ii)는 $T$에 대한 위의 논법과 같으므로 $c\Phi$는 근계이고 $\mu$는 동형사상이다.

**(5)** $\Psi$는 유한집합 $\Phi$의 부분집합이므로 유한집합이고 $0_E \notin \Psi$이다. $\operatorname{span} \Psi$는 $E$의 내적을 제한한 내적으로 유한차원 내적공간이고, 그 안에서도 $\Psi$는 $\operatorname{span} \Psi$를 생성한다. $\alpha, v \in \operatorname{span} \Psi$이면 제한한 내적으로 정한 $n(v, \alpha)$와 $s_\alpha(v)$는 $E$에서 정한 것과 같다. 그러므로 조건 (ii), (iv)는 $\Phi$의 것에서 나오고 조건 (iii)은 가정이다. $D$가 부분공간이고 $\alpha, \beta \in \Phi \cap D$이면 $s_\alpha(\beta) = \beta - n(\beta, \alpha)\alpha$는 $\Phi$에도 $D$에도 속하므로, $\Psi = \Phi \cap D$는 가정을 만족한다.

**(6)** (i) $E_1 \cap E_2$의 원소는 자기 자신과 직교하므로 $0_E$이다. $0_E$는 근계에 속하지 않으므로 $\Phi_1 \cap \Phi_2 = \emptyset$이다. $\Phi = \Phi_1 \cup \Phi_2$로 두자. $\Phi$는 유한집합이고 $0_E \notin \Phi$이다. $\Phi$를 포함하는 부분공간은 $\operatorname{span} \Phi_1 = E_1$과 $\operatorname{span} \Phi_2 = E_2$를 포함하므로 $E_1 + E_2 = E$이다. 조건 (ii)를 보자. $\alpha \in \Phi_1$이고 $c\alpha \in \Phi$이면 $c\alpha \in E_1$이고 $c\alpha \ne 0_E$이므로 $c\alpha \notin E_2$이고, $c\alpha \in \Phi_1$이다. 따라서 $\Phi_1$의 조건 (ii)에 의해 $c$는 $1$이거나 $-1$이다. $\alpha \in \Phi_2$일 때도 같다. 조건 (iii), (iv)는 두 근이 같은 $\Phi_j$에 속하면 $\Phi_j$의 것에서 나오고, 서로 다른 쪽에 속하면 직교하므로 $n(\beta, \alpha) = 0$, $s_\alpha(\beta) = \beta$인 데서 나온다.

(ii) $\Phi_1$의 모든 원소는 $\Phi_2$의 모든 원소와 직교한다. 직교하는 벡터의 (3)과 생성의 최소성을 두 번 쓰면 $E_1$의 모든 원소는 $E_2$의 모든 원소와 직교한다. $E_1 + E_2$는 $\Phi$를 포함하는 [[subspace-intersection-and-sum|부분공간]]이므로 $E$이다. $\alpha \in \Phi \cap E_1$이 $\Phi_2$에 속하면 $\alpha \in E_1 \cap E_2$이고 자기 자신과 직교하여 $\alpha = 0_E$가 되므로 모순이다. 따라서 $\Phi \cap E_1 = \Phi_1$이고, 같은 까닭으로 $\Phi \cap E_2 = \Phi_2$이다. (5)에 의해 $\Phi_j$는 $\operatorname{span} \Phi_j = E_j$ 안의 근계이다.

**(7)** (i) $\langle v, \alpha^\vee \rangle = 2\langle v, \alpha \rangle / \langle \alpha, \alpha \rangle = n(v, \alpha)$이고, $\alpha^\vee$는 $\alpha$의 $0$이 아닌 배수이므로 (1)의 (iii)에 의해 $s_{\alpha^\vee} = s_\alpha$이다.

(ii), (iii) $\alpha \in E$, $\alpha \ne 0_E$이면 같은 식으로 $\alpha^\vee$를 정하자. $\langle \alpha^\vee, \alpha^\vee \rangle = 4 / \langle \alpha, \alpha \rangle$이므로
$$
(\alpha^\vee)^\vee = \frac{2 \langle \alpha, \alpha \rangle}{4}\,\alpha^\vee = \alpha
$$
이다. 또 $\alpha, \beta \in \Phi$이면 $s_\alpha$가 직교사상이므로 $\langle s_\alpha(\beta), s_\alpha(\beta) \rangle = \langle \beta, \beta \rangle$이고
$$
s_\alpha(\beta^\vee) = \frac{2}{\langle \beta, \beta \rangle}\,s_\alpha(\beta) = (s_\alpha(\beta))^\vee
$$
이다. (1)의 (iii)과 $n$의 첫째 자리에 대한 선형성에 의해
$$
\begin{aligned}
n(\beta^\vee, \alpha^\vee) &= \frac{2}{\langle \beta, \beta \rangle} \cdot \frac{\langle \alpha, \alpha \rangle}{2} \cdot n(\beta, \alpha) \\
&= \frac{2\langle \beta, \alpha \rangle}{\langle \beta, \beta \rangle} = n(\alpha, \beta)
\end{aligned}
$$
이다. 이것으로 (iii)이 증명되었다.

이제 $\Phi^\vee$가 근계임을 보인다. $\Phi^\vee$는 유한집합의 상이므로 유한집합이고, 원소는 $0_E$가 아니다. $\Phi^\vee$를 포함하는 부분공간은 $\Phi$의 원소도 모두 포함하므로 $E$이다. $c\alpha^\vee = \beta^\vee$이고 $\alpha, \beta \in \Phi$이면 $\beta$는 $\alpha$의 배수이므로 조건 (ii)에 의해 $\beta$는 $\alpha$이거나 $-\alpha$이고, $(-\alpha)^\vee = -\alpha^\vee$이므로 $c$는 $1$이거나 $-1$이다. $s_{\alpha^\vee}(\beta^\vee) = s_\alpha(\beta^\vee) = (s_\alpha(\beta))^\vee \in \Phi^\vee$이고, $n(\beta^\vee, \alpha^\vee) = n(\alpha, \beta)$는 정수이다. $(\alpha^\vee)^\vee = \alpha$이므로 $(\Phi^\vee)^\vee = \Phi$이고, $\alpha$를 $\alpha^\vee$로 보내는 함수는 $\Phi^\vee$에서 같은 방법으로 정한 함수를 역함수로 가지므로 전단사이다.
:::

## 예시와 반례

:::example[정육각형 모양의 근계]
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 주고 $E = \{x \in \mathbb{R}^3 : x_1 + x_2 + x_3 = 0\}$이라 합시다. $\dim E = 2$입니다. 서로 다른 $i$, $j$에 대한 $e_i - e_j$ 여섯 개의 집합을 $\Phi$라 하면 $\Phi$는 $E$ 안의 근계입니다. $\alpha = e_1 - e_2$이면 $\langle \alpha, \alpha \rangle = 2$이므로
$$
s_\alpha(x) = x - (x_1 - x_2)(e_1 - e_2)
$$
이고, 이것은 첫째 좌표와 둘째 좌표를 맞바꾸는 사상입니다. 다른 근의 반사도 두 좌표를 맞바꾸므로 $\Phi$를 $\Phi$로 옮깁니다. 여섯 근의 길이의 제곱이 모두 $2$이므로 $n(\beta, \alpha) = \langle \beta, \alpha \rangle$이고, 좌표가 정수이니 이 수도 정수입니다. 예컨대 $n(e_2 - e_3, e_1 - e_2) = -1$입니다. 이 근계를 $\mathrm{A}_2$형이라 부릅니다.
:::

:::example[정사각형의 꼭짓점과 변의 중점]
$\mathbb{R}^2$에서 $\Phi = \{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$는 원소가 여덟 개인 근계입니다. 부호는 서로 무관하게 고릅니다. $e_1$의 반사는 첫째 좌표의 부호를 바꾸고, $e_1 - e_2$의 반사는 두 좌표를 맞바꿉니다. 두 근의 길이가 다르면 $n$의 두 자리를 바꿀 때 값이 달라질 수 있습니다. $\alpha = e_1 - e_2$, $\beta = e_2$에서
$$
\begin{aligned}
n(\beta, \alpha) &= \tfrac{2 \cdot (-1)}{2} = -1, \\
n(\alpha, \beta) &= \tfrac{2 \cdot (-1)}{1} = -2
\end{aligned}
$$
입니다. $(\pm e_1)^\vee = \pm 2e_1$이고 $(e_1 - e_2)^\vee = e_1 - e_2$이므로, 쌍대 근계는 $\{\pm 2e_1, \pm 2e_2, \pm e_1 \pm e_2\}$입니다. 짧던 근이 긴 근이 되었습니다.
:::

:::example[길이의 비를 바꾸는 동형사상]
$\mathbb{R}^2$에서 $\Phi = \{\pm e_1, \pm e_2\}$와 $\Phi' = \{\pm e_1, \pm 3e_2\}$는 모두 근계입니다. $\varphi(x_1, x_2) = (x_1, 3x_2)$는 $\Phi$를 $\Phi'$으로 옮기고 $n$을 보존하므로 동형사상입니다. 하지만 $\varphi$는 $e_1$의 길이는 그대로 두고 $e_2$의 길이만 세 배로 늘입니다. 그래서 $\varphi$는 내적을 보존하지 않고, 내적을 한꺼번에 몇 배 하는 것으로도 맞출 수 없습니다.
:::

:::counterexample[한 직선 위에 근이 넷인 집합]
$\mathbb{R}$에서 $\{1, 2, -1, -2\}$는 조건 (i), (iii), (iv)를 만족합니다. 반사는 모두 부호를 바꾸는 사상이고, $n(1, 2) = 1$, $n(2, 1) = 4$입니다. 그러나 $2 = 2 \cdot 1$이므로 조건 (ii)를 어깁니다. 조건 (ii)를 정의에 넣지 않는 책에서는 이것도 근계라 하고, 조건 (ii)까지 만족하는 것을 축소된(reduced) 근계라 부릅니다.
:::

:::counterexample[정팔각형의 꼭짓점]
$\mathbb{R}^2$에서 원점이 중심인 정팔각형의 꼭짓점 여덟 개는 조건 (i)–(iii)을 만족합니다. 꼭짓점 방향의 직선과 수직인 직선은 정팔각형의 대칭축이기 때문입니다. 그러나 이웃한 두 꼭짓점 $\alpha = (1, 0)$과 $\beta = \tfrac{1}{\sqrt{2}}(1, 1)$에서 $n(\beta, \alpha) = \sqrt{2}$이므로 조건 (iv)를 어깁니다.
:::

## 확인 질문

:::check[근계의 원소의 개수가 홀수일 수 있을까요?]
없습니다. $\alpha$가 근이면 $-\alpha$도 근이고 $\alpha \ne 0_E$이므로 $\alpha \ne -\alpha$입니다. 근은 둘씩 짝을 이룹니다. $\Phi = \emptyset$일 때의 개수 $0$도 짝수입니다.
:::

:::check[E 안의 근계 Φ 에서 근 하나와 그 부호를 바꾼 것을 빼면 다시 근계일까요?]
언제나 그렇지는 않습니다. 정육각형 모양의 근계에서 $e_1 - e_3$과 $e_3 - e_1$을 빼면, $s_{e_1 - e_2}(e_2 - e_3) = e_1 - e_3$이 남은 집합에 없으므로 조건 (iii)을 어깁니다. 반면 $\{\pm e_1, \pm e_2\}$에서 $\pm e_2$를 빼면 $\{\pm e_1\}$이 남습니다. 이것은 $\mathbb{R}^2$ 안의 근계는 아니지만, (5)에 의해 직선 $\mathbb{R}e_1$ 안의 근계입니다.
:::
