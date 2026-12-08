---
title: 가군의 제1 동형 정리
title_en: First Isomorphism Theorem for Modules
aliases: [가군의 제1 동형 정리, 몫가군의 보편 성질, 몫가군을 거치는 준동형, 몫가군 사이의 유도된 준동형, first isomorphism theorem for modules, universal property of quotient modules]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-준동형 φ 가 부분가군 N 을 영원으로 보내면 φ 는 몫가군 M/N 을 거쳐 가는 준동형을 하나뿐으로 유도하고, 특히 M/Ker φ 는 상과 동형이다. 두 몫가군 사이의 유도된 준동형과 그것이 동형사상이 될 조건, 그리고 부분가군의 상 π_N(P) 가 몫가군 (P + N)/N 이라는 것도 보인다.
requires: [set, subset, function, function-composition, image-and-preimage, injective-surjective-bijective, matrix-over-a-ring, integers-modulo-n, group-homomorphism, homomorphism-kernel-and-image, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, first-isomorphism-theorem, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Module Isomorphism Theorems'(thm-module-isomorphism-thms)의 'UMP for Quotient Modules'(ump-quotient-module)와 'First Isomorphism Theorem for Modules'(fit-module), source/main.ptx:14222–14244, 그 증명의 UMP 와 First Isomorphism Theorem 부분 14279–14299. Ideals and Quotient Rings 장, Ideals 절의 Generated Ideals 소절: 'Generated Ideals and ℤ'(exe-generated-ideals-and-z), 11829–11849. Qualifying Exams 부록, January 2016 절: 'Problem 9 (*)', 30031–30063"
    checked: original
    note: "출처는 (1)의 (i), (ii)와 (2)를 한 정리의 두 부분으로 진술하고(14227–14243), 증명에서 군의 경우(UMP for Quotient Groups, 5871, First Isomorphism Theorem for Groups, 5959)에서 덧셈군의 준동형을 받아 스칼라배를 보존하는지만 확인한다(14279–14299). 이 항목의 증명도 같은 길이다. 출처의 UMP 진술은 가정을 'If f(M) = 0 (i.e., if N ⊆ ker(f))' 로 쓰는데(14230), 괄호 안의 N ⊆ ker(f) 가 뜻하는 것은 f(N) = 0 이다. 출처의 증명은 UMP 를 'part (0)' 이라 부른다(14297). (1)의 (iii)의 핵은 출처의 군의 UMP 의 셋째 항목 ker(φ̄) = ker(φ)/N 과 같은 내용이다(5871–5900). (2)의 동형사상은 출처의 것처럼 m + ker(φ) 를 φ(m) 으로 보낸다(14240). (5)의 (i)은 출처가 제3 동형 정리의 증명에서 B/A 가 M/A 의 부분가군이라는 것을 보이는 부분(14319–14321)과 같은 내용이다. 출처의 자격시험 문제 January 2016 'Problem 9 (*)' 의 (a)는 아이디얼 I 와 준동형 f : M → N 에서 f̄ ∘ p = q ∘ f 인 준동형 f̄ : M/IM → N/IN 이 하나뿐임을 보이라고 한다(30040). (4)의 (i)을 N = IM, N′ = IN 에 쓴 것과 같은 결론이다. 예 '$4\\mathbb{Z}$를 $\\mathbb{Z}/6\\mathbb{Z}$로 보낸 상' 의 4ℤ + 6ℤ = 2ℤ 는 출처 'Generated Ideals and ℤ' 가 ℤ 에서 ⟨2, 4⟩ = 2ℤ 를 적고 2 = gcd(2, 4) 라고 덧붙이는 것(11842–11844)과 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $M'$이 [[module|가군]]의 뜻에서 $R$-가군이며, $\varphi : M \to M'$이 [[module-homomorphism|가군 준동형]]의 뜻에서 $R$-준동형이라 하자. 동형사상과 $\cong$은 가군 준동형의 것이다. $\operatorname{Ker}$, $\operatorname{Ran}$, 부분집합의 상 $\varphi(X)$와 역상 $\varphi^{-1}(Y)$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이고, 부분가군은 [[submodule|부분가군]]의 뜻이며 제한한 연산으로 $R$-가군으로 본다. 부분가군의 합 $P + N$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. $N$이 $M$의 부분가군이면 몫가군 $M/N$, 그 원소 $x + N$, 표준 준동형 $\pi_N : M \to M/N$은 [[quotient-module|몫가군]]의 것이다.

1. (몫가군을 거치는 준동형) $N$이 $M$의 부분가군이고 $N \subseteq \operatorname{Ker} \varphi$라 하자.
   - (i) 함수 $\psi : M/N \to M'$으로서 모든 $x \in M$에서
     $$\psi(x + N) = \varphi(x)$$
     인 것이 정확히 하나 있다. $\psi$는 $R$-준동형이고 $\psi \circ \pi_N = \varphi$이다. 이 $\psi$를 $\varphi$가 $M/N$에 **유도하는 준동형**(induced homomorphism)이라 한다.
   - (ii) (유일성) $R$-준동형 $\chi : M/N \to M'$이 $\chi \circ \pi_N = \varphi$를 만족하면 $\chi = \psi$이다.
   - (iii) (상과 핵) $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$이고 $\operatorname{Ker} \psi = \pi_N(\operatorname{Ker} \varphi)$이다. $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = N$일 때이다.
   - (iv) (가정이 필요하다) 이 번호는 $N \subseteq \operatorname{Ker} \varphi$를 가정하지 않는다. $N$이 $M$의 부분가군이고, 함수 $\chi : M/N \to M'$으로서 모든 $x \in M$에서 $\chi(x + N) = \varphi(x)$인 것이 있으면 $N \subseteq \operatorname{Ker} \varphi$이다.
2. (제1 동형 정리) $K = \operatorname{Ker} \varphi$라 하자. 핵과 상의 (1)에 의해 $K$는 $M$의 부분가군이고 $\operatorname{Ran} \varphi$는 $M'$의 부분가군이다. 함수 $\eta : M/K \to \operatorname{Ran} \varphi$로서 모든 $x \in M$에서
   $$\eta(x + K) = \varphi(x)$$
   인 것이 정확히 하나 있고, $\eta$는 $R$-가군 $M/K$에서 $R$-가군 $\operatorname{Ran} \varphi$로의 동형사상이다. 따라서 $M/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi$이다.
3. (전사인 경우) $\varphi : M \to M'$이 전사이면 $\operatorname{Ran} \varphi = M'$이고, $\eta$는 $M/\operatorname{Ker} \varphi$에서 $M'$으로의 동형사상이다. 따라서 $M/\operatorname{Ker} \varphi \cong M'$이다.
4. (두 몫가군 사이의 준동형) $N$이 $M$의 부분가군이고 $N'$이 $M'$의 부분가군이며 $\varphi(N) \subseteq N'$이라 하자.
   - (i) 함수 $\theta : M/N \to M'/N'$으로서 모든 $x \in M$에서
     $$\theta(x + N) = \varphi(x) + N'$$
     인 것이 정확히 하나 있다. $\theta$는 $R$-준동형이고 $\theta \circ \pi_N = \pi_{N'} \circ \varphi$이며 $\operatorname{Ker} \theta = \pi_N\bigl(\varphi^{-1}(N')\bigr)$이다. $\varphi : M \to M'$이 전사이면 $\theta$도 전사이다.
   - (ii) $\varphi$가 동형사상이고 $\varphi(N) = N'$이면 $\theta$는 동형사상이다. 따라서 $M/N \cong M'/N'$이다.
