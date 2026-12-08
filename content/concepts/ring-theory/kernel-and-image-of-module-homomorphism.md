---
title: 가군 준동형의 핵과 상
title_en: Kernel and Image of a Module Homomorphism
aliases: [가군 준동형의 핵, 가군 준동형의 상, 부분가군의 상, 부분가군의 역상, kernel of a module homomorphism, image of a module homomorphism]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-준동형의 핵과 상은 부분가군이고, 부분가군의 상과 역상도 부분가군이다. 단사일 조건은 핵이 영부분가군인 것이고, 생성원의 상이 상을 생성하며, 상은 합과 스칼라배를 보존한다. 동형사상은 부분가군을 그 상과 동형으로 옮기고 유한생성을 보존한다. 합성과 제한의 핵과 상, 선형사상과 군 준동형의 핵·상과의 일치도 보인다.
requires: [function, matrix-over-a-ring, function-composition, image-and-preimage, injective-surjective-bijective, set-operations, group-homomorphism, homomorphism-kernel-and-image, field, linear-maps-over-a-field, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Homomorphisms and Isomorphisms 소절: 'Kernel'(def-kernel-mod), source/main.ptx:13990–13997; 'Kernels and Images are Submodules'(prop-kernels-and-images-of-homomorphisms-are-submodule), 13999–14019. 같은 절의 Quotient Modules 소절: 'Module Isomorphism Theorems'(thm-module-isomorphism-thms)의 증명 가운데 Lattice Isomorphism Theorem 부분, 14335–14346. Intro to Groups 장, Group Homomorphisms 절의 Homomorphism? I Barely Know 'em! 소절: 'Injective and Surjective Homomorphisms'(thm-inj-surj-ghom), 2728–2793"
    checked: original
    note: "출처는 R-가군 준동형 φ : M → N 의 핵을 ker(φ) = {m ∈ M : φ(m) = 0_N} 으로 정의하고(13993), 핵과 상이 부분가군이라는 것을 명제로 진술한다(13999–14019). 이 항목의 (1)이다. 그 명제 뒤에는 증명 블록이 없다(13999–14019). 출처는 상을 im(φ) 로 쓰고, 이 항목은 체 위의 선형사상과 같은 기호 Ran φ 를 쓴다. (2)의 역상이 부분가군이라는 것은 출처가 격자 동형 정리의 증명에서 표준 사상 π 와 M/N 의 부분가군 T 에 대해 확인한다(14344–14346: π(rm) = rπ(m) ∈ T). (3)의 단사·전사 판정은 출처가 군 준동형에 대해 진술하는 'Injective and Surjective Homomorphisms' 의 두 항목(2734, 2741)과 같은 내용이고, (8)의 (ii)로 그것과 이어진다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $M'$, $M''$이 [[module|가군]]의 뜻에서 $R$-가군이며, $\varphi : M \to M'$이 [[module-homomorphism|가군 준동형]]의 뜻에서 $R$-준동형이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고 제한한 연산으로 $R$-가군으로 본다. 부분가군의 합 $N + P$와 $rN$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이고, $\operatorname{span}_R$, $Rx$, 유한생성 가군, 순환 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

$\varphi$의 **핵**(kernel)과 **상**(image)을
$$
\begin{aligned}
\operatorname{Ker} \varphi &= \{x \in M : \varphi(x) = 0_{M'}\}, \\
\operatorname{Ran} \varphi &= \{\varphi(x) : x \in M\}
\end{aligned}
$$
로 정한다. $X \subseteq M$이면 $\varphi(X) = \{\varphi(x) : x \in X\}$이고, $Y \subseteq M'$이면 $\varphi^{-1}(Y) = \{x \in M : \varphi(x) \in Y\}$이다. 이 둘은 [[image-and-preimage|상과 역상]]의 것이다. 따라서 $\operatorname{Ran} \varphi = \varphi(M)$이고 $\operatorname{Ker} \varphi = \varphi^{-1}(\{0_{M'}\})$이다.

다음이 성립한다.

