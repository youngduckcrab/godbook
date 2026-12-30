---
title: 왼쪽 가군의 준동형
title_en: Homomorphisms of Left Modules
aliases: [왼쪽 가군의 동형 정리, 왼쪽 가군의 제1 동형 정리, 왼쪽 가군의 부분가군 대응, 왼쪽 순환 가군, homomorphism of left modules, isomorphism theorems for left modules, cyclic left module]
kind: theorem
field: ring-theory
msc: ["16D10"]
level: undergrad
summary: 왼쪽 가군 사이의 준동형을 정의하고 핵과 상, 세 동형 정리, 부분가군의 대응을 증명한다. 환 자신에서 나가는 준동형은 1 의 값으로 정해지고, 한 원소로 생성되는 왼쪽 가군은 환을 왼쪽 아이디얼로 나눈 몫이다. 준동형에 중심의 원소를 곱하면 준동형이지만 다른 스칼라를 곱하면 그렇지 않을 수 있다.
requires: [ring, left-module, modules-vector-spaces-and-abelian-groups, module-homomorphism, kernel-and-image-of-module-homomorphism, module, first-isomorphism-theorem-for-modules, center-and-opposite-ring, matrix-ring-over-a-ring, cyclic-module-and-annihilator]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.13 과 그 아래의 설명, p.8; Problem 1.22, p.10; Problem 1.25 (b), p.11"
    checked: original
    note: "출처는 대수의 두 표현 사이의 준동형을 작용과 교환되는 선형사상으로 정의하고 그 공간을 Hom_A(V_1, V_2) 로 쓴다. (8)의 (ii)에 의해 이 항목의 ModHom_R 과 같다. 출처는 체 위의 대수에서 쓰고, 이 항목은 단위원을 갖는 환에서 쓴다. 정의 아래에는 동형인 준동형의 역함수도 준동형이라는 것이 적혀 있으며 (1)의 (ii)에 들어 있다. Problem 1.25 의 (b)는 한 원소로 생성되는 표현이 왼쪽 아이디얼 I 에 대한 A/I 와 동형인 표현이라는 것이고 (6)의 (ii)이다. Problem 1.22 의 End_A(A) = A^op 는 (6)의 (i)에서 M = R 인 경우이며, 확인 질문 '$R$의 원소 $a$를 왼쪽에서 곱하는 함수 $R \\to R$은 언제 $R$-준동형인가?'도 이 사실을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이고 $M$, $M'$, $M''$이 [[left-module|왼쪽 가군]]의 뜻에서 왼쪽 $R$-가군이라 하자. 부분가군, 합과 교집합, 몫가군 $M/N$과 $\pi_N$, $Rx$, $\operatorname{Ann}_R$, 유한생성, $LN$은 그 항목의 것이다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다.

**준동형.** 함수 $\varphi : M \to M'$이 **$R$-준동형**인 것은 정확히 모든 $x, y \in M$과 $r \in R$에서
$$
\begin{aligned}
\varphi(x + y) &= \varphi(x) + \varphi(y), \\
\varphi(rx) &= r\varphi(x)
\end{aligned}
$$
일 때이다. 전단사인 $R$-준동형을 **동형사상**이라 하고, $M$에서 $M'$으로의 동형사상이 있을 때 $M \cong M'$으로 쓴다. $M$에서 $M'$으로의 $R$-준동형 전체의 집합을 $\operatorname{ModHom}_R(M, M')$으로 쓴다. $\varphi$의 핵과 상은 $\operatorname{Ker} \varphi = \{x \in M : \varphi(x) = 0\}$, $\operatorname{Ran} \varphi = \{\varphi(x) : x \in M\}$이다. $R$이 가환환이면 이것은 모두 [[module-homomorphism|가군 준동형]]과 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것과 같다.

다음이 성립한다. $\varphi : M \to M'$은 $R$-준동형이고, $N$, $P$는 $M$의 부분가군이다.