5. (부분가군의 상과 몫) $N$과 $P$가 $M$의 부분가군이라 하자.
   - (i) $N \subseteq P$이면, $R$-가군 $P$를 그 부분가군 $N$으로 나눈 몫가군 $P/N$([[quotient-module|몫가군]]의 (8))은 집합으로 $\pi_N(P) = \{x + N : x \in P\}$와 같다. $\pi_N(P)$는 $M/N$의 부분가군이고, $R$-가군 $P/N$은 $M/N$의 부분가군 $\pi_N(P)$에 제한한 연산을 준 $R$-가군과 같다.
   - (ii) 일반적으로 $P + N$은 $N$을 포함하는 $M$의 부분가군이고
     $$
     \begin{aligned}
     \pi_N(P) &= \pi_N(P + N) \\
     &= (P + N)/N
     \end{aligned}
     $$
     이다. 오른쪽은 (i)을 $P + N$에 쓴 몫가군이다.
6. (군의 경우와의 일치) $\varphi$를 덧셈군의 [[group-homomorphism|군 준동형]](가군 준동형의 (1))으로 보면, (1)의 $\psi$는 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)이 덧셈군 $(M, +)$의 정규부분군 $N$에 대해 주는 유도된 준동형과 같은 함수이고, (2)의 $\eta$는 [[first-isomorphism-theorem|제1 동형 정리]]의 (1)의 $\eta$와 같은 함수이다.
:::