1. (핵과 상) $\operatorname{Ker} \varphi$는 $M$의 부분가군이고 $\operatorname{Ran} \varphi$는 $M'$의 부분가군이다.
2. (부분가군의 상과 역상) $N$이 $M$의 부분가군이면 $\varphi(N)$은 $M'$의 부분가군이다. $N'$이 $M'$의 부분가군이면 $\varphi^{-1}(N')$은 $\operatorname{Ker} \varphi$를 포함하는 $M$의 부분가군이다.
3. (값이 같을 조건, 단사와 전사) $x, y \in M$에 대하여 $\varphi(x) = \varphi(y)$인 것은 정확히 $x - y \in \operatorname{Ker} \varphi$일 때이다. $\varphi$가 [[injective-surjective-bijective|단사]]인 것은 정확히 $\operatorname{Ker} \varphi = \{0_M\}$일 때이고, $\varphi : M \to M'$이 전사인 것은 정확히 $\operatorname{Ran} \varphi = M'$일 때이다.
4. (생성원의 상) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $M$의 원소의 열이면
   $$
   \begin{aligned}
   &\varphi\bigl(\operatorname{span}_R(x_1, \dots, x_n)\bigr) \\
   &\quad = \operatorname{span}_R\bigl(\varphi(x_1), \dots, \varphi(x_n)\bigr)
   \end{aligned}
   $$
   이다. 특히 $x \in M$이면 $\varphi(Rx) = R\varphi(x)$이다. 따라서 $x_1, \dots, x_n$이 $M$을 생성하면 $\varphi(x_1), \dots, \varphi(x_n)$은 $\operatorname{Ran} \varphi$를 생성한다. $M$이 유한생성 가군(순환 가군)이면 $\operatorname{Ran} \varphi$도 유한생성 가군(순환 가군)이고, 거기에 더해 $\varphi : M \to M'$이 전사이면 $M'$도 유한생성 가군(순환 가군)이다.
5. (합, 스칼라배, 교집합) $N$, $P$가 $M$의 부분가군이고 $r \in R$이면
   $$
   \begin{aligned}
   \varphi(N + P) &= \varphi(N) + \varphi(P), \\
   \varphi(rN) &= r\varphi(N), \\
   \varphi(N \cap P) &\subseteq \varphi(N) \cap \varphi(P)
   \end{aligned}
   $$
   이고, $\varphi$가 단사이면 셋째 줄은 등호이다. 특히 $\varphi(rM) = r \operatorname{Ran} \varphi$이고, $\varphi : M \to M'$이 전사이면 $\varphi(rM) = rM'$이다. $N'$, $P'$이 $M'$의 부분가군이면 $\varphi^{-1}(N' \cap P') = \varphi^{-1}(N') \cap \varphi^{-1}(P')$이다.
6. (동형사상과 단사 준동형)
   - (i) $\varphi$가 단사이면, 같은 집합 $\varphi$를 함수 $M \to \operatorname{Ran} \varphi$로 선언한 것은 동형사상이다. 따라서 $M \cong \operatorname{Ran} \varphi$이다.
   - (ii) $\varphi$가 동형사상이고 $N$이 $M$의 부분가군이면, 제한 $\varphi|_N$을 함수 $N \to \varphi(N)$으로 선언한 것은 동형사상이다. 따라서 $N \cong \varphi(N)$이다.
   - (iii) $M \cong M'$이면, $M$이 유한생성 가군인 것은 정확히 $M'$이 유한생성 가군일 때이고, $M$이 순환 가군인 것은 정확히 $M'$이 순환 가군일 때이다.
7. (합성과 제한) $\psi : M' \to M''$이 $R$-준동형이면
   $$
   \begin{aligned}
   \operatorname{Ker}(\psi \circ \varphi) &= \varphi^{-1}(\operatorname{Ker} \psi), \\
   \operatorname{Ran}(\psi \circ \varphi) &= \psi(\operatorname{Ran} \varphi)
   \end{aligned}
   $$
   이고, 특히 $\operatorname{Ker} \varphi \subseteq \operatorname{Ker}(\psi \circ \varphi)$이다. $N$이 $M$의 부분가군이면 [[module-homomorphism|가군 준동형]]의 (5)의 (i)의 제한 $\varphi|_N$에 대하여 $\operatorname{Ker}(\varphi|_N) = N \cap \operatorname{Ker} \varphi$이고 $\operatorname{Ran}(\varphi|_N) = \varphi(N)$이다.
8. (일치)
   - (i) (체) $R$가 [[field|체]] $F$이면, 가군 준동형의 (6)으로 $\varphi$를 $F$-선형사상으로 본 [[linear-maps-over-a-field|체 위의 선형사상]]의 $\operatorname{Ker}$와 $\operatorname{Ran}$은 이 항목의 $\operatorname{Ker} \varphi$, $\operatorname{Ran} \varphi$와 같은 집합이다.
   - (ii) (군) $\operatorname{Ker} \varphi$와 $\operatorname{Ran} \varphi$는 $\varphi$를 덧셈군의 군 준동형(가군 준동형의 (1))으로 본 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 $\operatorname{Ker} \varphi$, $\varphi(M)$과 같은 집합이다.
:::

:::english
Let $R$ be a commutative ring with unity, $M$, $M'$, $M''$ $R$-modules in the sense of the entry on modules, and $\varphi : M \to M'$ an $R$-homomorphism in the sense of the entry on module homomorphisms. Submodules are in the sense of the entry on submodules and are regarded as $R$-modules with the restricted operations. The sum $N + P$ of submodules and $rN$ are those of the entry on sums and intersections of submodules, and $\operatorname{span}_R$, $Rx$, finitely generated modules and cyclic modules are those of the entry on generated submodules.

Define the **kernel** and **image** of $\varphi$ by
$$
\begin{aligned}
\operatorname{Ker} \varphi &= \{x \in M : \varphi(x) = 0_{M'}\}, \\
\operatorname{Ran} \varphi &= \{\varphi(x) : x \in M\}.
\end{aligned}
$$
For $X \subseteq M$, $\varphi(X) = \{\varphi(x) : x \in X\}$, and for $Y \subseteq M'$, $\varphi^{-1}(Y) = \{x \in M : \varphi(x) \in Y\}$; these are those of the entry on images and preimages. Hence $\operatorname{Ran} \varphi = \varphi(M)$ and $\operatorname{Ker} \varphi = \varphi^{-1}(\{0_{M'}\})$.

