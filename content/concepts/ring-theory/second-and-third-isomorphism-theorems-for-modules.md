---
title: 가군의 제2·제3 동형 정리
title_en: Second and Third Isomorphism Theorems for Modules
aliases: [가군의 제2 동형 정리, 가군의 제3 동형 정리, second isomorphism theorem for modules, third isomorphism theorem for modules]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 부분가군 N, P 에 대하여 N/(N ∩ P) 와 (N + P)/P 는 x 의 잉여류끼리 짝지어 동형이고(제2 동형 정리), N ⊆ P 이면 (M/N)/(P/N) 과 M/P 는 동형이다(제3 동형 정리). 두 동형사상은 덧셈군에 대한 군의 제2·제3 동형 정리의 것과 같은 함수이다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, second-isomorphism-theorem, third-isomorphism-theorem, quotient-group, module, submodule, sum-and-intersection-of-submodules, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Module Isomorphism Theorems'(thm-module-isomorphism-thms)의 'Second Isomorphism Theorem for Modules'(sit-module)와 'Third Isomorphism Theorem for Modules'(tit-module), source/main.ptx:14245–14259, 그 증명의 Second·Third Isomorphism Theorem 부분 14301–14333"
    checked: original
    note: "출처는 A, B 를 부분가군으로 두고 (A + B)/B ≅ A/(A ∩ B) 와, A ⊆ B 일 때 (M/A)/(B/A) ≅ M/B 를 진술한다(14245–14259). 이 항목의 N, P 는 출처의 A, B 이다. 출처의 증명은 군의 제2 동형 정리(Second Isomorphism Theorem for Groups, 6103)와 군의 경우에서 받은 덧셈군의 동형사상(a + (A ∩ B) 를 a + B 로, (m + A) + B/A 를 m + B 로 보내는 것)이 스칼라배를 보존하는지만 확인한다(14301–14333). 출처는 제3 정리의 군의 경우를 '817' 이라는 다른 강의로 가리킨다(14319, 14322). 이 항목은 동형사상을 가군의 제1 동형 정리로 만들고, (4)에서 군의 제2·제3 동형 정리의 동형사상과 같은 함수임을 보인다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 부분가군은 [[submodule|부분가군]]의 뜻이고 제한한 연산으로 $R$-가군으로 본다. 부분가군의 합 $N + P$와 교집합 $N \cap P$는 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. 몫가군, 잉여류 $x + N$, 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것이고, $R$-준동형, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. 아래에서 $N$과 $P$는 $M$의 부분가군이다.

1. (두 몫가군이 뜻을 갖는다) $N + P$와 $N \cap P$는 $M$의 부분가군이고 $P \subseteq N + P$, $N \cap P \subseteq N$이다. 따라서 $P$는 $R$-가군 $N + P$의 부분가군이고 $N \cap P$는 $R$-가군 $N$의 부분가군이며, 몫가군 $(N + P)/P$와 $N/(N \cap P)$가 있다. $x \in N + P$이면 $R$-가군 $N + P$ 안에서 만든 잉여류 $x + P$는 $M$ 안에서 만든 $x + P$와 같은 집합이다. 또
   $$
   \begin{aligned}
   (N + P)/P &= \pi_P(N) \\
   &= \{x + P : x \in N\}
   \end{aligned}
   $$
   이다. 곧 $(N + P)/P$의 모든 원소는 $N$의 원소를 대표로 갖는다.
2. (제2 동형 정리) 함수 $\sigma : N/(N \cap P) \to (N + P)/P$로서 모든 $x \in N$에서
   $$\sigma\bigl(x + (N \cap P)\bigr) = x + P$$
   인 것이 정확히 하나 있고, $\sigma$는 동형사상이다. 따라서
   $$N/(N \cap P) \cong (N + P)/P$$
   이다. 여기서 $x + (N \cap P)$는 $R$-가군 $N$ 안에서 만든 잉여류이다.
