---
title: 부분가군의 내부 직합
title_en: Internal Direct Sum of Submodules
aliases: [내부 직합, 부분가군의 직합 분해, 직합 분해, internal direct sum, direct sum decomposition]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 가군 M의 부분가군 N₁, …, Nₙ에 대하여, M의 모든 원소가 Nₖ의 원소들의 합으로 꼭 한 가지로 쓰이는 것, 합이 M이고 영원의 표현이 자명한 것, 합을 취하는 사상 N₁ ⊕ ⋯ ⊕ Nₙ → M이 동형사상인 것은 모두 같다. 이때 M을 N₁, …, Nₙ의 내부 직합이라 한다. 두 부분가군이면 합이 M이고 교집합이 {0}인 것과 같고, 그때 M/N은 N′과 동형이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, finite-set, group, finite-sums-in-a-ring, internal-direct-product, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Direct Products 절의 Internal and External Direct Products 소절: 'Recognition Theorem for Direct Products'(thm-dp-recognition), source/main.ptx:8997–9050; 'Internal and External Direct Products'(def-int-ext-dp), 9052–9060. Qualifying Exams 부록, January 2021 절의 Section III: Fields and Galois Theory 소절: 'Problem 9', 26046–26113. June 2012 절의 'Problem 4 (*)', 31331–31359"
    checked: original
    note: "출처는 군에서 정규부분군 H, K 가 H ∩ K = {e} 이면 θ(h, k) = hk 로 정한 θ : H × K → HK 가 동형사상이라는 것을 증명하고(8997–9050), 이때 HK 를 H 와 K 의 내부 직곱이라 부른다(9052–9060). 이 항목의 (3)과 (4)는 그 덧셈판을 가군으로 옮긴 것이고, 증명도 합을 취하는 사상의 핵이 {0} 이라는 것으로 같다. 출처는 가군의 내부 직합을 정의하지 않고, 자격시험 문제 'Problem 9' 에서 체 위의 벡터공간 V 와 부분공간 W, U 에 대해 'V 가 W 와 U 의 내부 직합'이라는 말을 V = W ⊕ U 로 적어 쓴다(26049–26050). 그 풀이의 둘째 부분은 제2 동형 정리로 (U + W)/W ≅ U/(U ∩ W) 를 쓰고 U ∩ W = {0} 에서 차원을 센다(26092–26106). U + W = V 이고 U ∩ W = {0} 이면 이것은 V/W ≅ U 로, 이 항목의 (5)와 같은 동형이다. June 2012 절의 'Problem 4 (*)' 도 W 의 부분공간 V 의 여공간 U 를 U ⊕ V = W 인 부분공간으로 부른다(31335)."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 부분가군과 그 연산은 [[submodule|부분가군]]의 (2)의 것이고, 부분가군의 열과 그 합 $N_1 + \cdots + N_n$, 교집합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. 직합 $\bigoplus$, 성분, 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군 $M/N$은 [[quotient-module|몫가군]]의 것이다. $n$은 $0$ 이상인 정수이다.

$N_1, \dots, N_n$이 $M$의 부분가군의 열이면, 각 부분가군을 $R$-가군으로 보아 직합 $\bigoplus_{i=1}^{n} N_i$를 만들 수 있다. 그 원소 $y$를 $\sum_{k=1}^{n} y_k$로 보내는 함수
$$
s : \bigoplus_{i=1}^{n} N_i \to M
$$
를 이 부분가군의 열의 **합 준동형**이라 한다.

1. (합 준동형) $s$는 $R$-준동형이고 $\operatorname{Ran} s = N_1 + \cdots + N_n$이다. 모든 $k$에서 $s \circ \iota_k$는 $N_k$의 원소를 그대로 $M$의 원소로 보내는 함수이다.
2. (내부 직합) 다음 셋은 서로 같다.
   - (i) 모든 $x \in M$에 대하여, 모든 $k$에서 $y_k \in N_k$이고 $x = \sum_{k=1}^{n} y_k$인 $y \in \bigoplus_{i=1}^{n} N_i$가 정확히 하나 있다.
   - (ii) $N_1 + \cdots + N_n = M$이고, $y \in \bigoplus_{i=1}^{n} N_i$에 대하여 $\sum_{k=1}^{n} y_k = 0$이면 $y = 0$이다.
   - (iii) 합 준동형 $s$는 동형사상이다.

   이 셋이 성립할 때 $M$은 부분가군 $N_1, \dots, N_n$의 **내부 직합**(internal direct sum)이라 하고, (i)의 $y_k$를 $x$의 **$N_k$-성분**이라 한다. 그때 $x$를 그 $N_k$-성분으로 보내는 함수 $\operatorname{pr}_k \circ s^{-1} : M \to N_k$는 전사인 $R$-준동형이다.