:::english
Let $R$ be a commutative ring with identity, let $M$, $M'$ be $R$-modules in the sense of the entry on modules, and let $\varphi : M \to M'$ be an $R$-homomorphism in the sense of the entry on module homomorphisms. Isomorphisms and $\cong$ are those of that entry. $\operatorname{Ker}$, $\operatorname{Ran}$, the image $\varphi(X)$ and the preimage $\varphi^{-1}(Y)$ are those of the entry on kernels and images of module homomorphisms; submodules are those of the entry on submodules, regarded as $R$-modules with the restricted operations. The sum $P + N$ is that of the entry on sums and intersections of submodules. If $N$ is a submodule of $M$, the quotient module $M/N$, its elements $x + N$, and the canonical homomorphism $\pi_N : M \to M/N$ are those of the entry on quotient modules.

1. (Homomorphisms through a quotient module) Let $N$ be a submodule of $M$ with $N \subseteq \operatorname{Ker} \varphi$.
   - (i) There is exactly one function $\psi : M/N \to M'$ with $\psi(x + N) = \varphi(x)$ for all $x \in M$. It is an $R$-homomorphism and $\psi \circ \pi_N = \varphi$. It is called the **homomorphism induced** by $\varphi$ on $M/N$.
   - (ii) (Uniqueness) If an $R$-homomorphism $\chi : M/N \to M'$ satisfies $\chi \circ \pi_N = \varphi$, then $\chi = \psi$.
   - (iii) (Image and kernel) $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$ and $\operatorname{Ker} \psi = \pi_N(\operatorname{Ker} \varphi)$. $\psi$ is injective exactly when $\operatorname{Ker} \varphi = N$.
   - (iv) (The hypothesis is needed) This item does not assume $N \subseteq \operatorname{Ker} \varphi$. If $N$ is a submodule of $M$ and there is a function $\chi : M/N \to M'$ with $\chi(x + N) = \varphi(x)$ for all $x \in M$, then $N \subseteq \operatorname{Ker} \varphi$.