3. (제3 동형 정리) $N \subseteq P$라 하자. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (i)에 의해 $P/N$은 $M/N$의 부분가군 $\pi_N(P)$와 같은 $R$-가군이므로, 몫가군 $(M/N)/(P/N)$이 있다. 그 원소는 $x \in M$에 대한 잉여류 $(x + N) + P/N$이다. 함수 $\tau : (M/N)/(P/N) \to M/P$로서 모든 $x \in M$에서
   $$\tau\bigl((x + N) + P/N\bigr) = x + P$$
   인 것이 정확히 하나 있고, $\tau$는 동형사상이다. 따라서
   $$(M/N)/(P/N) \cong M/P$$
   이다. 또 함수 $M/N \to M/P$로서 모든 $x \in M$에서 $x + N$을 $x + P$로 보내는 것이 정확히 하나 있고, 그것은 전사인 $R$-준동형이며 핵은 $P/N$이다.
4. (군의 경우와의 일치) $M$의 덧셈군 $(M, +)$에서 $N$, $P$는 정규부분군이다. (2)의 $\sigma$는 [[second-isomorphism-theorem|제2 동형 정리]]의 (2)를 덧셈 표기로 읽고 $H = N$, 정규부분군 $P$에 쓴 $\sigma$와 같은 함수이고, $N \subseteq P$일 때 (3)의 $\tau$는 [[third-isomorphism-theorem|제3 동형 정리]]의 (2)를 정규부분군 $N \subseteq P$에 쓴 $\tau$와 같은 함수이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ an $R$-module in the sense of the entry on modules. Submodules are those of the entry on submodules, regarded as $R$-modules with the restricted operations. The sum $N + P$ and the intersection $N \cap P$ are those of the entry on sums and intersections of submodules. Quotient modules, cosets $x + N$ and canonical homomorphisms $\pi_N$ are those of the entry on quotient modules; $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms. Below, $N$ and $P$ are submodules of $M$.

1. (Both quotient modules make sense) $N + P$ and $N \cap P$ are submodules of $M$ with $P \subseteq N + P$ and $N \cap P \subseteq N$. Hence $P$ is a submodule of the $R$-module $N + P$ and $N \cap P$ is a submodule of the $R$-module $N$, and the quotient modules $(N + P)/P$ and $N/(N \cap P)$ exist. For $x \in N + P$, the coset $x + P$ formed in the $R$-module $N + P$ is the same set as $x + P$ formed in $M$. Moreover $(N + P)/P = \pi_P(N) = \{x + P : x \in N\}$; that is, every element of $(N + P)/P$ has a representative in $N$.
2. (Second isomorphism theorem) There is exactly one function $\sigma : N/(N \cap P) \to (N + P)/P$ with $\sigma\bigl(x + (N \cap P)\bigr) = x + P$ for all $x \in N$, and $\sigma$ is an isomorphism. Hence $N/(N \cap P) \cong (N + P)/P$. Here $x + (N \cap P)$ is the coset formed in the $R$-module $N$.
3. (Third isomorphism theorem) Let $N \subseteq P$. By (5)(i) of the entry on the first isomorphism theorem for modules, $P/N$ is the same $R$-module as the submodule $\pi_N(P)$ of $M/N$, so the quotient module $(M/N)/(P/N)$ exists; its elements are the cosets $(x + N) + P/N$ for $x \in M$. There is exactly one function $\tau : (M/N)/(P/N) \to M/P$ with $\tau\bigl((x + N) + P/N\bigr) = x + P$ for all $x \in M$, and $\tau$ is an isomorphism. Hence $(M/N)/(P/N) \cong M/P$. Also, there is exactly one function $M/N \to M/P$ sending $x + N$ to $x + P$ for all $x \in M$; it is a surjective $R$-homomorphism with kernel $P/N$.
4. (Agreement with groups) In the additive group $(M, +)$, $N$ and $P$ are normal subgroups. The $\sigma$ of (2) is the same function as the $\sigma$ of (2) of the entry on the second isomorphism theorem, read additively with $H = N$ and normal subgroup $P$; when $N \subseteq P$, the $\tau$ of (3) is the same function as the $\tau$ of (2) of the entry on the third isomorphism theorem for the normal subgroups $N \subseteq P$.
:::