3. (두 부분가군) $N$, $N'$이 $M$의 부분가군이면, $M$이 $N$, $N'$의 내부 직합인 것은 정확히 $N + N' = M$이고 $N \cap N' = \{0\}$일 때이다.
4. (작은 경우) $M$이 길이 $0$인 열의 내부 직합인 것은 정확히 $M$이 영가군일 때이다. $M$이 길이 $1$인 열 $N_1$의 내부 직합인 것은 정확히 $N_1 = M$일 때이다.
5. (몫) $M$이 $N$, $N'$의 내부 직합이면, 각 $y' \in N'$을 $y' + N$으로 보내는 함수 $N' \to M/N$은 동형사상이다. 따라서 $M/N \cong N'$이다.
6. (외부 직합 안의 내부 직합) $M_1, \dots, M_n$이 $R$-가군의 열이면, 직합 $\bigoplus_{i=1}^{n} M_i$는 부분가군 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$의 내부 직합이고, 그 원소 $x$의 $\operatorname{Ran} \iota_k$-성분은 $\iota_k(x_k)$이다.
7. (끝항 묶기) $n \ge 1$이고 $N_1, \dots, N_n$이 $M$의 부분가군의 열이며, 처음 $n - 1$개의 합을 $W = N_1 + \cdots + N_{n-1}$이라 하자. $M$이 $N_1, \dots, N_n$의 내부 직합인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (a) $M$은 $W$, $N_n$의 내부 직합이다.
   - (b) $W$는 ($R$-가군으로 보아) $N_1, \dots, N_{n-1}$의 내부 직합이다.
8. (동형사상으로 옮기기) $\varphi : M \to M'$이 동형사상이고 $M$이 $N_1, \dots, N_n$의 내부 직합이면, $M'$은 상 $\varphi(N_1), \dots, \varphi(N_n)$의 내부 직합이다.
9. (아벨군) $R = \mathbb{Z}$이고 $M$이 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본 아벨군이면, $M$이 부분가군 $N$, $N'$의 내부 직합인 것은 정확히 군 $M$이 부분군 $N$, $N'$의 [[internal-direct-product|내부 직곱]]일 때이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ an $R$-module in the sense of the entry on modules. Submodules and their operations are those of (2) of the entry on submodules; sequences of submodules, their sums $N_1 + \cdots + N_n$ and intersections are those of the entry on sums and intersections of submodules. The direct sum $\bigoplus$, components, inclusions $\iota_k$ and projections $\operatorname{pr}_k$ are those of the entry on finite direct sums of modules; $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms; $\operatorname{Ker}$, $\operatorname{Ran}$ are those of the entry on kernels and images; quotient modules $M/N$ are those of the entry on quotient modules. $n$ is an integer $\ge 0$.

If $N_1, \dots, N_n$ is a sequence of submodules of $M$, regarding each as an $R$-module we can form the direct sum $\bigoplus_{i=1}^{n} N_i$. The function $s : \bigoplus_{i=1}^{n} N_i \to M$ sending $y$ to $\sum_{k=1}^{n} y_k$ is the **sum homomorphism** of this sequence of submodules.

1. (Sum map) $s$ is an $R$-homomorphism and $\operatorname{Ran} s = N_1 + \cdots + N_n$. For all $k$, $s \circ \iota_k$ sends each element of $N_k$ to itself as an element of $M$.
2. (Internal direct sum) The following three are equivalent.
   - (i) For every $x \in M$ there is exactly one $y \in \bigoplus_{i=1}^{n} N_i$ with $y_k \in N_k$ for all $k$ and $x = \sum_{k=1}^{n} y_k$.
   - (ii) $N_1 + \cdots + N_n = M$, and for $y \in \bigoplus_{i=1}^{n} N_i$, $\sum_{k=1}^{n} y_k = 0$ implies $y = 0$.
   - (iii) The sum homomorphism $s$ is an isomorphism.

   When they hold, $M$ is the **internal direct sum** of the submodules $N_1, \dots, N_n$, and the $y_k$ of (i) is the **$N_k$-component** of $x$. Then the function $\operatorname{pr}_k \circ s^{-1} : M \to N_k$ sending $x$ to its $N_k$-component is a surjective $R$-homomorphism.