2. (First isomorphism theorem) Let $K = \operatorname{Ker} \varphi$; by (1) of the entry on kernels and images, $K$ is a submodule of $M$ and $\operatorname{Ran} \varphi$ is a submodule of $M'$. There is exactly one function $\eta : M/K \to \operatorname{Ran} \varphi$ with $\eta(x + K) = \varphi(x)$ for all $x \in M$, and $\eta$ is an isomorphism of $R$-modules. Hence $M/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi$.
3. (The surjective case) If $\varphi : M \to M'$ is surjective, then $\operatorname{Ran} \varphi = M'$ and $\eta$ is an isomorphism from $M/\operatorname{Ker} \varphi$ to $M'$. Hence $M/\operatorname{Ker} \varphi \cong M'$.
4. (Homomorphisms between two quotient modules) Let $N$ be a submodule of $M$, $N'$ a submodule of $M'$, and $\varphi(N) \subseteq N'$.
   - (i) There is exactly one function $\theta : M/N \to M'/N'$ with $\theta(x + N) = \varphi(x) + N'$ for all $x \in M$. It is an $R$-homomorphism, $\theta \circ \pi_N = \pi_{N'} \circ \varphi$, and $\operatorname{Ker} \theta = \pi_N\bigl(\varphi^{-1}(N')\bigr)$. If $\varphi : M \to M'$ is surjective, so is $\theta$.
   - (ii) If $\varphi$ is an isomorphism and $\varphi(N) = N'$, then $\theta$ is an isomorphism. Hence $M/N \cong M'/N'$.
5. (Images of submodules and quotients) Let $N$ and $P$ be submodules of $M$.
   - (i) If $N \subseteq P$, the quotient module $P/N$ of the $R$-module $P$ by its submodule $N$ ((8) of the entry on quotient modules) equals, as a set, $\pi_N(P) = \{x + N : x \in P\}$. $\pi_N(P)$ is a submodule of $M/N$, and the $R$-module $P/N$ is the submodule $\pi_N(P)$ of $M/N$ with the restricted operations.
   - (ii) In general, $P + N$ is a submodule of $M$ containing $N$, and $\pi_N(P) = \pi_N(P + N) = (P + N)/N$, where the right side is the quotient module of (i) for $P + N$.
6. (Agreement with groups) Regarding $\varphi$ as a group homomorphism of the additive groups ((1) of the entry on module homomorphisms), $\psi$ of (1) is the same function as the induced homomorphism given by (1) of the entry on homomorphisms through a quotient for the normal subgroup $N$ of $(M, +)$, and $\eta$ of (2) is the same function as $\eta$ of (1) of the entry on the first isomorphism theorem.
:::

## 직관

몫가군 $M/N$으로 가는 표준 준동형 $\pi_N$은 $N$의 원소를 모두 영원으로 보냅니다. 그래서 $M$에서 나가는 준동형 $\varphi$가 $M/N$을 거쳐 갈 수 있으려면 $\varphi$도 $N$을 영원으로 보내야 합니다. (1)은 그것이면 충분하다는 것입니다. $x + N = y + N$이면 $x - y \in N \subseteq \operatorname{Ker} \varphi$이므로 $\varphi(x) = \varphi(y)$가 되어, 잉여류의 어느 대표를 골라도 값이 같기 때문입니다. (1)의 (iv)는 그 반대 방향입니다. $N$의 원소 $y$는 $0_M$과 같은 잉여류 $N$에 있으므로, 대표에 무관한 값이 있으려면 $\varphi(y) = \varphi(0_M) = 0_{M'}$이어야 합니다.

제1 동형 정리 (2)는 $N$을 가장 크게, 곧 핵 전체로 잡은 경우입니다. 그때 유도된 준동형은 핵이 영부분가군이 되어 단사이므로, $\varphi$가 지우는 것을 모두 지운 몫이 $\varphi$의 상과 똑같은 구조를 갖습니다. 덧셈군의 동형은 군의 제1 동형 정리가 이미 주고, 가군에서 새로 볼 것은 그 동형사상이 스칼라배를 보존한다는 것 하나입니다. 대표 $x$에 $r$를 곱한 $rx$가 잉여류 $r(x + N)$의 대표이기 때문에 그것은 정의를 펼치면 바로 나옵니다.

(4)는 정의역과 공역을 함께 나누는 경우입니다. $\varphi$가 $N$을 $N'$ 안으로 보내면, $N$만큼 차이 나는 두 원소는 $N'$만큼 차이 나는 두 원소로 가므로 몫끼리의 준동형이 생깁니다. (5)의 (ii)는 $P$가 $N$을 포함하지 않아도 $P$의 상이 몫가군으로 쓰인다는 것입니다. $P$의 원소에 $N$의 원소를 더해도 잉여류가 바뀌지 않으므로, $P$ 대신 $P + N$을 넣어도 상은 같습니다.

## 증명

:::idea
덧셈군의 준동형은 군의 정리([[homomorphism-through-a-quotient|몫군을 거치는 준동형]], [[first-isomorphism-theorem|제1 동형 정리]])에서 받고, 스칼라배는 $r(x + N) = rx + N$과 $\varphi(rx) = r\varphi(x)$로 확인한다. (4)는 (1)을 합성 $\pi_{N'} \circ \varphi$에 쓴다.
:::

:::hint
(1)의 (i)에서 $\psi(r(x + N))$을 계산할 때, $r(x + N)$은 몫가군의 정의에 의해 잉여류 $rx + N$이다.
:::

:::hint
(4)의 (ii)에서 $\varphi^{-1}(N') = N$을 보인다. $\varphi(x) \in N' = \varphi(N)$이면 $\varphi(x) = \varphi(y)$인 $y \in N$이 있다.
:::

:::proof
덧셈군 $(M, +)$는 아벨군이고 $M$의 부분가군 $N$은 그 부분군이므로 정규부분군이다. [[quotient-module|몫가군]]의 정의에 의해 몫가군 $M/N$의 덧셈군은 [[quotient-group|몫군]]의 (6)의 덧셈 표기로 쓴 몫군 $M/N$이고, $\pi_N$은 [[canonical-homomorphism|표준 준동형]]의 $\pi$와 같은 함수이다. [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\varphi$는 덧셈군의 군 준동형이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (8)의 (ii)에 의해 그 군 준동형의 핵과 상은 $\operatorname{Ker} \varphi$, $\operatorname{Ran} \varphi$와 같은 집합이다. 아래에서 군의 항목은 이 덧셈 표기로 읽는다.

**1의 증명.** (i) $N \subseteq \operatorname{Ker} \varphi$이므로 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 함수 $\psi : M/N \to M'$으로서 모든 $x \in M$에서 $\psi(x + N) = \varphi(x)$인 것이 정확히 하나 있고, $\psi$는 덧셈군의 군 준동형이며 $\psi \circ \pi_N = \varphi$이다. 남은 것은 스칼라배이다. $r \in R$이고 $x \in M$이면 몫가군의 정의에 의해 $r(x + N) = rx + N$이므로
$$
\begin{aligned}
\psi\bigl(r(x + N)\bigr) &= \psi(rx + N) \\
&= \varphi(rx) = r\varphi(x) \\
&= r\psi(x + N)
\end{aligned}
$$
이다. 셋째 등호는 $\varphi$가 $R$-준동형이기 때문이다. $M/N$의 모든 원소는 어떤 $x \in M$에 대한 $x + N$이므로 $\psi$는 $R$-준동형이다.

(ii) $\chi \circ \pi_N = \varphi$이면 모든 $x \in M$에서 $\chi(x + N) = \chi(\pi_N(x)) = \varphi(x)$이다. 곧 $\chi$는 (i)의 성질을 갖는 함수이므로 (i)의 유일성에 의해 $\chi = \psi$이다.

(iii) 몫군을 거치는 준동형의 (2)에 의해 $\psi$의 상은 $\varphi$의 상과 같고, $\psi$의 핵은 $\pi_N(\operatorname{Ker} \varphi)$이며, $\psi$가 단사인 것은 정확히 $\operatorname{Ker} \varphi = N$일 때이다. 핵과 상의 (8)의 (ii)에 의해 $\psi$, $\varphi$의 군의 핵과 상은 $\operatorname{Ker}$, $\operatorname{Ran}$과 같은 집합이다.

(iv) 몫군을 거치는 준동형의 (3)이다. 직접 보면, $y \in N$이면 [[quotient-module|몫가군]]의 (2)에 의해 $y + N = N = 0_M + N$이므로 $\varphi(y) = \chi(y + N) = \chi(0_M + N) = \varphi(0_M) = 0_{M'}$이다.

**2의 증명.** (1)을 $N = K$로 쓰면, $\psi : M/K \to M'$은 모든 $x$에서 $\psi(x + K) = \varphi(x)$인 $R$-준동형이고, (1)의 (iii)에 의해 단사이며 $\operatorname{Ran} \psi = \operatorname{Ran} \varphi$이다. $\psi$의 값은 모두 부분가군 $\operatorname{Ran} \varphi$에 속하므로 가군 준동형의 (5)의 (ii)에 의해 같은 집합 $\psi$를 함수 $\eta : M/K \to \operatorname{Ran} \varphi$로 선언한 것은 $R$-준동형이다. $\eta$는 단사이고, 공역이 상과 같으므로 전사이다. 따라서 $\eta$는 동형사상이다. 모든 $x$에서 $\eta(x + K) = \varphi(x)$인 함수 $M/K \to \operatorname{Ran} \varphi$가 둘이면, $M/K$의 모든 원소가 $x + K$ 꼴이므로 두 함수는 모든 원소에서 값이 같고 같은 함수이다.

**3의 증명.** 핵과 상의 (3)에 의해 $\varphi$가 전사이면 $\operatorname{Ran} \varphi = M'$이다. 그러면 (2)의 $\eta$는 $M/\operatorname{Ker} \varphi$에서 $M'$으로의 동형사상이다.

**4의 증명.** (i) 몫가군의 (3)에 의해 $\pi_{N'} : M' \to M'/N'$은 전사인 $R$-준동형이고 $\operatorname{Ker} \pi_{N'} = N'$이다. 가군 준동형의 (3)에 의해 합성 $\pi_{N'} \circ \varphi : M \to M'/N'$은 $R$-준동형이고, 핵과 상의 (7)에 의해
$$
\begin{aligned}
\operatorname{Ker}(\pi_{N'} \circ \varphi) &= \varphi^{-1}(\operatorname{Ker} \pi_{N'}) \\
&= \varphi^{-1}(N')
\end{aligned}
$$
이다. $\varphi(N) \subseteq N'$이므로 $N \subseteq \varphi^{-1}(N')$이다. (1)을 $\pi_{N'} \circ \varphi$에 쓰면, 함수 $\theta : M/N \to M'/N'$으로서 모든 $x$에서 $\theta(x + N) = \pi_{N'}(\varphi(x)) = \varphi(x) + N'$인 것이 정확히 하나 있고, $\theta$는 $R$-준동형이며 $\theta \circ \pi_N = \pi_{N'} \circ \varphi$이고, (1)의 (iii)에 의해 $\operatorname{Ker} \theta = \pi_N(\varphi^{-1}(N'))$이다. 또 (1)의 (iii)과 핵과 상의 (7)에 의해 $\operatorname{Ran} \theta = \operatorname{Ran}(\pi_{N'} \circ \varphi) = \pi_{N'}(\operatorname{Ran} \varphi)$이다. $\varphi$가 전사이면 $\operatorname{Ran} \varphi = M'$이고, $\pi_{N'}$이 전사이므로 $\pi_{N'}(M') = M'/N'$이다. 따라서 $\theta$는 전사이다.

(ii) 먼저 $\varphi^{-1}(N') = N$이다. $N \subseteq \varphi^{-1}(N')$은 (i)에서 보았다. $x \in \varphi^{-1}(N')$이면 $\varphi(x) \in N' = \varphi(N)$이므로 $\varphi(x) = \varphi(y)$인 $y \in N$이 있고, $\varphi$가 단사이므로 $x = y \in N$이다. 따라서 (i)에 의해 $\operatorname{Ker} \theta = \pi_N(N) = \{y + N : y \in N\}$이고, 몫가군의 (2)에 의해 $y \in N$이면 $y + N = N$이므로 $\operatorname{Ker} \theta = \{N\}$이다. $N$은 $M/N$의 영원이므로 핵과 상의 (3)에 의해 $\theta$는 단사이다. $\varphi$는 전사이므로 (i)에 의해 $\theta$는 전사이다. 따라서 $\theta$는 동형사상이다.

**5의 증명.** (i) 몫가군의 (8)에 의해 $N$은 $R$-가군 $P$의 부분가군이고, 몫가군 $P/N$의 원소 $x + N$($x \in P$)은 $M$ 안에서 만든 잉여류와 같은 집합이다. 따라서 $P/N = \{x + N : x \in P\} = \pi_N(P)$이다. 핵과 상의 (2)에 의해 $\pi_N(P)$는 $M/N$의 부분가군이다. $R$-가군 $P$의 덧셈과 스칼라배는 [[submodule|부분가군]]의 (2)에 의해 $M$의 것을 제한한 것이므로, $x, y \in P$와 $r \in R$에서 $P/N$의 연산은 $(x + N) + (y + N) = (x + y) + N$과 $r(x + N) = rx + N$이고, 이것은 $M/N$에서의 같은 원소들의 합과 스칼라배이다. 따라서 $P/N$은 $\pi_N(P)$에 $M/N$의 연산을 제한한 $R$-가군과 같은 집합과 같은 연산을 갖는다.

(ii) [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (ii)에 의해 $P + N$은 $P$와 $N$을 포함하는 $M$의 부분가군이다. $P \subseteq P + N$이므로 $\pi_N(P) \subseteq \pi_N(P + N)$이다. 거꾸로 $\pi_N(P + N)$의 원소는 $p \in P$, $n \in N$에 대한 $(p + n) + N$이고, $(p + n) - p = n \in N$이므로 몫가군의 (2)에 의해 $(p + n) + N = p + N \in \pi_N(P)$이다. 따라서 $\pi_N(P) = \pi_N(P + N)$이고, (i)을 $P + N$에 쓰면 이것은 $(P + N)/N$이다.

**6의 증명.** (1)의 증명에서 $\psi$는 몫군을 거치는 준동형의 (1)이 주는 함수 그 자체이다. (2)의 $\eta$는 모든 $x$에서 $x + K$를 $\varphi(x)$로 보내는 $M/K$에서 $\operatorname{Ran} \varphi$로의 함수이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (1)의 $\eta$도 덧셈 표기로 읽으면 같은 정의역과 공역에서 같은 값을 갖는 함수이다. 두 함수는 같다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$를 $\mathbb{Z}(-2, 1)$로 나눈 몫]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$([[module|가군]]의 (3)의 (ii))에서 $(a, b)$를 $a + 2b$로 보내는 함수 $\varphi : \mathbb{Z}^2 \to \mathbb{Z}$를 보자. $r(a, b) + (c, d)$의 값은 $(ra + c) + 2(rb + d) = r(a + 2b) + (c + 2d)$이므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\varphi$는 $\mathbb{Z}$-준동형이다. 정수 $c$마다 $\varphi(c, 0) = c$이므로 $\varphi$는 전사이다. 핵은 $a + 2b = 0$, 곧 $a = -2b$인 $(a, b)$ 전체이므로 $\operatorname{Ker} \varphi = \{(-2b, b) : b \in \mathbb{Z}\} = \mathbb{Z}(-2, 1)$이다.

(3)에 의해 함수 $\eta : \mathbb{Z}^2/\mathbb{Z}(-2, 1) \to \mathbb{Z}$, $\eta((a, b) + \mathbb{Z}(-2, 1)) = a + 2b$는 동형사상이고 $\mathbb{Z}^2/\mathbb{Z}(-2, 1) \cong \mathbb{Z}$이다. 이 동형사상을 원소로 읽으면, 각 잉여류는 둘째 성분이 $0$인 원소를 정확히 하나 품는다. $(a, b) - (a + 2b, 0) = (-2b, b) \in \mathbb{Z}(-2, 1)$이므로 $(a, b)$의 잉여류는 $(a + 2b, 0)$의 잉여류이고, $(c, 0)$과 $(c', 0)$의 잉여류가 같으면 $\eta$로 보내어 $c = c'$이다. 예컨대 $(3, 5)$의 잉여류는 $(13, 0)$의 잉여류이다.
:::

:::example[$4\mathbb{Z}$를 $\mathbb{Z}/6\mathbb{Z}$로 보낸 상]
$\mathbb{Z}$-가군 $\mathbb{Z}$의 부분가군 $N = 6\mathbb{Z}$와 $P = 4\mathbb{Z}$를 보자. $P$는 $N$을 포함하지 않는다($6 \notin 4\mathbb{Z}$). (5)의 (ii)에 의해 $\pi_N(P) = (P + N)/N$이다. $4\mathbb{Z} + 6\mathbb{Z}$는 $4u + 6v$ 꼴의 정수 전체이고, 이 수는 모두 짝수이며 $2 = 4 \cdot (-1) + 6 \cdot 1$이므로 $4\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$이다. 따라서
$$\pi_{6\mathbb{Z}}(4\mathbb{Z}) = 2\mathbb{Z}/6\mathbb{Z}$$
이고, 이것은 원소가 셋인 집합 $\{6\mathbb{Z},\ 2 + 6\mathbb{Z},\ 4 + 6\mathbb{Z}\}$이다. 직접 세어 봐도 $0$, $4$, $8$, $12$, $\dots$을 $6$으로 나눈 나머지는 $0$, $4$, $2$, $0$, $\dots$이고 $-4$의 나머지는 $2$이다.
:::

:::counterexample[$\mathbb{Z}/4\mathbb{Z}$에서 $\mathbb{Z}_6$으로 가려는 함수]
[[integers-modulo-n|법 n의 정수]]의 $\mathbb{Z}_6$을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, 정수 $n$을 $[n]_6$으로 보내는 $\mathbb{Z}$-준동형 $\varphi : \mathbb{Z} \to \mathbb{Z}_6$을 보자. 부분가군 $N = 4\mathbb{Z}$에 대하여 "$n + 4\mathbb{Z}$를 $[n]_6$으로 보내는 함수 $\mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}_6$"은 없다. $0 + 4\mathbb{Z} = 4 + 4\mathbb{Z}$인데 $[0]_6 \ne [4]_6$이기 때문이다. 이것이 (1)의 (iv)이다. 실제로 $4 \in N$이지만 $\varphi(4) = [4]_6 \ne [0]_6$이므로 $N \not\subseteq \operatorname{Ker} \varphi = 6\mathbb{Z}$이다.
:::

:::counterexample[$\mathbb{Z}$를 $\mathbb{Z}$와 $2\mathbb{Z}$로 나눈 두 몫]
$\mathbb{Z}$-가군 $\mathbb{Z}$의 두 부분가군 $N = \mathbb{Z}$, $N' = 2\mathbb{Z}$는 $\mathbb{Z}$-가군으로 동형이다. $n$을 $2n$으로 보내는 함수 $\mathbb{Z} \to 2\mathbb{Z}$는 전단사인 $\mathbb{Z}$-준동형이기 때문이다. 그런데 [[quotient-module|몫가군]]의 (5)에 의해 $\mathbb{Z}/\mathbb{Z}$는 원소가 하나이고, $\mathbb{Z}/2\mathbb{Z}$는 두 잉여류 $2\mathbb{Z}$와 $1 + 2\mathbb{Z}$를 가지므로 두 몫은 동형이 아니다. 동형사상은 전단사이고 원소가 하나인 집합과 둘인 집합 사이에는 전단사가 없다. (4)의 (ii)가 요구하는 것은 부분가군끼리의 동형이 아니라, $M$ 전체의 동형사상 하나가 $N$을 정확히 $N'$으로 옮기는 것이다.
:::

## 확인 질문

:::check[$\mathbb{Z}^3$에서 $\mathbb{Z}$로 가는 $a + b + c$의 핵으로 나눈 몫은?]
$\mathbb{Z}$와 동형이다. $(a, b, c)$를 $a + b + c$로 보내는 함수는 $\mathbb{Z}$-준동형이고, $(n, 0, 0)$이 $n$으로 가므로 전사이다. (3)에 의해 $\mathbb{Z}^3$을 그 핵으로 나눈 몫은 $\mathbb{Z}$와 동형이고, 동형사상은 $(a, b, c)$의 잉여류를 $a + b + c$로 보낸다.
:::

:::check[$\varphi$가 영 준동형이면 (2)는 무엇을 말하는가?]
$\operatorname{Ker} \varphi = M$이고 $\operatorname{Ran} \varphi = \{0_{M'}\}$이므로, (2)는 $M/M \cong \{0_{M'}\}$이라고 말한다. 두 쪽 모두 원소가 하나인 가군이고, [[quotient-module|몫가군]]의 (5)와 같은 내용이다.
:::