## 직관

제2 동형 정리는 "$N$을 $P$로 나눈 것"을 두 가지로 읽습니다. $P$가 $N$에 포함되지 않을 수 있으므로 $N/P$라고 쓸 수는 없습니다. 하나는 $N$과 $P$를 함께 담는 가장 작은 부분가군 $N + P$를 $P$로 나누는 것이고, 다른 하나는 $N$ 안에 들어 있는 $P$의 몫, 곧 $N \cap P$로 $N$을 나누는 것입니다. 정리는 이 둘이 같은 구조라고 말합니다. $N + P$의 원소 $x + y$($x \in N$, $y \in P$)는 $P$로 나누면 $x$와 같은 잉여류에 있으므로 $N$의 원소만 보아도 되고, $N$의 두 원소가 $P$로 나눈 몫에서 같아지는 것은 그 차가 $P$에 있을 때, 곧 차가 $N \cap P$에 있을 때이기 때문입니다.

제3 동형 정리는 두 번 나누는 것이 한 번에 나누는 것과 같다는 것입니다. $M$을 먼저 작은 $N$으로 나누고, 그 몫을 다시 $P$의 몫 $P/N$으로 나누면, $P$로 단번에 나눈 것과 같습니다. 분수의 약분 $(a/n)/(p/n) = a/p$처럼 보이지만, 여기서는 그런 식이 아니라 잉여류를 대표끼리 짝짓는 함수가 동형사상이라는 진술입니다.

## 증명

:::idea
두 정리 모두 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에서 나온다. 제2 정리에는 $N$에서 $(N + P)/P$로 가는 "잉여류를 잡는" 준동형을, 제3 정리에는 $M/N$에서 $M/P$로 가는 "더 큰 부분가군으로 다시 나누는" 준동형을 쓴다. 남는 일은 두 준동형이 전사이고 핵이 무엇인지 보는 것이다.
:::

:::hint
제2 정리의 준동형은 $N + P$의 표준 준동형을 $N$으로 제한한 것이다. 그 핵은 $N \cap P$이다.
:::

:::hint
제3 정리의 준동형은 제1 동형 정리의 (1)을 $\pi_P : M \to M/P$와 $N \subseteq P = \operatorname{Ker} \pi_P$에 쓴 것이다.
:::