3. (Two submodules) For submodules $N$, $N'$ of $M$, $M$ is the internal direct sum of $N$, $N'$ exactly when $N + N' = M$ and $N \cap N' = \{0\}$.
4. (Small cases) $M$ is the internal direct sum of the sequence of length $0$ exactly when $M$ is a zero module. $M$ is the internal direct sum of a sequence $N_1$ of length $1$ exactly when $N_1 = M$.
5. (Quotient) If $M$ is the internal direct sum of $N$, $N'$, the function $N' \to M/N$ sending $y'$ to $y' + N$ is an isomorphism. Hence $M/N \cong N'$.
6. (Internal direct sums inside external ones) If $M_1, \dots, M_n$ is a sequence of $R$-modules, the direct sum $\bigoplus_{i=1}^{n} M_i$ is the internal direct sum of the submodules $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$, and the $\operatorname{Ran} \iota_k$-component of an element $x$ is $\iota_k(x_k)$.
7. (Grouping the last term) Let $n \ge 1$, $N_1, \dots, N_n$ a sequence of submodules of $M$, and $W = N_1 + \cdots + N_{n-1}$ the sum of the first $n - 1$. $M$ is the internal direct sum of $N_1, \dots, N_n$ exactly when both (a) $M$ is the internal direct sum of $W$, $N_n$ and (b) $W$ (as an $R$-module) is the internal direct sum of $N_1, \dots, N_{n-1}$.
8. (Transport by isomorphisms) If $\varphi : M \to M'$ is an isomorphism and $M$ is the internal direct sum of $N_1, \dots, N_n$, then $M'$ is the internal direct sum of the images $\varphi(N_1), \dots, \varphi(N_n)$.
9. (Abelian groups) If $R = \mathbb{Z}$ and $M$ is an abelian group regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups, then $M$ is the internal direct sum of the submodules $N$, $N'$ exactly when the group $M$ is the internal direct product of the subgroups $N$, $N'$.
:::

## 직관

부분가군 $N_1, \dots, N_n$이 가군 $M$을 "겹치지 않게 나눠 갖는다"는 것을 식으로 쓴 것이 내부 직합입니다. $M$의 원소마다 $N_k$의 원소들로 쪼개는 방법이 있고(합이 $M$), 그 방법이 하나뿐입니다(영원을 쪼개는 방법이 자명한 것뿐). 그러면 $M$은 바깥에서 나란히 놓아 만든 직합 $N_1 \oplus \cdots \oplus N_n$과 합 준동형으로 동형이 됩니다. 이미 있는 가군을 안에서 나누는 것이 내부 직합이고, 가군들을 밖에서 나란히 놓는 것이 직합이며, (2)와 (6)이 둘을 잇습니다.

두 부분가군에서는 "영원을 쪼개는 방법이 자명하다"가 "교집합이 $\{0\}$"과 같습니다. $y + y' = 0$이면 $y = -y'$이 두 부분가군에 함께 들기 때문입니다. 부분가군이 셋 이상이면 두 개씩의 교집합이 $\{0\}$이어도 내부 직합이 아닐 수 있으므로(아래 반례), 셋 이상은 (7)처럼 하나씩 묶어 두 부분가군의 경우로 줄입니다.

## 증명

