---
title: 유한생성 가군은 Rⁿ의 몫이다
title_en: A Finitely Generated Module is a Quotient of Rⁿ
aliases: [유한생성 가군은 자유 가군의 몫이다, 일차결합 사상의 몫, Rⁿ에서의 전사 준동형, 유한생성 가군의 합과 직합, every finitely generated module is a quotient of a free module]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 가군 M의 원소의 열 x₁, …, xₙ의 일차결합 사상 Rⁿ → M의 핵을 K라 하면 Rⁿ/K는 그 열이 생성한 부분가군과 동형이다. 따라서 M이 유한생성인 것은 정확히 어떤 Rⁿ에서 M으로 가는 전사 준동형이 있을 때이고, 정확히 M이 어떤 Rⁿ의 몫가군과 동형일 때이다. 유한생성 부분가군 유한 개의 합과 유한생성 가군의 유한 직합은 유한생성이다.
requires: [set, function, injective-surjective-bijective, mathematical-induction, finite-product-in-a-group, module, submodule, submodule-examples, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Generated Modules 소절: 'Standard Free Module Finitely Generated'(ex-standard-free-module-finitely-generated), source/main.ptx:14593–14604; 'Finite Generation and Quotient Modules'(lem-fg-quotient-mod), 14606–14643. Free Modules 절의 Bases 소절: 'Every R-module is the Quotient of a Free Module'(thm-free-quotient), 15021–15054. Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 Module Presentations 소절: 예, 16443–16458; 'Diagonal Presentation'(lem-diagonal-presentation), 16743–16782; When Modules are Finitely Presented: Noetherian Rings 소절: 주의, 16797–16814"
    checked: original
    note: "출처 'Every R-module is the Quotient of a Free Module' 은 모든 R-가군이 자유 가군의 몫이라고 진술한다(15024–15025). 증명은 생성하는 집합 Γ = {m_i}_{i∈Λ} 를 잡고(Γ = M 이어도 된다고 적는다, 15031–15032) 성분이 유한 개만 0 이 아닌 (r_i) 를 Σ r_i m_i 로 보내는 준동형 ⊕_{i∈Λ} R → M 을 만들어(15034–15040) 전사라고 적은 뒤(15044–15045), 가군의 제1 동형 정리로 M ≅ ⊕_{i∈Λ} R / ker π 를 얻는다(15050–15051). 이 항목의 (1)과 (2)는 생성하는 열이 유한한 경우만 다룬다. 이 사이트의 자유 가군은 유한한 길이의 기저를 갖는 것뿐이다. 출처 'Finite Generation and Quotient Modules' 는 M 이 유한생성이면 M/N 도 유한생성이고, N 과 M/N 이 유한생성이면 M 도 유한생성이라고 진술한다(14609–14619). 증명은 앞의 것에 한 줄(14631)을 적고 뒤의 것의 자리에는 'Coming soon!'(14637)만 있다. 두 진술은 몫가군 항목의 (4)의 (i), (ii)에 이미 있고, 이 항목의 (2)의 증명이 앞의 것을 쓴다. 출처 'Standard Free Module Finitely Generated' 는 Rⁿ 이 e_1, …, e_n 으로 생성된다고 적는다(14596–14597). (2)의 증명이 생성한 부분가군 항목에서 인용하는 사실이다. 출처 Finitely Presented Modules 절의 주의(16797–16814)는 m 개로 생성된 M 에 전사 준동형 π : Rᵐ → M 이 있다고 적고 핵이 유한생성일 때 제시를 만든다. 그 주의의 둘째 문장은 e_1, …, e_m 의 잉여류가 Rᵐ/im(T_A) 를 생성한다고 적는다. (2)의 (a)에서 (b)로, (c)에서 (a)로 가는 방향과 같은 발상이다. 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}_6$을 생성하는 열 $[1]$에 대하여 (1)의 $K$는?' 과 직관의 둘째 문단의 ℤ₆ 은 같은 절 Module Presentations 소절의 예(16443–16458)가 ℤ/6 을 ℤ → ℤ, 곱하기 6 으로 제시하는 것과 같은 대상이다. 예 '$\\mathbb{Z}$-가군 $\\mathbb{Z}_4 \\oplus \\mathbb{Z}$를 $\\mathbb{Z}^2$의 몫으로 쓰기' 는 'Diagonal Presentation'(16743–16782)이 대각행렬 A 의 여핵을 R/Rd_1 ⊕ ⋯ ⊕ R/Rd_n ⊕ R^{m−n} 으로 적는 것을 R = ℤ, m = 2, n = 1, d_1 = 4 에 쓴 경우와 같은 몫이다."
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Example 13.2 (p.158–159)"
    checked: original
    note: "반례 '무한히 많은 생성원이 필요한 가군' 은 출처 Example 13.2 가 덧셈군 ℚ 가 유한생성이 아님을 보이는 것과 같은 대상, 같은 결론이다. 이 항목은 그 사실을 부분가군과 유한생성의 예 항목의 (2)의 (i)로 인용한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 생성, $\operatorname{span}_R$, 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이고, 부분가군의 열의 합 $P_1 + \cdots + P_p$는 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. 일차결합 사상은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, $R^n$($n \ge 0$)과 직합 $\bigoplus$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군 $R^n/K$는 [[quotient-module|몫가군]]의 것이다.

1. (일차결합 사상의 몫) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $M$의 원소의 열이며, $\lambda : R^n \to M$이 그 일차결합 사상이라 하자. $K = \{r \in R^n : \sum_{k=1}^{n} r_k x_k = 0_M\}$로 두면 $K = \operatorname{Ker} \lambda$는 $R^n$의 부분가군이다. 함수 $\eta : R^n/K \to \operatorname{span}_R(x_1, \dots, x_n)$으로서 모든 $r \in R^n$에서
   $$
   \eta(r + K) = \sum_{k=1}^{n} r_k x_k
   $$
   인 것이 정확히 하나 있고, $\eta$는 동형사상이다. 특히 $x_1, \dots, x_n$이 $M$을 생성하면 $\lambda : R^n \to M$은 전사이고 $R^n/K \cong M$이다.
2. (유한생성의 판정) 다음 셋은 서로 같다.
   - (a) $M$은 유한생성 가군이다.
   - (b) $0$ 이상인 정수 $n$과 전사인 $R$-준동형 $R^n \to M$이 있다.
   - (c) $0$ 이상인 정수 $n$과 $R^n$의 부분가군 $K$가 있어 $R^n/K \cong M$이다.

   더 자세히, $M$이 길이 $n$인 열로 생성되면 그 $n$으로 (b)와 (c)가 성립한다. 거꾸로 $n \ge 1$이고 $\varphi : R^n \to M$이 전사인 $R$-준동형이면 $\varphi(e_1), \dots, \varphi(e_n)$은 $M$을 생성한다.
3. (합과 직합)
   - (i) $p$가 $0$ 이상인 정수이고 $P_1, \dots, P_p$가 $M$의 부분가군의 열이며 모든 $P_k$가 유한생성이면 $P_1 + \cdots + P_p$는 유한생성이다.
   - (ii) $p$가 $0$ 이상인 정수이고 $M_1, \dots, M_p$가 $R$-가군의 열이며 모든 $M_k$가 유한생성 가군이면 $\bigoplus_{k=1}^{p} M_k$는 유한생성 가군이다.
:::

:::english
Let $R$ be a commutative ring with identity and $M$ an $R$-module in the sense of the entry on modules. Generating, $\operatorname{span}_R$ and finitely generated modules are those of the entry on generated submodules, and the sum $P_1 + \cdots + P_p$ of a sequence of submodules is that of the entry on sums and intersections of submodules. Linear combination maps are those of the entry on linear independence and bases in modules, and $R^n$ ($n \ge 0$) and direct sums $\bigoplus$ are those of the entry on finite direct sums of modules. $R$-homomorphisms, isomorphisms and $\cong$ are those of the entry on module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ those of the entry on kernels and images, and quotient modules $R^n/K$ those of the entry on quotient modules.

1. (Quotient by the kernel of a linear combination map) Let $n$ be an integer $\ge 0$, $x_1, \dots, x_n$ a sequence of elements of $M$, and $\lambda : R^n \to M$ its linear combination map. Put $K = \{r \in R^n : \sum_{k=1}^{n} r_k x_k = 0_M\}$; then $K = \operatorname{Ker} \lambda$ is a submodule of $R^n$. There is exactly one function $\eta : R^n/K \to \operatorname{span}_R(x_1, \dots, x_n)$ with $\eta(r + K) = \sum_{k=1}^{n} r_k x_k$ for all $r \in R^n$, and $\eta$ is an isomorphism. In particular, if $x_1, \dots, x_n$ generates $M$, then $\lambda : R^n \to M$ is surjective and $R^n/K \cong M$.
2. (Criterion for finite generation) The following three are equivalent.
   - (a) $M$ is finitely generated.
   - (b) There are an integer $n \ge 0$ and a surjective $R$-homomorphism $R^n \to M$.
   - (c) There are an integer $n \ge 0$ and a submodule $K$ of $R^n$ with $R^n/K \cong M$.

   More precisely, if $M$ is generated by a sequence of length $n$, then (b) and (c) hold with that $n$. Conversely, if $n \ge 1$ and $\varphi : R^n \to M$ is a surjective $R$-homomorphism, then $\varphi(e_1), \dots, \varphi(e_n)$ generates $M$.
3. (Sums and direct sums)
   - (i) If $p$ is an integer $\ge 0$ and $P_1, \dots, P_p$ is a sequence of submodules of $M$ all of which are finitely generated, then $P_1 + \cdots + P_p$ is finitely generated.
   - (ii) If $p$ is an integer $\ge 0$ and $M_1, \dots, M_p$ is a sequence of finitely generated $R$-modules, then $\bigoplus_{k=1}^{p} M_k$ is finitely generated.
:::

## 직관

생성원 $x_1, \dots, x_n$이 있으면 $M$의 원소는 모두 $\sum_k r_k x_k$ 꼴이고, 계수의 열 $r \in R^n$이 원소를 하나 정합니다. 다만 같은 원소가 여러 계수의 열로 쓰일 수 있습니다. 두 계수의 열 $r$, $r'$이 같은 원소를 주는 것은 정확히 $r - r'$이 "생성원 사이의 관계" $\sum_k (r_k - r'_k)x_k = 0$일 때이므로, 관계 전체 $K$로 나누면 $M$을 그대로 얻습니다((1)). 그래서 유한생성 가군은 "생성원 $n$개와 그 사이의 관계"로 적을 수 있습니다.

$K = \{0\}$인 것, 곧 생성원 사이에 관계가 하나도 없는 것은 생성원이 기저일 때이고, 그때 $M \cong R^n$은 자유 가군입니다. $\mathbb{Z}$-가군 $\mathbb{Z}_6$에서는 생성원 $[1]$에 관계 $6[1] = [0]$이 있어 $K$가 $6$의 배수 $r$에 대한 $re_1$ 전체이고, $\mathbb{Z}^1/K$가 $\mathbb{Z}_6$과 동형입니다.

## 증명

:::idea
(1)은 일차결합 사상에 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]를 쓴 것이다. (3)은 생성하는 열을 이어 붙이면 생성한 부분가군이 합이 된다는 것([[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (3)의 (ii))으로 $p$에 대한 귀납을 한다.
:::

:::hint
(3)의 (ii)는 직합이 포함의 상 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_p$의 내부 직합이라는 것([[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (6))으로 (i)에 옮긴다.
:::

:::proof
**1의 증명.** [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)에 의해 $\lambda$는 $R$-준동형이고, 그 상은 $\operatorname{span}_R(x_1, \dots, x_n)$이며 핵은 $K$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 $K$는 $R^n$의 부분가군이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)를 $\lambda$에 쓰면, 모든 $r$에서 $\eta(r + K) = \lambda(r) = \sum_k r_k x_k$인 함수 $\eta : R^n/K \to \operatorname{Ran} \lambda$가 정확히 하나 있고 동형사상이다. $x_1, \dots, x_n$이 $M$을 생성하면 $\operatorname{Ran} \lambda = M$이므로 핵과 상의 (3)에 의해 $\lambda : R^n \to M$은 전사이고, 제1 동형 정리의 (3)에 의해 $R^n/K \cong M$이다.

**2의 증명.** (a)이면 $M$을 생성하는 길이 $n$인 열이 있고, (1)에 의해 그 일차결합 사상이 (b)의 전사 준동형이며 그 핵 $K$가 (c)의 부분가군이다. 이것이 "더 자세히"의 첫 문장이기도 하다.

(b)에서 (a)로. $\varphi : R^n \to M$이 전사인 $R$-준동형이라 하자. $n = 0$이면 [[direct-sum-of-modules|가군의 유한 직합]]의 (3)에 의해 $R^0$은 영가군이므로 $M = \operatorname{Ran} \varphi = \{\varphi(0)\} = \{0_M\}$이고, 생성한 부분가군과 유한생성 가군의 (4)의 (ii)에 의해 유한생성이다. $n \ge 1$이면 같은 (4)의 (ii)에 의해 $e_1, \dots, e_n$이 $R^n$을 생성하므로, 가군의 일차독립과 기저의 (6)의 (iii)에 의해 $\varphi(e_1), \dots, \varphi(e_n)$은 $M$을 생성한다. 이것이 "더 자세히"의 둘째 문장이다.

(c)에서 (a)로. 앞 문단에 의해 $R^n$은 유한생성 가군이다. [[quotient-module|몫가군]]의 (4)의 (i)에 의해 $R^n/K$도 유한생성 가군이고, $R^n/K \cong M$이므로 핵과 상의 (6)의 (iii)에 의해 $M$도 유한생성 가군이다.

**3의 증명.** (i) $p$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "길이 $p$인 부분가군의 열의 항이 모두 유한생성이면, 그 합을 생성하는 $M$의 원소의 열이 있다"를 모든 $R$-가군 $M$에 대하여 보인다. $p = 0$이면 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (i)에 의해 합은 $\{0_M\}$이고, 생성한 부분가군과 유한생성 가군의 (2)의 (i)에 의해 길이 $0$인 열이 이것을 생성한다. $p \ge 1$이고 $p - 1$에서 성립한다고 하자. $W = P_1 + \cdots + P_{p-1}$은 처음 $p - 1$개의 합이고, 귀납 가정에 의해 $\operatorname{span}_R(y_1, \dots, y_m) = W$인 열 $y$가 있다. $P_p$는 유한생성이므로 $\operatorname{span}_R(y'_1, \dots, y'_{m'}) = P_p$인 열 $y'$이 있다. 두 열을 이어 붙인 열을 $c$라 하면, 생성한 부분가군과 유한생성 가군의 (3)의 (ii)와 부분가군의 합과 교집합의 (2)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{span}_R(c) &= W + P_p \\
&= P_1 + \cdots + P_p
\end{aligned}
$$
이다. 따라서 합은 유한생성이다.

(ii) $S = \bigoplus_{k=1}^{p} M_k$라 하자. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (6)에 의해 $S$는 부분가군 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_p$의 내부 직합이고, 같은 항목의 (2)의 (ii)에 의해 $\operatorname{Ran} \iota_1 + \cdots + \operatorname{Ran} \iota_p = S$이다. 각 $k$에서 $M_k$가 유한생성이고 $\iota_k$가 $R$-준동형(가군의 유한 직합의 (4))이므로, 핵과 상의 (4)에 의해 $R$-가군 $\operatorname{Ran} \iota_k$는 유한생성이고, 생성한 부분가군과 유한생성 가군의 (4)의 (iii)에 의해 $S$의 부분가군으로서 유한생성이다. (i)에 의해 $S$는 유한생성 가군이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}_4 \oplus \mathbb{Z}$를 $\mathbb{Z}^2$의 몫으로 쓰기]
$\mathbb{Z}$-가군 $M = \mathbb{Z}_4 \oplus \mathbb{Z}$는 $x_1 = ([1], 0)$, $x_2 = ([0], 1)$로 생성된다. 일차결합 사상 $\lambda(r_1, r_2) = ([r_1], r_2)$의 핵은 $[r_1] = [0]$이고 $r_2 = 0$인 $(r_1, r_2)$ 전체, 곧 $K = \{(4a, 0) : a \in \mathbb{Z}\}$이다. (1)에 의해 $\mathbb{Z}^2/K \cong \mathbb{Z}_4 \oplus \mathbb{Z}$이다. 예컨대 $(5, -2) + K$는 $([5], -2) = ([1], -2)$로 간다.
:::

:::example[같은 가군, 다른 생성원과 다른 관계]
$\mathbb{Z}$-가군 $\mathbb{Z}$는 열 $1$로도, 열 $2, 3$으로도 생성된다. 앞의 것의 관계는 $K = \{0\}$이라 $\mathbb{Z}^1/\{0\} \cong \mathbb{Z}$이다. 뒤의 것의 일차결합 사상 $\lambda(r_1, r_2) = 2r_1 + 3r_2$는 전사이고, 핵은 $2r_1 + 3r_2 = 0$인 $(r_1, r_2)$ 전체이다. $3$이 $2r_1$을 나누고 $\gcd(2, 3) = 1$이므로 $r_1 = 3a$, $r_2 = -2a$이고, 곧 $K = \{(3a, -2a) : a \in \mathbb{Z}\}$이다. 따라서 $\mathbb{Z}^2/K \cong \mathbb{Z}$이다. 같은 가군도 생성원을 어떻게 고르느냐에 따라 $R^n$의 $n$과 관계 $K$가 달라질 수 있다.
:::

:::counterexample[무한히 많은 생성원이 필요한 가군]
[[submodule-examples|부분가군과 유한생성의 예]]의 (2)의 (i)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$는 유한생성이 아니다. (2)에 의해 어떤 $n$에서도 $\mathbb{Z}^n$에서 $\mathbb{Q}$로 가는 전사 준동형은 없다. 예컨대 $n = 1$이면 준동형 $\mathbb{Z}^1 \to \mathbb{Q}$의 상은 $e_1$의 값 $q$가 생성한 $\mathbb{Z}q$이고, 이것은 $q = 0$이면 $\{0\}$, $q \ne 0$이면 $q/2$를 품지 않는다.
:::

## 역사와 맥락

출처는 무한한 생성 집합을 허용하여 모든 가군이 자유 가군의 몫이라고 진술합니다. 이 사이트의 자유 가군은 유한한 길이의 기저를 갖는 것뿐이므로, 같은 정리를 유한생성 가군에 대해 적은 것이 (2)입니다. 유한생성 가군의 몫가군과, 부분가군과 몫가군이 모두 유한생성인 가군이 유한생성이라는 것은 [[quotient-module|몫가군]]의 (4)에 있고, 준동형의 상이 유한생성이라는 것은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 있습니다.

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_6$을 생성하는 열 $[1]$에 대하여 (1)의 $K$는?]
일차결합 사상은 $\mathbb{Z}^1$의 원소 $re_1$을 $r[1] = [r]$로 보내고, $[r] = [0]$인 것은 $6 \mid r$일 때이므로 $K = \{6ae_1 : a \in \mathbb{Z}\}$이다. (1)에 의해 $\mathbb{Z}^1/K \cong \mathbb{Z}_6$이다.
:::

:::check[$M = \{0\}$이면 (2)의 (b)와 (c)의 $n$으로 무엇을 쓸 수 있는가?]
길이 $0$인 열이 $\{0\}$을 생성하므로 $n = 0$을 쓸 수 있다. $R^0$은 영가군이고 영 준동형 $R^0 \to \{0\}$은 전사이며, $K = R^0$으로 $R^0/R^0 \cong \{0\}$이다. 어떤 $n$에서도 영 준동형 $R^n \to \{0\}$은 전사이므로 다른 $n$도 쓸 수 있다.
:::