:::proof
**1의 증명.** [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (i), (ii)에 의해 $N \cap P$와 $N + P$는 부분가군이고 $N \cap P \subseteq N$, $P \subseteq N + P$이다. [[submodule|부분가군]]의 (5)에 의해 $P$는 $R$-가군 $N + P$의 부분가군이고 $N \cap P$는 $R$-가군 $N$의 부분가군이므로 두 몫가군이 있다. [[quotient-module|몫가군]]의 (8)을 $N + P$와 그것에 포함된 $P$에 쓰면, $x \in N + P$에 대해 $R$-가군 $N + P$ 안에서 만든 $x + P$는 $M$ 안에서 만든 잉여류와 같은 집합이다. 따라서 $(N + P)/P = \{x + P : x \in N + P\} = \pi_P(N + P)$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (ii)를 나누는 부분가군 $P$와 부분가군 $N$에 쓰면 $\pi_P(N) = \pi_P(N + P)$이다.

**2의 증명.** $\rho : N + P \to (N + P)/P$를 $R$-가군 $N + P$의 표준 준동형이라 하자. 몫가군의 (3)에 의해 $\rho$는 핵이 $P$인 $R$-준동형이고, (1)에 의해 모든 $z \in N + P$에서 $\rho(z) = z + P$이다. [[module-homomorphism|가군 준동형]]의 (5)의 (i)에 의해 제한 $\rho|_N : N \to (N + P)/P$는 $R$-준동형이고 모든 $x \in N$에서 $\rho|_N(x) = x + P$이다. (1)에 의해 $(N + P)/P$의 모든 원소는 어떤 $x \in N$에 대한 $x + P$이므로 $\rho|_N$은 전사이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (7)에 의해
$$\operatorname{Ker}(\rho|_N) = N \cap \operatorname{Ker} \rho = N \cap P$$
이다. 가군의 제1 동형 정리의 (3)을 $\rho|_N$에 쓰면, 함수 $\sigma : N/(N \cap P) \to (N + P)/P$로서 모든 $x \in N$에서 $\sigma(x + (N \cap P)) = \rho|_N(x) = x + P$인 것이 정확히 하나 있고 그것은 동형사상이다.

**3의 증명.** 몫가군의 (3)에 의해 $\pi_P : M \to M/P$는 전사인 $R$-준동형이고 $\operatorname{Ker} \pi_P = P \supseteq N$이다. 가군의 제1 동형 정리의 (1)을 $\pi_P$와 $N$에 쓰면, 함수 $\kappa : M/N \to M/P$로서 모든 $x$에서 $\kappa(x + N) = \pi_P(x) = x + P$인 것이 정확히 하나 있고, $\kappa$는 $R$-준동형이며 $\operatorname{Ran} \kappa = \operatorname{Ran} \pi_P = M/P$, $\operatorname{Ker} \kappa = \pi_N(\operatorname{Ker} \pi_P) = \pi_N(P)$이다. 가군의 제1 동형 정리의 (5)의 (i)에 의해 $\pi_N(P)$는 $R$-가군 $P/N$과 같다. 따라서 $\kappa$는 전사이고 핵이 $P/N$이다.

가군의 제1 동형 정리의 (3)을 $\kappa$에 쓰면, 함수 $\tau : (M/N)/(P/N) \to M/P$로서 $M/N$의 모든 원소 $z$에서 $\tau(z + P/N) = \kappa(z)$인 것이 정확히 하나 있고 그것은 동형사상이다. $M/N$의 원소는 모두 $x \in M$에 대한 $x + N$ 꼴이므로, 이 조건은 모든 $x \in M$에서 $\tau((x + N) + P/N) = \kappa(x + N) = x + P$라는 것과 같다.

**4의 증명.** $(M, +)$는 아벨군이므로 그 부분군 $N$, $P$는 정규부분군이다. 덧셈 표기로 $NP$는 $N + P$이고, 군 $H = N$ 안에서 만든 잉여류 $x + (N \cap P)$는 (1)의 몫가군 $N/(N \cap P)$의 원소와 같다. [[second-isomorphism-theorem|제2 동형 정리]]의 (2)의 $\sigma$는 정의역과 공역이 (2)의 $\sigma$와 같은 집합이고, 모든 $x \in N$에서 값이 $x + P$이므로 (2)의 $\sigma$와 같은 함수이다. 마찬가지로 [[third-isomorphism-theorem|제3 동형 정리]]의 (2)의 $\tau$는 (3)의 $\tau$와 정의역·공역이 같고, 모든 $x \in M$에서 $(x + N) + P/N$을 $x + P$로 보내므로 같은 함수이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$의 부분가군 $4\mathbb{Z}$와 $6\mathbb{Z}$]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $N = 4\mathbb{Z}$, $P = 6\mathbb{Z}$라 하자. $4u + 6v$ 꼴의 정수는 모두 짝수이고 $2 = 4 \cdot (-1) + 6 \cdot 1$이므로 $N + P = 2\mathbb{Z}$이다. $12$의 배수는 $4$와 $6$의 배수이고, 거꾸로 $k = 4a = 6b$이면 $k = 3k - 2k = 12a - 12b = 12(a - b)$이므로 $N \cap P = 12\mathbb{Z}$이다. (2)에 의해
$$4\mathbb{Z}/12\mathbb{Z} \cong 2\mathbb{Z}/6\mathbb{Z}$$
이고, 동형사상은 $4k + 12\mathbb{Z}$를 $4k + 6\mathbb{Z}$로 보낸다. 왼쪽의 원소는 $12\mathbb{Z}$, $4 + 12\mathbb{Z}$, $8 + 12\mathbb{Z}$의 셋이고, 이것들은 차례로 $6\mathbb{Z}$, $4 + 6\mathbb{Z}$, $8 + 6\mathbb{Z} = 2 + 6\mathbb{Z}$로 간다. 오른쪽의 세 원소가 한 번씩 나온다.
:::