The following hold.

1. (Kernel and image) $\operatorname{Ker} \varphi$ is a submodule of $M$ and $\operatorname{Ran} \varphi$ is a submodule of $M'$.
2. (Images and preimages of submodules) If $N$ is a submodule of $M$, then $\varphi(N)$ is a submodule of $M'$. If $N'$ is a submodule of $M'$, then $\varphi^{-1}(N')$ is a submodule of $M$ containing $\operatorname{Ker} \varphi$.
3. (Equal values, injectivity and surjectivity) For $x, y \in M$, $\varphi(x) = \varphi(y)$ exactly when $x - y \in \operatorname{Ker} \varphi$. $\varphi$ is injective exactly when $\operatorname{Ker} \varphi = \{0_M\}$, and $\varphi : M \to M'$ is surjective exactly when $\operatorname{Ran} \varphi = M'$.
4. (Images of generators) If $n$ is an integer $\ge 0$ and $x_1, \dots, x_n$ is a sequence of elements of $M$, then
   $$
   \begin{aligned}
   &\varphi\bigl(\operatorname{span}_R(x_1, \dots, x_n)\bigr) \\
   &\quad = \operatorname{span}_R\bigl(\varphi(x_1), \dots, \varphi(x_n)\bigr).
   \end{aligned}
   $$
   In particular $\varphi(Rx) = R\varphi(x)$ for $x \in M$. Hence if $x_1, \dots, x_n$ generate $M$, then $\varphi(x_1), \dots, \varphi(x_n)$ generate $\operatorname{Ran} \varphi$. If $M$ is finitely generated (cyclic), then so is $\operatorname{Ran} \varphi$, and if moreover $\varphi : M \to M'$ is surjective, then $M'$ is finitely generated (cyclic).