:::idea
합 준동형은 [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (i)로 만든 준동형이다. (i)은 $s$가 전단사라는 것, (ii)는 $s$가 전사이고 핵이 $\{0\}$이라는 것을 풀어 쓴 것이다.
:::

:::hint
(3)에서 $y \in N \cap N'$이면 $y + (-y) = 0$인 두 성분을 생각한다.
:::

:::hint
(7)에서 처음 $n - 1$개 성분의 합은 $W$의 원소이다. 영원의 표현을 끝 성분과 나머지로 나눈다.
:::

:::proof
아래에서 $\bigoplus = \bigoplus_{i=1}^{n} N_i$로 줄여 쓴다. [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 $\bigoplus$의 두 원소가 같은 것은 성분이 모두 같을 때이다.

**1의 증명.** 각 $k$에서 $N_k$를 $M$으로 그대로 보내는 함수 $j_k : N_k \to M$은 [[module-homomorphism|가군 준동형]]의 (5)의 (i)의 포함 함수이므로 $R$-준동형이다. 직합의 (5)의 (i)를 준동형의 열 $j_1, \dots, j_n$에 쓰면 $y$를 $\sum_{k} j_k(y_k) = \sum_k y_k$로 보내는 함수, 곧 $s$가 $R$-준동형이고 $s \circ \iota_k = j_k$이다. [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 정의에 의해 $N_1 + \cdots + N_n$은 모든 $k$에서 $y_k \in N_k$인 열의 합 전체의 집합이고, 그런 열은 정확히 $\bigoplus$의 원소이므로 $\operatorname{Ran} s = N_1 + \cdots + N_n$이다.

**2의 증명.** (i)은 모든 $x \in M$에 대하여 $s(y) = x$인 $y$가 정확히 하나 있다는 것, 곧 $s$가 전단사라는 것이다. $s$는 (1)에 의해 준동형이므로 이것은 $s$가 동형사상인 것, 곧 (iii)과 같다. (ii)의 앞 조건은 (1)에 의해 $s$가 전사인 것이고, 뒤 조건은 $\operatorname{Ker} s = \{0\}$인 것이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\operatorname{Ker} s = \{0\}$인 것은 $s$가 단사인 것과 같으므로 (ii)는 $s$가 전단사인 것과 같다.

이때 $s^{-1}$은 [[module-homomorphism|가군 준동형]]의 (4)의 (i)에 의해 $R$-준동형이고, 직합의 (4)에 의해 $\operatorname{pr}_k$는 전사인 $R$-준동형이므로, 합성 $\operatorname{pr}_k \circ s^{-1}$은 가군 준동형의 (3)에 의해 $R$-준동형이고 전단사와 전사의 합성이므로 전사이다. $\operatorname{pr}_k(s^{-1}(x))$는 (i)의 $y$의 $k$번째 성분 $y_k$이다.

**3의 증명.** 이 경우 $\bigoplus$의 원소는 $(y, y')$($y \in N$, $y' \in N'$)이고 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (i)에 의해 $N_1 + N_2$는 $N + N'$이다. (2)의 (ii)를 쓴다. $N \cap N' = \{0\}$이고 $y + y' = 0$이면 $y = -y'$은 $N$의 원소이고 $N'$의 원소이므로([[submodule|부분가군]]의 (1)) $y = 0$이고 $y' = -y = 0$이다. 거꾸로 (ii)가 성립하고 $z \in N \cap N'$이면 $(z, -z) \in \bigoplus$이고 $z + (-z) = 0$이므로 $(z, -z) = 0$, 곧 $z = 0$이다. 따라서 (ii)는 $N + N' = M$이고 $N \cap N' = \{0\}$인 것과 같다.

**4의 증명.** $n = 0$이면 직합의 (2)에 의해 $\bigoplus$는 영가군이므로 $s$가 전단사인 것은 $M$의 원소가 하나뿐일 때이다. $n = 1$이면 (2)의 (ii)의 뒤 조건은 $y_1 = 0$이면 $y = 0$이라는 것으로 늘 참이고, 앞 조건은 부분가군의 합과 교집합의 (2)의 (i)에 의해 $N_1 = M$이다.

**5의 증명.** 함수 $\theta : N' \to M/N$, $\theta(y') = y' + N$은 [[quotient-module|몫가군]]의 표준 준동형 $\pi_N$을 $N'$에 제한한 것이므로 $R$-준동형이다. $\theta(y') = N$이면 몫가군의 (3)에 의해 $y' \in N$이므로 $y' \in N \cap N' = \{0\}$이다((3)). 따라서 핵과 상의 (3)에 의해 $\theta$는 단사이다. $x + N \in M/N$이면 (3)에 의해 $x = y + y'$($y \in N$, $y' \in N'$)이고, $x - y' = y \in N$이므로 몫가군의 (2)에 의해 $x + N = y' + N = \theta(y')$이다. 따라서 $\theta$는 전사이다.

**6의 증명.** 직합의 (4)에 의해 $\iota_k$는 $R$-준동형이므로 핵과 상의 (1)에 의해 $\operatorname{Ran} \iota_k$는 부분가군이다. (2)의 (i)을 쓴다. $x$에 대하여 $\iota_k(x_k) \in \operatorname{Ran} \iota_k$이고 직합의 (4)에 의해 $x = \sum_k \iota_k(x_k)$이므로 표현이 있다. $z_k \in \operatorname{Ran} \iota_k$이고 $x = \sum_k z_k$라 하자. $w_k = \operatorname{pr}_k(z_k)$로 두자. $z_k = \iota_k(w)$인 $w \in M_k$가 있으므로 직합의 (4)에 의해 $w = \operatorname{pr}_k(z_k) = w_k$이고 $z_k = \iota_k(w_k)$이다. 같은 (4)에 의해 $\operatorname{pr}_j(z_k)$는 $j = k$이면 $w_k$, $j \ne k$이면 $0$이므로, [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 (6)의 (v)에 의해 $x_j = \operatorname{pr}_j(x) = \sum_k \operatorname{pr}_j(z_k) = w_j$이다. 곧 $z_j = \iota_j(x_j)$이므로 표현은 하나뿐이다.

**7의 증명.** 부분가군의 합과 교집합의 (2)의 (i)에 의해 $W$는 $M$의 부분가군이고 $N_1, \dots, N_{n-1} \subseteq W$이므로, $N_1, \dots, N_{n-1}$은 $R$-가군 $W$의 부분가군의 열이고([[submodule|부분가군]]의 (5)), 그 합은 $W$에서 만들어도 $M$에서 만들어도 같은 집합 $W$이다. 같은 항목의 (2)의 (ii)에 의해 $W + N_n = N_1 + \cdots + N_n$이다.

(a)와 (b)가 성립한다고 하자. $W + N_n = M$이므로 $N_1 + \cdots + N_n = M$이다. 모든 $k$에서 $y_k \in N_k$이고 $\sum_{k=1}^{n} y_k = 0$이라 하자. $w = \sum_{k=1}^{n-1} y_k \in W$이고 [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $w + y_n = 0$이므로 (a)와 (3)에 의해 $w = 0$이고 $y_n = 0$이다. (b)와 (2)의 (ii)에 의해 $w = 0$에서 $y_1 = \cdots = y_{n-1} = 0$이다. 따라서 (2)의 (ii)에 의해 $M$은 $N_1, \dots, N_n$의 내부 직합이다.

거꾸로 $M$이 $N_1, \dots, N_n$의 내부 직합이라 하자. $W + N_n = N_1 + \cdots + N_n = M$이다. $z \in W \cap N_n$이면 $z = \sum_{k=1}^{n-1} y_k$($y_k \in N_k$)이고, $n$번째 항이 $-z$인 열을 덧붙이면 합이 $0$이므로 (2)의 (ii)에 의해 $-z = 0$이다. 따라서 (3)에 의해 (a)가 성립한다. (b)를 보이려고 $y_k \in N_k$($k \le n - 1$)이고 $\sum_{k=1}^{n-1} y_k = 0$이라 하자. $n$번째 항이 $0 \in N_n$인 열을 덧붙이면 합이 $0$이므로 모든 $y_k = 0$이다. $W$의 정의에 의해 $W$는 $N_1, \dots, N_{n-1}$의 합이므로 (2)의 (ii)에 의해 (b)가 성립한다.

**8의 증명.** 핵과 상의 (2)에 의해 각 $\varphi(N_k)$는 $M'$의 부분가군이다. (2)의 (ii)를 쓴다. $x' \in M'$이면 $x' = \varphi(x)$이고 $x = \sum_k y_k$인 $y \in \bigoplus$가 있으므로 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $x' = \sum_k \varphi(y_k)$이고 $\varphi(y_k) \in \varphi(N_k)$이다. 모든 $k$에서 $z_k \in \varphi(N_k)$이고 $\sum_k z_k = 0$이라 하자. 가군 준동형의 (4)의 (i)에 의해 $\varphi^{-1}$은 $R$-준동형이고, $z_k = \varphi(y)$인 $y \in N_k$가 있으므로 $\varphi^{-1}(z_k) = y \in N_k$이다. $\sum_k \varphi^{-1}(z_k) = \varphi^{-1}(\sum_k z_k) = 0$이므로 $M$에서의 (2)의 (ii)에 의해 모든 $\varphi^{-1}(z_k) = 0$이고, 따라서 $z_k = \varphi(0) = 0$이다.

**9의 증명.** [[submodule|부분가군]]의 (8)에 의해 아벨군 $M$의 부분가군은 정확히 덧셈군의 부분군이다. [[internal-direct-product|내부 직곱]]의 (6)에 의해 아벨군 $M$이 $N$과 $N'$의 내부 직곱인 것은 정확히 $N \cap N' = \{0\}$이고 $N + N' = M$일 때이고, 이것은 (3)의 조건이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$은 $\{[0], [3]\}$과 $\{[0], [2], [4]\}$의 내부 직합이다]
$\mathbb{Z}$-가군 $\mathbb{Z}_6$의 부분가군 $N = \{[0], [3]\}$, $N' = \{[0], [2], [4]\}$를 보자. 교집합은 $\{[0]\}$이고, $[1] = [3] + [4]$, $[5] = [3] + [2]$, $[0], [2], [3], [4]$는 그 자신과 $[0]$의 합이므로 $N + N' = \mathbb{Z}_6$이다. (3)에 의해 $\mathbb{Z}_6$은 $N$, $N'$의 내부 직합이고, 예컨대 $[1]$의 $N$-성분은 $[3]$, $N'$-성분은 $[4]$이다. (5)에 의해 $\mathbb{Z}_6/N$은 원소가 셋인 $N'$과 동형이다.
:::

:::example[$\mathbb{Z} \oplus \mathbb{Z}$를 두 순환 부분가군으로 나누기]
$\mathbb{Z}$-가군 $\mathbb{Z} \oplus \mathbb{Z}$에서 $N = \mathbb{Z}(1, 0)$, $N' = \mathbb{Z}(1, 1)$이라 하자. $(a, b) = (a - b)(1, 0) + b(1, 1)$이므로 $N + N' = \mathbb{Z} \oplus \mathbb{Z}$이고, $c(1, 0) = d(1, 1)$이면 둘째 성분에서 $d = 0$, 첫째 성분에서 $c = 0$이므로 $N \cap N' = \{0\}$이다. 따라서 $\mathbb{Z} \oplus \mathbb{Z}$는 $N$, $N'$의 내부 직합이다. 같은 $N$과 $N'' = \mathbb{Z}(1, 2)$는 $N \cap N'' = \{0\}$이지만 $(0, 1)$이 $N + N''$에 들지 않으므로 내부 직합이 아니다. $(0, 1) = c(1, 0) + d(1, 2)$이면 $2d = 1$이어야 하기 때문이다.
:::

:::counterexample[두 개씩의 교집합이 영인 세 부분가군]
$\mathbb{Z}$-가군 $\mathbb{Z} \oplus \mathbb{Z}$에서 $N_1 = \mathbb{Z}(1, 0)$, $N_2 = \mathbb{Z}(0, 1)$, $N_3 = \mathbb{Z}(1, 1)$은 두 개씩의 교집합이 모두 $\{0\}$이고 합이 $\mathbb{Z} \oplus \mathbb{Z}$이다. 그러나 $(1, 0) + (0, 1) + (-(1, 1)) = 0$이고 성분이 모두 $0$은 아니므로 (2)의 (ii)가 성립하지 않아 내부 직합이 아니다. (7)로 보면 $W = N_1 + N_2 = \mathbb{Z} \oplus \mathbb{Z}$이고 $W \cap N_3 = N_3 \ne \{0\}$이다.
:::

## 역사와 맥락

군 $G$가 부분군 $H$, $K$의 내부 직곱이라는 것은 $G = HK$이고 $H \cap K = \{e\}$이며 $H$와 $K$의 원소끼리 교환된다는 것이었습니다. 덧셈 표기의 아벨군에서는 원소가 모두 서로 교환되므로 조건이 "합이 전체이고 교집합이 $\{0\}$"으로 줄어들며, 가군의 내부 직합은 여기에 스칼라배를 얹은 것입니다. 선형대수 쪽의 항목 "일차독립인 부분공간들"도 같은 생각을 실수 위의 벡터공간에서 쓴 것입니다.

## 확인 질문

:::check[$M$이 $N$, $N'$의 내부 직합이면 $N'$, $N$의 내부 직합이기도 한가?]
그렇다. (3)의 조건 $N + N' = M$, $N \cap N' = \{0\}$은 두 부분가군을 맞바꾸어도 그대로이다. 합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (iii)에 의해 순서에 무관하고 교집합도 그렇다.
:::

:::check[$R$-가군 $M$은 $M$과 $\{0\}$의 내부 직합인가?]
그렇다. $M$이 영가군이어도 그렇다. $M + \{0\} = M$이고 $M \cap \{0\} = \{0\}$이므로 (3)에 의해 내부 직합이다. 각 $x$의 $M$-성분은 $x$, $\{0\}$-성분은 $0$이다.
:::