1. (기본 성질)
   - (i) $\varphi$는 $\mathbb{Z}$-준동형이다. 함수 $\psi : M \to M'$이 $R$-준동형인 것은 정확히 모든 $r \in R$, $x, y \in M$에서 $\psi(rx + y) = r\psi(x) + \psi(y)$일 때이다.
   - (ii) 항등함수 $i_M$, 모든 값이 $0$인 영 준동형, $R$-준동형의 합성, $R$-준동형을 부분가군으로 제한한 것, 동형사상의 역함수는 $R$-준동형이다. 따라서 $M \cong M$이고, $M \cong M'$이면 $M' \cong M$이며, $M \cong M'$이고 $M' \cong M''$이면 $M \cong M''$이다.
   - (iii) $\operatorname{ModHom}_R(M, M')$은 값마다의 덧셈으로 아벨군이다. $\alpha, \beta \in \operatorname{ModHom}_R(M, M')$과 $\gamma, \delta \in \operatorname{ModHom}_R(M', M'')$에 대하여 $\gamma \circ (\alpha + \beta) = \gamma \circ \alpha + \gamma \circ \beta$이고 $(\gamma + \delta) \circ \alpha = \gamma \circ \alpha + \delta \circ \alpha$이다.
2. (핵과 상)
   - (i) $\operatorname{Ker} \varphi$는 $M$의, $\operatorname{Ran} \varphi$는 $M'$의 부분가군이다. $\varphi(N)$은 $M'$의 부분가군이고, $N'$이 $M'$의 부분가군이면 $\varphi^{-1}(N')$은 $\operatorname{Ker} \varphi$를 포함하는 $M$의 부분가군이다. $\varphi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = \{0\}$일 때이다.
   - (ii) $\pi_N : M \to M/N$은 전사인 $R$-준동형이고 핵은 $N$이다.
   - (iii) $\varphi(Rx) = R\varphi(x)$이고 $\varphi(N + P) = \varphi(N) + \varphi(P)$이다. $L$이 $R$의 왼쪽 아이디얼이면 $\varphi(LN) = L\varphi(N)$이다. $M$이 유한생성이면 $\operatorname{Ran} \varphi$도 유한생성이다.
3. (제1 동형 정리)
   - (i) $N \subseteq \operatorname{Ker} \varphi$이면, 모든 $x \in M$에서 $\psi(x + N) = \varphi(x)$인 함수 $\psi : M/N \to M'$이 정확히 하나 있다. $\psi$는 $R$-준동형이고 $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$이며, $\psi$가 단사인 것은 정확히 $N = \operatorname{Ker} \varphi$일 때이다.
   - (ii) $x + \operatorname{Ker} \varphi$를 $\varphi(x)$로 보내는 함수는 동형사상 $M/\operatorname{Ker} \varphi \to \operatorname{Ran} \varphi$이다.
   - (iii) $N'$이 $M'$의 부분가군이고 $\varphi(N) \subseteq N'$이면, $x + N$을 $\varphi(x) + N'$으로 보내는 $R$-준동형 $M/N \to M'/N'$이 있다. $\varphi$가 동형사상이고 $\varphi(N) = N'$이면 이것은 동형사상이다.
4. (제2, 제3 동형 정리) $x + (N \cap P)$를 $x + P$로 보내는 함수는 동형사상 $N/(N \cap P) \to (N + P)/P$이다. $N \subseteq P$이면 $P/N$은 $M/N$의 부분가군이고, $(x + N) + P/N$을 $x + P$로 보내는 함수는 동형사상 $(M/N)/(P/N) \to M/P$이다.
5. (대응) $P$를 $P/N = \pi_N(P)$로 보내는 함수는 $N$을 포함하는 $M$의 부분가군 전체의 집합에서 $M/N$의 부분가군 전체의 집합으로의 전단사이고, 그 역함수는 $T$를 $\pi_N^{-1}(T)$로 보낸다. 이 전단사와 그 역함수는 포함 관계와 두 부분가군의 합, 교집합을 보존한다.
6. (한 원소가 정하는 준동형) $x \in M$이라 하자.
   - (i) $r$을 $rx$로 보내는 함수는 $1$을 $x$로 보내는 하나뿐인 $R$-준동형 $R \to M$이다. 따라서 $\alpha$를 $\alpha(1)$로 보내는 함수 $\operatorname{ModHom}_R(R, M) \to M$은 덧셈군의 동형사상이다.
   - (ii) $R/\operatorname{Ann}_R(x) \cong Rx$이고, 동형사상은 $r + \operatorname{Ann}_R(x)$를 $rx$로 보낸다. $M = Rx$인 $x \in M$이 있는 것은 정확히 $M \cong R/L$인 $R$의 왼쪽 아이디얼 $L$이 있을 때이다.
   - (iii) $M \cong M'$이면 $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(M')$이다.
7. (스칼라의 제한) $R'$이 단위원을 갖는 환이고 $\theta : R' \to R$이 $\theta(1) = 1$인 환 준동형이면, $\varphi$는 $\theta$로 스칼라를 제한한 왼쪽 $R'$-가군의 $R'$-준동형이다. $\theta$가 전사이면 $\operatorname{ModHom}_{R'}(M, M') = \operatorname{ModHom}_R(M, M')$이다. 특히 $I$가 $R$의 진아이디얼(양쪽)이고 $I \subseteq \operatorname{Ann}_R(M) \cap \operatorname{Ann}_R(M')$이면 $\operatorname{ModHom}_{R/I}(M, M') = \operatorname{ModHom}_R(M, M')$이다.
8. (중심의 스칼라배와 체 위의 대수)
   - (i) $z \in Z(R)$이면, 모든 $x \in M$에서 값이 $z\varphi(x)$인 함수 $z\varphi$는 $R$-준동형이다. 이 스칼라배로 $\operatorname{ModHom}_R(M, M')$은 [[module|가군]]의 뜻에서 $Z(R)$-가군이다.
   - (ii) $k$가 체이고 $R$이 $k$-대수이면 모든 $R$-준동형은 $k$-선형사상이고, $\operatorname{ModHom}_R(M, M')$은 $k$ 위의 벡터공간 $L(M, M')$의 부분공간이다.
   - (iii) $z$가 $Z(R)$에 속하지 않으면 $z\varphi$는 $R$-준동형이 아닐 수 있다. $k$가 체이고 $R = M_{2 \times 2}(k)$이며 $M = k^2$이 행렬과 열의 곱을 스칼라배로 하는 왼쪽 $R$-가군일 때, $x$를 $E_{1,2}x$로 보내는 함수 $M \to M$은 $R$-준동형이 아니다.
:::

:::english
Let $R$ be a ring with identity and $M$, $M'$, $M''$ left $R$-modules in the sense of the entry on left modules. Submodules, sums and intersections, quotient modules $M/N$ and $\pi_N$, $Rx$, $\operatorname{Ann}_R$, finite generation and $LN$ are those of that entry. Abelian groups are regarded as $\mathbb{Z}$-modules by (2) of the entry on modules, vector spaces and abelian groups.

**Homomorphisms.** A function $\varphi : M \to M'$ is an **$R$-homomorphism** exactly when $\varphi(x + y) = \varphi(x) + \varphi(y)$ and $\varphi(rx) = r\varphi(x)$ for all $x, y \in M$ and $r \in R$. A bijective $R$-homomorphism is an **isomorphism**, and we write $M \cong M'$ when there is an isomorphism from $M$ to $M'$. The set of all $R$-homomorphisms from $M$ to $M'$ is written $\operatorname{ModHom}_R(M, M')$. The kernel and image of $\varphi$ are $\operatorname{Ker} \varphi = \{x \in M : \varphi(x) = 0\}$ and $\operatorname{Ran} \varphi = \{\varphi(x) : x \in M\}$. If $R$ is commutative, all of these agree with those of the entries on module homomorphisms and on their kernels and images.

The following hold. $\varphi : M \to M'$ is an $R$-homomorphism, and $N$, $P$ are submodules of $M$.

1. (Basic properties)
   - (i) $\varphi$ is a $\mathbb{Z}$-homomorphism. A function $\psi : M \to M'$ is an $R$-homomorphism exactly when $\psi(rx + y) = r\psi(x) + \psi(y)$ for all $r \in R$, $x, y \in M$.
   - (ii) The identity function $i_M$, the zero homomorphism all of whose values are $0$, compositions of $R$-homomorphisms, restrictions of $R$-homomorphisms to submodules, and inverse functions of isomorphisms are $R$-homomorphisms. Hence $M \cong M$; $M \cong M'$ implies $M' \cong M$; and $M \cong M'$, $M' \cong M''$ imply $M \cong M''$.
   - (iii) $\operatorname{ModHom}_R(M, M')$ is an abelian group under pointwise addition. For $\alpha, \beta \in \operatorname{ModHom}_R(M, M')$ and $\gamma, \delta \in \operatorname{ModHom}_R(M', M'')$, $\gamma \circ (\alpha + \beta) = \gamma \circ \alpha + \gamma \circ \beta$ and $(\gamma + \delta) \circ \alpha = \gamma \circ \alpha + \delta \circ \alpha$.
2. (Kernels and images)
   - (i) $\operatorname{Ker} \varphi$ is a submodule of $M$, and $\operatorname{Ran} \varphi$ of $M'$. $\varphi(N)$ is a submodule of $M'$, and if $N'$ is a submodule of $M'$, then $\varphi^{-1}(N')$ is a submodule of $M$ containing $\operatorname{Ker} \varphi$. $\varphi$ is injective exactly when $\operatorname{Ker} \varphi = \{0\}$.
   - (ii) $\pi_N : M \to M/N$ is a surjective $R$-homomorphism with kernel $N$.
   - (iii) $\varphi(Rx) = R\varphi(x)$ and $\varphi(N + P) = \varphi(N) + \varphi(P)$. If $L$ is a left ideal of $R$, then $\varphi(LN) = L\varphi(N)$. If $M$ is finitely generated, so is $\operatorname{Ran} \varphi$.
3. (First isomorphism theorem)
   - (i) If $N \subseteq \operatorname{Ker} \varphi$, there is exactly one function $\psi : M/N \to M'$ with $\psi(x + N) = \varphi(x)$ for all $x \in M$. $\psi$ is an $R$-homomorphism, $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$, and $\psi$ is injective exactly when $N = \operatorname{Ker} \varphi$.
   - (ii) The function sending $x + \operatorname{Ker} \varphi$ to $\varphi(x)$ is an isomorphism $M/\operatorname{Ker} \varphi \to \operatorname{Ran} \varphi$.
   - (iii) If $N'$ is a submodule of $M'$ and $\varphi(N) \subseteq N'$, there is an $R$-homomorphism $M/N \to M'/N'$ sending $x + N$ to $\varphi(x) + N'$. If $\varphi$ is an isomorphism and $\varphi(N) = N'$, it is an isomorphism.
4. (Second and third isomorphism theorems) The function sending $x + (N \cap P)$ to $x + P$ is an isomorphism $N/(N \cap P) \to (N + P)/P$. If $N \subseteq P$, then $P/N$ is a submodule of $M/N$, and the function sending $(x + N) + P/N$ to $x + P$ is an isomorphism $(M/N)/(P/N) \to M/P$.
5. (Correspondence) The function sending $P$ to $P/N = \pi_N(P)$ is a bijection from the set of submodules of $M$ containing $N$ to the set of submodules of $M/N$, and its inverse sends $T$ to $\pi_N^{-1}(T)$. This bijection and its inverse preserve inclusion and the sum and intersection of two submodules.
6. (Homomorphisms determined by one element) Let $x \in M$.
   - (i) The function sending $r$ to $rx$ is the only $R$-homomorphism $R \to M$ sending $1$ to $x$. Hence the function $\operatorname{ModHom}_R(R, M) \to M$ sending $\alpha$ to $\alpha(1)$ is an isomorphism of additive groups.
   - (ii) $R/\operatorname{Ann}_R(x) \cong Rx$, by the isomorphism sending $r + \operatorname{Ann}_R(x)$ to $rx$. There is $x \in M$ with $M = Rx$ exactly when there is a left ideal $L$ of $R$ with $M \cong R/L$.
   - (iii) If $M \cong M'$, then $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(M')$.
7. (Restriction of scalars) If $R'$ is a ring with identity and $\theta : R' \to R$ a ring homomorphism with $\theta(1) = 1$, then $\varphi$ is an $R'$-homomorphism of the left $R'$-modules obtained by restricting scalars along $\theta$. If $\theta$ is surjective, $\operatorname{ModHom}_{R'}(M, M') = \operatorname{ModHom}_R(M, M')$. In particular, if $I$ is a proper (two-sided) ideal of $R$ and $I \subseteq \operatorname{Ann}_R(M) \cap \operatorname{Ann}_R(M')$, then $\operatorname{ModHom}_{R/I}(M, M') = \operatorname{ModHom}_R(M, M')$.
8. (Scalar multiplication by the center, and algebras over a field)
   - (i) If $z \in Z(R)$, the function $z\varphi$ whose value at each $x \in M$ is $z\varphi(x)$ is an $R$-homomorphism. With this scalar multiplication $\operatorname{ModHom}_R(M, M')$ is a $Z(R)$-module in the sense of the entry on modules.
   - (ii) If $k$ is a field and $R$ a $k$-algebra, every $R$-homomorphism is a $k$-linear map, and $\operatorname{ModHom}_R(M, M')$ is a subspace of the vector space $L(M, M')$ over $k$.
   - (iii) If $z$ is not in $Z(R)$, $z\varphi$ need not be an $R$-homomorphism. Let $k$ be a field, $R = M_{2 \times 2}(k)$, and $M = k^2$ the left $R$-module whose scalar multiplication is the product of a matrix and a column. Then the function $M \to M$ sending $x$ to $E_{1,2}x$ is not an $R$-homomorphism.
:::

## 직관

준동형은 덧셈과 스칼라배를 보존하는 함수입니다. 가환환 위의 가군에서 증명한 동형 정리와 대응은 곱의 순서를 바꾸지 않으므로 여기서도 같은 모양으로 성립합니다. 덧셈군에 대한 부분은 아벨군, 곧 $\mathbb{Z}$-가군의 정리를 그대로 쓰고, 거기서 나온 함수가 스칼라배까지 보존하는지만 더 보면 됩니다.

가환환과 달라지는 것은 (8)입니다. 가환환에서는 준동형 $\varphi$에 스칼라 $s$를 곱한 $s\varphi$가 다시 준동형이었습니다. 이때 $(s\varphi)(rx) = sr\varphi(x)$와 $r(s\varphi)(x) = rs\varphi(x)$는 $sr = rs$이면 같지만, 그렇지 않으면 다를 수 있습니다. 그래서 비가환환 위에서 준동형 전체의 집합은 아벨군이고, 거기에 언제나 곱할 수 있는 스칼라는 중심의 원소입니다.

(6)에 의해 $R$에서 나가는 준동형은 $1$을 보낼 곳을 고르는 것과 같습니다. 한 원소로 생성되는 왼쪽 가군은 모두 $R/L$ 꼴입니다. 가환환에서는 $L$이 가군에서 다시 정해졌지만 여기서는 그렇지 않습니다(아래 반례).

## 증명

:::idea
왼쪽 $R$-가군은 $\mathbb{Z}$-가군이고 $R$-부분가군은 $\mathbb{Z}$-부분가군이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]] 등을 $\mathbb{Z}$-가군에 쓰면 덧셈을 보존하는 전단사가 나오고, 대표로 계산하면 스칼라배도 보존한다.
:::

:::hint
(3)의 (i)에서 $\psi(r(x + N)) = \psi(rx + N) = \varphi(rx) = r\varphi(x)$이다.
:::

:::hint
(8)의 (iii)에서 $x = e_1$에 $E_{2,1}$을 먼저 곱한 것과 나중에 곱한 것을 견준다.
:::

:::proof
**1의 증명.** (i) $\mathbb{Z}$-준동형은 덧셈군의 준동형이다([[module-homomorphism|가군 준동형]]의 (7)의 (i)). $R$-준동형이면 진술의 등식이 성립한다. 거꾸로 $r = 1$로 두면 덧셈을 보존하고, 따라서 $\psi(0) = 0$이며, $y = 0$으로 두면 스칼라배를 보존한다.

(ii) $i_M$, 영 준동형, 합성, 제한은 두 등식을 확인하면 된다. $\varphi$가 동형사상이면 $\varphi(r\varphi^{-1}(u) + \varphi^{-1}(v)) = ru + v$이므로 $\varphi^{-1}(ru + v) = r\varphi^{-1}(u) + \varphi^{-1}(v)$이다. $\cong$에 관한 문장은 이것들에서 나온다.

(iii) $(\alpha + \beta)(rx + y) = r(\alpha + \beta)(x) + (\alpha + \beta)(y)$이고, $-\alpha$도 준동형이므로 아벨군이다. 첫 등식은 $\gamma$가 덧셈을 보존한다는 것이고, 둘째는 값의 정의이다.

**2의 증명.** (i) $\varphi$는 덧셈군의 준동형이므로 네 집합은 모두 부분군이고, $\varphi$가 단사인 것은 정확히 핵이 $\{0\}$일 때이다. $\varphi(rx) = r\varphi(x)$이므로 $\varphi(x) = 0$이면 $\varphi(rx) = 0$이고, $x \in N$이면 $r\varphi(x) = \varphi(rx) \in \varphi(N)$이며, $\varphi(x) \in N'$이면 $\varphi(rx) \in N'$이다. $0 \in N'$이므로 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(N')$이다.

(ii) 몫가군의 연산의 정의에 의해 $\pi_N(rx + y) = r\pi_N(x) + \pi_N(y)$이고, $x + N = N$인 것은 정확히 $x \in N$일 때이다.

(iii) $\varphi(rx) = r\varphi(x)$, $\varphi(y + z) = \varphi(y) + \varphi(z)$, $\varphi\bigl(\sum_i a_iy_i\bigr) = \sum_i a_i\varphi(y_i)$에서 앞의 세 등식이 나온다. $M = Rx_1 + \cdots + Rx_n$이면 $\operatorname{Ran} \varphi = R\varphi(x_1) + \cdots + R\varphi(x_n)$이다.

**3의 증명.** (i) 가군의 제1 동형 정리의 (1)을 $\mathbb{Z}$-준동형 $\varphi$에 쓰면, 덧셈을 보존하는 함수 $\psi$가 정확히 하나 있고 그 상과 단사일 조건이 진술과 같다. $\psi(r(x + N)) = \varphi(rx) = r\varphi(x) = r\psi(x + N)$이므로 $R$-준동형이다.

(ii) (i)에서 $N = \operatorname{Ker} \varphi$로 둔다.

(iii) $\pi_{N'} \circ \varphi$의 핵은 $\varphi^{-1}(N')$이고 $N$을 포함하므로 (i)을 쓴다. $\varphi$가 동형사상이고 $\varphi(N) = N'$이면 $\varphi^{-1}(N') = N$이고 $\pi_{N'} \circ \varphi$는 전사이므로, (i)에 의해 얻은 준동형은 단사이고 전사이다.

**4의 증명.** $x \in N$을 $x + P$로 보내는 함수 $N \to (N + P)/P$는 $R$-준동형이고, $y + z + P = y + P$($y \in N$, $z \in P$)이므로 전사이며, 핵은 $N \cap P$이다. (3)의 (ii)를 쓴다. $N \subseteq P$이면 $P/N = \pi_N(P)$는 (2)의 (i)에 의해 부분가군이다. (3)의 (i)에 의해 $x + N$을 $x + P$로 보내는 준동형 $M/N \to M/P$가 있고, 이것은 전사이며 핵은 $x \in P$인 $x + N$ 전체, 곧 $P/N$이다. 다시 (3)의 (ii)를 쓴다.

**5의 증명.** (2)의 (i)에 의해 $\pi_N(P)$와 $\pi_N^{-1}(T)$는 부분가군이고, $\pi_N^{-1}(T)$는 $N$을 포함한다. $\pi_N$이 전사이므로 $\pi_N(\pi_N^{-1}(T)) = T$이다. $N \subseteq P$이면 $\pi_N(x) = \pi_N(y)$이고 $y \in P$일 때 $x - y \in N \subseteq P$이므로 $\pi_N^{-1}(\pi_N(P)) = P$이다. 따라서 두 함수는 서로 역이고, 상과 역상은 포함 관계를 보존한다.

$N$을 포함하는 두 부분가군 $P$, $Q$에 대하여 (2)의 (iii)에 의해 $\pi_N(P + Q) = \pi_N(P) + \pi_N(Q)$이다. $\pi_N^{-1}$은 교집합을 보존하므로 $\pi_N^{-1}(\pi_N(P) \cap \pi_N(Q)) = P \cap Q$이고, $\pi_N$을 취하면 $\pi_N(P) \cap \pi_N(Q) = \pi_N(P \cap Q)$이다. 역함수에 관한 문장은 이 두 등식을 $P = \pi_N^{-1}(T)$, $Q = \pi_N^{-1}(U)$에 쓴 것이다.

**6의 증명.** (i) $(rs + t)x = r(sx) + tx$이므로 $r$을 $rx$로 보내는 함수는 $R$-준동형이고 $1$을 $x$로 보낸다. $\alpha(1) = x$인 $R$-준동형 $\alpha : R \to M$은 $\alpha(r) = \alpha(r1) = r\alpha(1) = rx$이므로 이것뿐이다. $(\alpha + \beta)(1) = \alpha(1) + \beta(1)$이므로 마지막 문장이 성립한다.

(ii) (i)의 준동형의 핵은 $\operatorname{Ann}_R(x)$이고 상은 $Rx$이므로 (3)의 (ii)를 쓴다. $M = Rx$이면 $L = \operatorname{Ann}_R(x)$로 둔다. 거꾸로 $R/L = R(1 + L)$이므로, 동형사상 $\varphi : R/L \to M$이 있으면 (2)의 (iii)에 의해 $M = R\varphi(1 + L)$이다.

(iii) $\varphi$가 동형사상이고 $r \in \operatorname{Ann}_R(M)$이면 $r\varphi(x) = \varphi(rx) = 0$이고 $\varphi$가 전사이므로 $r \in \operatorname{Ann}_R(M')$이다. $\varphi^{-1}$에 쓰면 반대쪽 포함 관계이다.

**7의 증명.** $\varphi(r'x) = \varphi(\theta(r')x) = \theta(r')\varphi(x) = r'\varphi(x)$이다. $\theta$가 전사이면 모든 $r \in R$이 $\theta(r')$ 꼴이므로 $R'$-준동형은 $R$-준동형이다. 마지막 문장은 [[left-module|왼쪽 가군]]의 (8)의 (ii)의 $R/I$-가군 구조와 표준 준동형 $\theta : R \to R/I$에 이것을 쓴 것이다.

**8의 증명.** (i) $z\varphi(rx) = zr\varphi(x) = rz\varphi(x)$이고 덧셈은 분명히 보존된다. $Z(R)$은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (1)의 (iii)에 의해 단위원을 갖는 가환환이고, $w \in Z(R)$이면 $(zw)\varphi = z(w\varphi)$, $(z + w)\varphi = z\varphi + w\varphi$, $z(\varphi + \psi) = z\varphi + z\psi$, $1\varphi = \varphi$이다.

(ii) $c \in k \subseteq R$이면 $\varphi(cx) = c\varphi(x)$이므로 $\varphi \in L(M, M')$이다. $k \subseteq Z(R)$이므로 (i)과 (1)의 (iii)에 의해 $\operatorname{ModHom}_R(M, M')$은 덧셈과 $k$의 스칼라배에 닫혀 있고 영 준동형을 원소로 갖는다.

(iii) $E_{i,j}$는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다. $x$를 $E_{1,2}x$로 보내는 함수를 $\psi$라 하고 $e_1 = (1, 0)$이라 하면 $\psi(E_{2,1}e_1) = E_{1,2}E_{2,1}e_1 = E_{1,1}e_1 = e_1$이고 $E_{2,1}\psi(e_1) = E_{2,1}E_{1,2}e_1 = E_{2,2}e_1 = 0$이다. 둘은 다르다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(k)$의 몫가군으로 본 $k^2$]
$k$가 체이고 $R = M_{2 \times 2}(k)$이며 $k^2$이 행렬과 열의 곱으로 왼쪽 $R$-가군이라 하겠습니다. $e_1 = (1, 0)$이면 $Re_1 = k^2$이고 $\operatorname{Ann}_R(e_1)$은 첫째 열이 $0$인 행렬 전체 $L_1$입니다. (6)의 (ii)에 의해 $A + L_1$을 $A$의 첫째 열 $Ae_1$로 보내는 함수는 동형사상 $R/L_1 \to k^2$입니다. $R/L_1$에서는 둘째 열을 잊고 첫째 열만 남으므로 그림과도 맞습니다.
:::

:::counterexample[$R/L \cong R/L'$이어도 $L \ne L'$일 수 있다]
위의 예에서 $e_2 = (0, 1)$을 쓰면 $Re_2 = k^2$이고 $\operatorname{Ann}_R(e_2)$는 둘째 열이 $0$인 행렬 전체 $L_2$입니다. 따라서 $R/L_1 \cong k^2 \cong R/L_2$이지만 $L_1 \ne L_2$입니다. 가환환에서는 $R/I \cong R/J$이면 $I = J$였습니다([[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (6)의 (iii)). 그 증명은 $\operatorname{Ann}_R(R/I) = I$를 쓰는데, 여기서는 $\operatorname{Ann}_R(R/L_1) = \operatorname{Ann}_R(k^2) = \{O\}$이고 $L_1$이 아닙니다.
:::

## 확인 질문

:::check[$R$의 원소 $a$를 왼쪽에서 곱하는 함수 $R \to R$은 언제 $R$-준동형인가?]
정확히 $a \in Z(R)$일 때입니다. $x$를 $ax$로 보내는 함수가 $R$-준동형이면 (6)의 (i)에 의해 $x$에서의 값은 $x \cdot (a1) = xa$이므로 모든 $x$에서 $ax = xa$입니다. 거꾸로 $a \in Z(R)$이면 (8)의 (i)을 항등함수에 쓴 것입니다. 오른쪽에서 곱하는 함수는 모든 $a$에서 $R$-준동형입니다.
:::

:::check[$\varphi : M \to M'$이 $R$-준동형이고 $M$과 $M'$의 덧셈군 사이의 동형사상이면 $M \cong M'$인가?]
그렇습니다. 동형사상의 정의는 전단사인 $R$-준동형이고, (1)의 (ii)에 의해 그 역함수도 저절로 $R$-준동형입니다. 덧셈군이 동형이기만 하고 $R$-준동형이 주어지지 않으면 그렇지 않을 수 있습니다.
:::