:::example[$\mathbb{Z}/12\mathbb{Z}$를 다시 $4\mathbb{Z}/12\mathbb{Z}$로 나눈 몫]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $N = 12\mathbb{Z} \subseteq P = 4\mathbb{Z}$이다. (3)에 의해
$$(\mathbb{Z}/12\mathbb{Z})/(4\mathbb{Z}/12\mathbb{Z}) \cong \mathbb{Z}/4\mathbb{Z}$$
이다. $\mathbb{Z}/12\mathbb{Z}$의 열두 원소 $k + 12\mathbb{Z}$($0 \le k \le 11$)는 $4\mathbb{Z}/12\mathbb{Z} = \{12\mathbb{Z}, 4 + 12\mathbb{Z}, 8 + 12\mathbb{Z}\}$의 잉여류로 세 개씩 묶여 네 묶음이 되고, $k$와 $k'$이 같은 묶음에 드는 것은 정확히 $k - k' \in 4\mathbb{Z}$일 때이다. 예컨대 $1 + 12\mathbb{Z}$, $5 + 12\mathbb{Z}$, $9 + 12\mathbb{Z}$가 한 묶음이고, $\tau$는 이 묶음을 $1 + 4\mathbb{Z}$로 보낸다.
:::

:::counterexample[$\mathbb{Z}$의 부분가군 $2\mathbb{Z}$와 $3\mathbb{Z}$]
제2 동형 정리에서 $N \cap P$로 나누는 것을 빼고 "$(N + P)/P$는 $N$과 동형"이라고 할 수는 없다. $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $N = 2\mathbb{Z}$, $P = 3\mathbb{Z}$이면 $1 = 2 \cdot 2 + 3 \cdot (-1)$이므로 $N + P = \mathbb{Z}$이고, $(N + P)/P = \mathbb{Z}/3\mathbb{Z}$는 원소가 셋이다. 한편 $N = 2\mathbb{Z}$는 무한집합이므로 둘 사이에는 전단사가 없다. (2)가 주는 것은 $N \cap P = 6\mathbb{Z}$로 나눈 $2\mathbb{Z}/6\mathbb{Z}$이고, 이것은 원소가 셋 $6\mathbb{Z}$, $2 + 6\mathbb{Z}$, $4 + 6\mathbb{Z}$이다.
:::

## 확인 질문

:::check[$N \cap P = \{0_M\}$이면 (2)는 무엇을 말하는가?]
$N \cong (N + P)/P$이다. [[quotient-module|몫가군]]의 (5)에 의해 $\pi_{\{0_M\}} : N \to N/\{0_M\}$은 동형사상이므로, (2)의 $\sigma$와 합성하면 $x$를 $x + P$로 보내는 함수 $N \to (N + P)/P$가 동형사상이다. 곧 $P$와 겹치지 않는 부분가군 $N$은 $P$로 나눈 몫 안에 그대로 들어간다.
:::

:::check[(3)에서 $P = M$으로 두면 무엇을 말하는가?]
$(M/N)/(M/N) \cong M/M$이다. 가군의 제1 동형 정리의 (5)의 (i)에 의해 $M/N$은 $\pi_N(M) = M/N$ 자신이고, 두 쪽 모두 [[quotient-module|몫가군]]의 (5)에 의해 원소가 하나인 영가군이다.
:::