5. (Sums, scalar multiples, intersections) If $N$, $P$ are submodules of $M$ and $r \in R$, then
   $$
   \begin{aligned}
   \varphi(N + P) &= \varphi(N) + \varphi(P), \\
   \varphi(rN) &= r\varphi(N), \\
   \varphi(N \cap P) &\subseteq \varphi(N) \cap \varphi(P),
   \end{aligned}
   $$
   and if $\varphi$ is injective the third line is an equality. In particular $\varphi(rM) = r \operatorname{Ran} \varphi$, and if $\varphi : M \to M'$ is surjective then $\varphi(rM) = rM'$. If $N'$, $P'$ are submodules of $M'$, then $\varphi^{-1}(N' \cap P') = \varphi^{-1}(N') \cap \varphi^{-1}(P')$.
6. (Isomorphisms and injective homomorphisms)
   - (i) If $\varphi$ is injective, the same set $\varphi$ declared as a function $M \to \operatorname{Ran} \varphi$ is an isomorphism. Hence $M \cong \operatorname{Ran} \varphi$.
   - (ii) If $\varphi$ is an isomorphism and $N$ is a submodule of $M$, the restriction $\varphi|_N$ declared as a function $N \to \varphi(N)$ is an isomorphism. Hence $N \cong \varphi(N)$.
   - (iii) If $M \cong M'$, then $M$ is finitely generated exactly when $M'$ is, and $M$ is cyclic exactly when $M'$ is.
7. (Composition and restriction) If $\psi : M' \to M''$ is an $R$-homomorphism, then
   $$
   \begin{aligned}
   \operatorname{Ker}(\psi \circ \varphi) &= \varphi^{-1}(\operatorname{Ker} \psi), \\
   \operatorname{Ran}(\psi \circ \varphi) &= \psi(\operatorname{Ran} \varphi),
   \end{aligned}
   $$
   and in particular $\operatorname{Ker} \varphi \subseteq \operatorname{Ker}(\psi \circ \varphi)$. If $N$ is a submodule of $M$, then for the restriction $\varphi|_N$ of (5)(i) of the entry on module homomorphisms, $\operatorname{Ker}(\varphi|_N) = N \cap \operatorname{Ker} \varphi$ and $\operatorname{Ran}(\varphi|_N) = \varphi(N)$.
8. (Agreement)
   - (i) (Fields) If $R$ is a field $F$, then the $\operatorname{Ker}$ and $\operatorname{Ran}$ of the entry on linear maps over a field, for $\varphi$ regarded as an $F$-linear map by (6) of the entry on module homomorphisms, are the same sets as $\operatorname{Ker} \varphi$ and $\operatorname{Ran} \varphi$ here.
   - (ii) (Groups) $\operatorname{Ker} \varphi$ and $\operatorname{Ran} \varphi$ are the same sets as $\operatorname{Ker} \varphi$ and $\varphi(M)$ of the entry on kernels and images of homomorphisms, for $\varphi$ regarded as a group homomorphism of the additive groups ((1) of the entry on module homomorphisms).
:::

## 직관

핵은 "$\varphi$가 지워 버리는 것", 상은 "$\varphi$가 닿는 곳"입니다. 둘 다 부분가군이라는 것은, 지워지는 것끼리 더하거나 스칼라배해도 지워지고, 닿는 곳끼리 더하거나 스칼라배해도 닿는 곳에 머문다는 뜻입니다.

(3)은 단사인지 보려면 모든 쌍을 비교할 필요 없이 $0_{M'}$으로 가는 원소만 보면 된다는 것입니다. 두 원소가 같은 곳으로 가면 그 차가 $0_{M'}$으로 가기 때문입니다. (5)의 셋째 줄이 등호가 아니라 포함인 까닭은 아래 반례에 있습니다. 서로 다른 두 부분가군의 원소가 같은 곳으로 가면, 교집합에 들지 않는 원소들의 상이 두 상의 교집합에 들어갈 수 있습니다.

## 증명

:::idea
부분가군 판정법의 조건 (c) "$rx + y$에 닫혀 있다"를 $\varphi$로 옮긴다. $\varphi(rx + y) = r\varphi(x) + \varphi(y)$이므로 정의역 쪽과 공역 쪽의 판정이 서로 넘어간다. 생성원의 상은 일차결합을 $\varphi$에 넣은 식 하나로 끝난다.
:::

:::hint
(2)에서 $\varphi(N)$의 두 원소는 $\varphi(x)$, $\varphi(y)$ ($x, y \in N$) 꼴이고, $r\varphi(x) + \varphi(y) = \varphi(rx + y)$이다.
:::

:::hint
(6)의 (iii)은 (4)를 $\varphi$와 그 역함수에 한 번씩 쓴다.
:::

:::proof
아래에서 부분가군인지는 [[submodule|부분가군]]의 (1)의 판정법 (c) "공집합이 아니고, 모든 $r \in R$와 모든 원소 $x$, $y$에서 $rx + y$가 그 집합에 속한다"로 본다. $\varphi$가 $R$-준동형이므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\varphi(rx + y) = r\varphi(x) + \varphi(y)$이고, 같은 항목의 (1)에 의해 $\varphi(0_M) = 0_{M'}$이다.

**2의 증명.** $N$이 부분가군이면 $0_M \in N$이므로 $0_{M'} = \varphi(0_M) \in \varphi(N)$이고 $\varphi(N) \ne \emptyset$이다. $\varphi(N)$의 두 원소는 $x, y \in N$에 대한 $\varphi(x)$, $\varphi(y)$이고, $r \in R$이면 $rx + y \in N$이므로 $r\varphi(x) + \varphi(y) = \varphi(rx + y) \in \varphi(N)$이다. 따라서 $\varphi(N)$은 부분가군이다.

$N'$이 부분가군이면 $\varphi(0_M) = 0_{M'} \in N'$이므로 $0_M \in \varphi^{-1}(N')$이다. $x, y \in \varphi^{-1}(N')$이고 $r \in R$이면 $\varphi(x), \varphi(y) \in N'$이므로 $\varphi(rx + y) = r\varphi(x) + \varphi(y) \in N'$이고, $rx + y \in \varphi^{-1}(N')$이다. $x \in \operatorname{Ker} \varphi$이면 $\varphi(x) = 0_{M'} \in N'$이므로 $x \in \varphi^{-1}(N')$이다.

**1의 증명.** [[submodule|부분가군]]의 (4)에 의해 $M$과 $\{0_{M'}\}$은 각각 $M$, $M'$의 부분가군이다. (2)에 의해 $\operatorname{Ran} \varphi = \varphi(M)$과 $\operatorname{Ker} \varphi = \varphi^{-1}(\{0_{M'}\})$은 부분가군이다.

**3의 증명.** 가군 준동형의 (1)에 의해 $\varphi(x - y) = \varphi(x) - \varphi(y)$이므로, $\varphi(x) = \varphi(y)$인 것은 정확히 $\varphi(x - y) = 0_{M'}$, 곧 $x - y \in \operatorname{Ker} \varphi$일 때이다. $\operatorname{Ker} \varphi = \{0_M\}$이고 $\varphi(x) = \varphi(y)$이면 $x - y = 0_M$이므로 $x = y$이다. 거꾸로 $\varphi$가 단사이면 $x \in \operatorname{Ker} \varphi$에서 $\varphi(x) = 0_{M'} = \varphi(0_M)$이므로 $x = 0_M$이고, $0_M \in \operatorname{Ker} \varphi$이므로 $\operatorname{Ker} \varphi = \{0_M\}$이다. 전사의 조건은 전사의 정의 그대로이다([[injective-surjective-bijective|단사·전사·전단사]]).

**4의 증명.** $\operatorname{span}_R(x_1, \dots, x_n)$의 원소는 $r_1, \dots, r_n \in R$에 대한 $\sum_{k=1}^{n} r_k x_k$이고, 가군 준동형의 (1)에 의해 그 상은 $\sum_{k=1}^{n} r_k\,\varphi(x_k)$이다. 그런 원소 전체는 정확히 $\operatorname{span}_R(\varphi(x_1), \dots, \varphi(x_n))$이다. $n = 0$이면 두 쪽은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i)에 의해 $\{0_M\}$의 상 $\{0_{M'}\}$과 $\{0_{M'}\}$이다. 같은 항목의 (2)의 (ii)에 의해 $Rx = \operatorname{span}_R(x)$이므로 $\varphi(Rx) = \operatorname{span}_R(\varphi(x)) = R\varphi(x)$이다. $x_1, \dots, x_n$이 $M$을 생성하면 $\operatorname{Ran} \varphi = \varphi(M) = \operatorname{span}_R(\varphi(x_1), \dots, \varphi(x_n))$이다. $M$이 유한생성(순환)이면 그런 열(길이 $1$인 열)이 있으므로 $\operatorname{Ran} \varphi$도 유한생성(순환)이고, $\varphi$가 전사이면 (3)에 의해 $\operatorname{Ran} \varphi = M'$이다.

**5의 증명.** $\varphi(N + P)$의 원소는 $x \in N$, $y \in P$에 대한 $\varphi(x + y) = \varphi(x) + \varphi(y)$이고, $\varphi(N) + \varphi(P)$의 원소도 정확히 이런 꼴이다. $\varphi(rN)$의 원소는 $x \in N$에 대한 $\varphi(rx) = r\varphi(x)$이고, $r\varphi(N)$의 원소도 정확히 이런 꼴이다. $x \in N \cap P$이면 $\varphi(x)$는 $\varphi(N)$과 $\varphi(P)$에 모두 속한다. $\varphi$가 단사이고 $z \in \varphi(N) \cap \varphi(P)$이면 $z = \varphi(x) = \varphi(y)$인 $x \in N$, $y \in P$가 있고, 단사이므로 $x = y \in N \cap P$이며 $z \in \varphi(N \cap P)$이다. $N = M$으로 두면 $\varphi(rM) = r\varphi(M) = r \operatorname{Ran} \varphi$이고, 전사이면 (3)에 의해 이것은 $rM'$이다. 마지막으로 $x \in \varphi^{-1}(N' \cap P')$인 것은 정확히 $\varphi(x) \in N'$이고 $\varphi(x) \in P'$일 때, 곧 $x \in \varphi^{-1}(N') \cap \varphi^{-1}(P')$일 때이다.

**6의 증명.** (i) (1)에 의해 $\operatorname{Ran} \varphi$는 부분가군이고 모든 값이 거기에 속하므로, 가군 준동형의 (5)의 (ii)에 의해 $\varphi : M \to \operatorname{Ran} \varphi$는 $R$-준동형이다. 이 함수는 단사이고, 공역이 $\operatorname{Ran} \varphi$이므로 전사이다.

(ii) 가군 준동형의 (5)의 (i)에 의해 $\varphi|_N : N \to M'$은 $R$-준동형이고, 단사인 $\varphi$의 제한이므로 단사이다. 그 상은 $\varphi(N)$이므로 (i)을 $\varphi|_N$에 쓰면 된다.

(iii) $\varphi : M \to M'$이 동형사상이라 하자. $M$이 유한생성(순환)이면 $\varphi$가 전사이므로 (4)에 의해 $M'$도 유한생성(순환)이다. 가군 준동형의 (4)의 (i)에 의해 $\varphi^{-1} : M' \to M$도 전사인 $R$-준동형이므로, 같은 논법으로 거꾸로도 성립한다.

**7의 증명.** $x \in \operatorname{Ker}(\psi \circ \varphi)$인 것은 정확히 $\psi(\varphi(x)) = 0_{M''}$, 곧 $\varphi(x) \in \operatorname{Ker} \psi$일 때이다. $\operatorname{Ker} \psi$는 (1)에 의해 부분가군이므로 (2)에 의해 $\varphi^{-1}(\operatorname{Ker} \psi) \supseteq \operatorname{Ker} \varphi$이다. $\operatorname{Ran}(\psi \circ \varphi)$의 원소는 $x \in M$에 대한 $\psi(\varphi(x))$이고, $\psi(\operatorname{Ran} \varphi)$의 원소도 정확히 이런 꼴이다([[function-composition|함수의 합성]]). 제한 $\varphi|_N$에 대하여 $x \in \operatorname{Ker}(\varphi|_N)$인 것은 정확히 $x \in N$이고 $\varphi(x) = 0_{M'}$일 때이며, $\operatorname{Ran}(\varphi|_N) = \{\varphi(x) : x \in N\} = \varphi(N)$이다.

**8의 증명.** (i) [[linear-maps-over-a-field|체 위의 선형사상]]의 $\operatorname{Ker}$와 $\operatorname{Ran}$의 정의는 영벡터 $0_W$와 값 $Tv$로 쓴 같은 식이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 영벡터는 영원 $0_{M'}$과 같다. (ii) [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 정의를 [[group-homomorphism|군 준동형]]의 (6)의 덧셈 표기로 읽으면, 항등원 $e'$이 $0_{M'}$이 되어 같은 식이 된다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$에서 $\mathbb{Z}$로 가는 $2a + 4b$]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $(a, b)$를 $2a + 4b$로 보내는 함수 $\varphi : \mathbb{Z}^2 \to \mathbb{Z}$는 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\mathbb{Z}$-준동형이다. $r(a, b) + (c, d)$의 값이 $2(ra + c) + 4(rb + d) = r(2a + 4b) + (2c + 4d)$이기 때문이다. [[matrix-over-a-ring|가환환 위의 행렬]]의 $e_1 = (1, 0)$, $e_2 = (0, 1)$은 $\mathbb{Z}^2$를 생성하고([[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (ii)) 그 상은 $\varphi(e_1) = 2$, $\varphi(e_2) = 4$이므로, (4)에 의해 $\operatorname{Ran} \varphi = \operatorname{span}_{\mathbb{Z}}(2, 4)$이다. 이것은 $2\mathbb{Z}$이다. 모든 값 $2a + 4b$가 짝수이고, $2b' = \varphi(b', 0)$이기 때문이다. 핵은 $2a + 4b = 0$, 곧 $a = -2b$인 $(a, b)$ 전체이므로 $\operatorname{Ker} \varphi = \{(-2b, b) : b \in \mathbb{Z}\} = \mathbb{Z}(-2, 1)$이다. 예컨대 $\varphi(3, 1) = 10 = \varphi(1, 2)$이고, 차 $(2, -1)$은 $(-1)(-2, 1)$이므로 핵에 속한다. 이것이 (3)이다.
:::

:::counterexample[성분의 합으로 본 두 좌표축의 상]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $(a, b)$를 $a + b$로 보내는 $\mathbb{Z}$-준동형 $\sigma : \mathbb{Z}^2 \to \mathbb{Z}$와 두 부분가군 $N = \mathbb{Z}(1, 0)$, $P = \mathbb{Z}(0, 1)$을 보자. $N \cap P = \{(0, 0)\}$이므로 $\sigma(N \cap P) = \{0\}$이다. 한편 $\sigma(a, 0) = a$, $\sigma(0, b) = b$이므로 $\sigma(N) = \sigma(P) = \mathbb{Z}$이고 $\sigma(N) \cap \sigma(P) = \mathbb{Z}$이다. 따라서 (5)의 셋째 줄의 포함은 등호가 아닐 수 있다. $\sigma(1, 0) = \sigma(0, 1)$이므로 $\sigma$는 단사가 아니고, (5)에 의해 단사인 준동형에서는 이런 일이 없다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $n$을 $6n$으로 보내는 $\mathbb{Z}$-준동형의 핵과 상은?]
핵은 $\{0\}$이고 상은 $6\mathbb{Z}$이다. $6n = 0$인 정수는 $0$뿐이고, 값 전체는 $6$의 배수 전체이다. (3)에 의해 이 준동형은 단사이므로 (6)의 (i)에 의해 $\mathbb{Z} \cong 6\mathbb{Z}$이다. 진부분가군이 전체와 동형일 수 있다.
:::

:::check[$R$-준동형 $\varphi : M \to M'$이 전사이고 $M = Rx$이면 $M'$은 무엇으로 생성되는가?]
$\varphi(x)$ 하나로 생성된다. (4)에 의해 $\operatorname{Ran} \varphi = \varphi(Rx) = R\varphi(x)$이고, 전사이므로 (3)에 의해 $\operatorname{Ran} \varphi = M'$이다. 곧 $M' = R\varphi(x)$는 순환 가군이다.
:::
