---
title: 가군의 유한 직합
title_en: Finite Direct Sum of Modules
aliases: [직합, 외부 직합, 빈 직합, 가군의 직합, 포함과 사영, direct sum of modules, external direct sum, empty direct sum]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 길이 n인 R-가군의 열 M₁, …, Mₙ의 직합 M₁ ⊕ ⋯ ⊕ Mₙ은 i번째 성분이 Mᵢ의 원소인 함수 전체에 성분마다의 덧셈과 스칼라배를 준 가군이다. n = 0이면 영가군이고, R을 n번 쓴 직합은 Rⁿ이다. 포함과 사영, 준동형 모으기, 성분마다의 준동형, 부분가군과 몫의 직합, 끝 인자 떼기와 이어 붙이기, 순서 바꾸기, 소멸 아이디얼을 정리한다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, mathematical-induction, group, finite-product-in-a-group, finite-direct-product, ring, ideal, finite-sums-in-a-ring, module, modules-vector-spaces-and-abelian-groups, matrix-over-a-ring, submodule, sum-and-intersection-of-submodules, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator]
sources:
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Direct Products 절의 Direct Products of Groups 소절: 'Direct Product'(def-dp-external), source/main.ptx:8857–8874; 주의 8882–8886; 'Direct Product of Groups is a Group'(thm-dp-a-group), 8888–8894. Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절: 기호 표 16400–16418; Module Presentations 소절의 'Diagonal Presentation'(lem-diagonal-presentation), 16743–16782. Classifications 절의 Elementary Divisors 소절: 'Sunzi's Remainder Theorem (Rings)'(thm-sunzis-remainder-theorem-rings), 17527–17561; 예 'Direct Sums and \\Z', 17578–17586. Canonical Forms 장, The Cayley-Hamilton Theorem 절: 'Cayley-Hamilton Theorem'(thm-cayley-hamilton)의 증명, 18284–18292"
    checked: original
    note: "출처는 첨자 집합 J 위의 군들의 직곱을 곱집합에 성분마다의 곱을 준 것으로 정의하고, 직합 ⊕_{α∈J} G_α 를 유한 개를 빼고는 성분이 항등원인 원소 전체로 정의한다(8857–8869). 이어 '직합은 유한 직곱과 같은 것이다'라고 적는다(8884). 이 항목은 유한 개의 가군만 다루고, 원소를 정의역이 {1, …, n} 인 함수로 정해 n = 0 의 빈 직합을 포함한다. 출처는 가군의 직합을 따로 정의하지 않고 기호 표에서 'M ⊕ N, Rⁿ' 을 한 줄에 적은 뒤(16412) 가군 장에서 ⊕ 를 쓴다. 'Diagonal Presentation' 의 증명은 R^m 에서 R/Rd₁ ⊕ ⋯ ⊕ R/Rd_n ⊕ R^{m−n} 으로 가는 g 를 성분마다 잉여류를 취하는 사상으로 정하고 그 핵을 계산한 뒤 제1 동형 정리를 쓴다(16760–16777). 이 항목의 (8)과 같은 길이다. 'Sunzi's Remainder Theorem (Rings)' 의 증명은 R 에서 R/I ⊕ R/J 로 가는 준동형을 g(r) = (r + I, r + J) 로 정한다(17547). 성분마다 준동형을 주어 직합으로 가는 준동형을 만드는 것으로, 이 항목의 (5)의 (ii)와 같은 꼴이다. 예 '$\\mathbb{Z}_2 \\oplus \\mathbb{Z}_3$에서 $\\mathbb{Z}_6$으로' 의 동형은 그 정리를 R = ℤ, I = 2ℤ, J = 3ℤ 에 쓴 R/(IJ) ≅ R/I ⊕ R/J 와 같고, 출처의 예 'Direct Sums and \\Z' 가 같은 정리로 ℤ/90 을 ℤ/9 ⊕ ℤ/2 ⊕ ℤ/5 로 나누는 것(17580)과 같은 발상이다. 출처는 직합의 덧셈과 스칼라배가 가군의 조건을 만족한다는 것을 군의 경우(thm-dp-a-group, 8888–8894)에만 진술한다. 'Cayley-Hamilton Theorem' 의 증명은 f_i 가 F[x]/(f_i(x)) 를 소멸시키는 다항식을 나누는 것과 f₁ | ⋯ | f_s 로부터 F[x]/(f₁(x)) ⊕ ⋯ ⊕ F[x]/(f_s(x)) 의 소멸 아이디얼이 f_s(x) 로 생성된다고 적는다(18290–18291). 이 항목의 (11)과 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}_4 \\oplus \\mathbb{Z}_6$의 소멸 아이디얼은?' 과 같은 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이라 하자. $R$-가군, 영원 $0_M$, 영가군은 [[module|가군]]의 것이고, 부분가군은 [[submodule|부분가군]]의 뜻, 부분가군의 열의 교집합은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다. $R$-준동형, 동형사상, $\cong$, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군 $M/N$과 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것, 소멸 아이디얼 $\operatorname{Ann}_R$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것을 가군의 덧셈군에 쓴 것이다. 아래에서 $n$, $m$은 $0$ 이상인 정수이다.

**직합.** 정의역이 $\{1, \dots, n\}$이고 각 $i$에서의 값 $M_i$가 $R$-가군인 [[function|함수]]를 길이 $n$인 **$R$-가군의 열**이라 하고 $M_1, \dots, M_n$으로 쓴다. 같은 가군이 여러 자리에 나와도 된다. 덧셈군 $(M_1, +), \dots, (M_n, +)$의 [[finite-direct-product|여러 군의 직곱]]의 집합, 곧 $M_1, \dots, M_n$ 가운데 어느 하나의 원소인 대상 전체의 집합을 $U$라 할 때 $\{1, \dots, n\}$에서 $U$로의 함수 $x$로서 모든 $i$에서 $x(i) \in M_i$인 것 전체의 집합에, 그 항목의 성분마다의 덧셈과, 모든 $i$에서 $(rx)(i) = r\,x(i)$인 스칼라배를 준 것을 $M_1, \dots, M_n$의 **직합**(direct sum)이라 하고
$$
M_1 \oplus \cdots \oplus M_n = \bigoplus_{i=1}^{n} M_i
$$
로 쓴다. 두 가군 $M$, $M'$의 직합은 $M \oplus M'$로 쓴다. $x(i)$를 $x$의 $i$번째 **성분**이라 하고 $x_i$로도 쓰며, $n \ge 1$이면 $x$를 $(x_1, \dots, x_n)$으로도 쓴다. 이것은 $i$에서의 값이 $x_i$인 함수이고 순서쌍이 아니다. $n = 0$이면 직합의 원소는 정의역이 공집합인 함수 하나뿐이고, 이 직합을 **빈 직합**이라 한다.

**$R^0$.** 자연수 $n$에 대한 $R^n$과 $e_1, \dots, e_n$은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이다. $R^0$은 $\{1, \dots, 0\} = \emptyset$에서 $R$로의 함수 전체의 집합, 곧 원소가 하나뿐인 집합으로 정하고 (3)에 의해 영가군으로 본다. $R^0$에는 $e_k$가 없고, 행렬의 크기에는 $0$을 쓰지 않는다.

**포함과 사영.** $1 \le k \le n$이면, 각 $y \in M_k$를 $k$번째 성분이 $y$이고 나머지 성분이 모두 영원인 원소로 보내는 함수 $\iota_k : M_k \to \bigoplus_{i=1}^{n} M_i$를 $k$번째 **포함**(inclusion)이라 하고, 각 $x$를 $x_k$로 보내는 함수 $\operatorname{pr}_k : \bigoplus_{i=1}^{n} M_i \to M_k$를 $k$번째 **사영**(projection)이라 한다.

다음이 성립한다. $M_1, \dots, M_n$은 길이 $n$인 $R$-가군의 열이다.

1. (가군) $\bigoplus_{i=1}^{n} M_i$는 $R$-가군이다. 그 영원은 모든 성분이 영원인 원소이고, $x$의 덧셈의 역원 $-x$는 모든 $i$에서 $(-x)_i = -x_i$인 원소이다. $x = y$인 것은 정확히 모든 $i$에서 $x_i = y_i$일 때이다. 덧셈군 $\bigl(\bigoplus_{i=1}^{n} M_i, +\bigr)$는 덧셈군들의 직곱 $\prod_{i=1}^{n} M_i$와 같은 군이다. 특히 $R = \mathbb{Z}$이고 모든 $M_i$가 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본 아벨군이면, 직합은 아벨군 $\prod_{i=1}^{n} M_i$를 같은 (2)로 $\mathbb{Z}$-가군으로 본 것과 같다.
2. ($n = 0$, $n = 1$) $n = 0$이면 직합은 영가군이다. $n = 1$이면 $\operatorname{pr}_1 : \bigoplus_{i=1}^{1} M_i \to M_1$은 동형사상이다.
3. ($R^n$) 모든 $i$에서 $M_i = R$([[module|가군]]의 (3)의 (i)로 본 $R$-가군)이면 $\bigoplus_{i=1}^{n} M_i$는 $R^n$과 같은 집합이고, 그 덧셈과 스칼라배는 $n \ge 1$이면 가군의 (3)의 (ii)의 $R$-가군 $R^n$의 것과 같다. $n \ge 1$이면 모든 $k$에서 $\iota_k(1) = e_k$이다. $R^0$은 영가군이다.
4. (포함과 사영) $1 \le k \le n$이면 $\iota_k$와 $\operatorname{pr}_k$는 $R$-준동형이고, $\operatorname{pr}_k \circ \iota_k = i_{M_k}$이며 $j \ne k$이면 $\operatorname{pr}_j \circ \iota_k$는 영 준동형이다. 따라서 $\iota_k$는 단사이고 $\operatorname{pr}_k$는 전사이다. 모든 $x \in \bigoplus_{i=1}^{n} M_i$에서
   $$
   x = \sum_{k=1}^{n} \iota_k(x_k)
   $$
   이다($n = 0$이면 오른쪽은 빈 합이다).
5. (준동형 모으기) $N$이 $R$-가군이라 하자.
   - (i) 정의역이 $\{1, \dots, n\}$이고 각 $k$에서의 값 $f_k$가 $R$-준동형 $M_k \to N$인 함수(**준동형의 열**) $f_1, \dots, f_n$이 주어지면, 각 $x$에서 값이 $\sum_{k=1}^{n} f_k(x_k)$인 함수 $f : \bigoplus_{i=1}^{n} M_i \to N$은 $R$-준동형이고 모든 $k$에서 $f \circ \iota_k = f_k$이다. 모든 $k$에서 $g \circ \iota_k = f_k$인 $R$-준동형 $g : \bigoplus_{i=1}^{n} M_i \to N$은 이 $f$뿐이다. $n = 0$이면 $f$는 영 준동형이다.
   - (ii) 준동형의 열 $g_1, \dots, g_n$이 각 $k$에서 $g_k : N \to M_k$이면, 각 $y \in N$을 모든 $k$에서 $k$번째 성분이 $g_k(y)$인 원소로 보내는 함수 $g : N \to \bigoplus_{i=1}^{n} M_i$는 $R$-준동형이고 모든 $k$에서 $\operatorname{pr}_k \circ g = g_k$이다. 모든 $k$에서 $\operatorname{pr}_k \circ h = g_k$인 $R$-준동형 $h : N \to \bigoplus_{i=1}^{n} M_i$는 이 $g$뿐이다.
6. (성분마다의 준동형) $N_1, \dots, N_n$도 길이 $n$인 $R$-가군의 열이고, 준동형의 열 $f_1, \dots, f_n$이 각 $k$에서 $f_k : M_k \to N_k$라 하자. 각 $x$를 모든 $k$에서 $k$번째 성분이 $f_k(x_k)$인 원소로 보내는 함수 $f : \bigoplus_{i=1}^{n} M_i \to \bigoplus_{i=1}^{n} N_i$는 $R$-준동형이다. $x \in \operatorname{Ker} f$인 것은 정확히 모든 $k$에서 $x_k \in \operatorname{Ker} f_k$일 때이고, $y \in \operatorname{Ran} f$인 것은 정확히 모든 $k$에서 $y_k \in \operatorname{Ran} f_k$일 때이다. $f$가 단사(전사, 동형사상)인 것은 정확히 모든 $f_k$가 단사(전사, 동형사상)일 때이다. 따라서 모든 $f_k$가 동형사상이면 $\bigoplus_{i=1}^{n} M_i \cong \bigoplus_{i=1}^{n} N_i$이다.
7. (부분가군의 직합) 길이 $n$인 $R$-가군의 열 $N_1, \dots, N_n$이 모든 $k$에서 $N_k$가 $M_k$의 부분가군([[submodule|부분가군]]의 (2)의 연산으로 본 가군)인 것이라 하자. 그러면 $\bigoplus_{i=1}^{n} N_i$는 $\bigoplus_{i=1}^{n} M_i$의 부분집합이고, 그 원소는 정확히 모든 $k$에서 $x_k \in N_k$인 $x \in \bigoplus_{i=1}^{n} M_i$이다. $\bigoplus_{i=1}^{n} N_i$는 $\bigoplus_{i=1}^{n} M_i$의 부분가군이고, 부분가군으로 제한한 덧셈과 스칼라배는 직합 $\bigoplus_{i=1}^{n} N_i$의 덧셈과 스칼라배와 같다.
8. (몫의 직합) (7)의 $N_1, \dots, N_n$에 대하여 $P = \bigoplus_{i=1}^{n} N_i$라 하자. 함수
   $$
   \Bigl(\bigoplus_{i=1}^{n} M_i\Bigr) / P \to \bigoplus_{i=1}^{n} (M_i / N_i)
   $$
   로서 각 $x + P$를 모든 $k$에서 $k$번째 성분이 $x_k + N_k$인 원소로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다. 이것은 (6)의 $f_k = \pi_{N_k}$로 만든 전사 준동형의 핵이 $P$이기 때문이다.
9. (끝 인자 떼기, 이어 붙이기, 영가군 빼기)
   - (i) $M_1, \dots, M_{n+1}$이 길이 $n + 1$인 $R$-가군의 열이면, 각 $x$를 첫째 성분이 $x'$이고 둘째 성분이 $x_{n+1}$인 원소로 보내는 함수
     $$
     \begin{aligned}
     &\bigoplus_{i=1}^{n+1} M_i \\
     &\quad \to \Bigl(\bigoplus_{i=1}^{n} M_i\Bigr) \oplus M_{n+1}
     \end{aligned}
     $$
     는 동형사상이다. 여기서 $x'$은 $x$를 $\{1, \dots, n\}$으로 [[adding-or-removing-an-element|제한]]한 것이고, $\bigoplus_{i=1}^{n} M_i$는 처음 $n$개의 직합이다.
   - (ii) $M_1, \dots, M_n$과 $N_1, \dots, N_m$이 $R$-가군의 열이고, $K_i = M_i$($1 \le i \le n$), $K_{n+j} = N_j$($1 \le j \le m$)인 길이 $n + m$인 열(두 열을 **이어 붙인 열**)을 $K_1, \dots, K_{n+m}$이라 하자. 각 원소 $(x, y)$를, $i \le n$에서 $i$번째 성분이 $x_i$이고 $n + j$번째 성분이 $y_j$인 원소로 보내는 함수
     $$
     \begin{aligned}
     &\Bigl(\bigoplus_{i=1}^{n} M_i\Bigr) \oplus \Bigl(\bigoplus_{j=1}^{m} N_j\Bigr) \\
     &\quad \to \bigoplus_{i=1}^{n+m} K_i
     \end{aligned}
     $$
     는 동형사상이다. 특히 $R^n \oplus R^m \cong R^{n+m}$이다.
   - (iii) $n \ge 1$이고 어떤 $l \in \{1, \dots, n\}$에서 $M_l$이 영가군이라 하자. $i < l$이면 $M_i$, $l \le i \le n - 1$이면 $M_{i+1}$을 값으로 하는 길이 $n - 1$인 열(**$l$번째를 뺀 열**)의 직합을 $D$라 하면, 각 $x$를 $i < l$이면 $i$번째 성분이 $x_i$, $l \le i \le n - 1$이면 $i$번째 성분이 $x_{i+1}$인 원소로 보내는 함수 $\bigoplus_{i=1}^{n} M_i \to D$는 동형사상이다.
10. (순서 바꾸기) $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면, 각 $x$를 합성 $x \circ \sigma$로 보내는 함수
    $$
    \bigoplus_{i=1}^{n} M_i \to \bigoplus_{i=1}^{n} M_{\sigma(i)}
    $$
    는 동형사상이다. 오른쪽은 $i$에서의 값이 $M_{\sigma(i)}$인 열의 직합이고, $x \circ \sigma$의 $i$번째 성분은 $x_{\sigma(i)}$이다.
11. (소멸 아이디얼) $x \in \bigoplus_{i=1}^{n} M_i$이면 $rx = 0$인 것은 정확히 모든 $k$에서 $rx_k = 0_{M_k}$일 때이다. 따라서 $n \ge 1$이면
    $$
    \begin{aligned}
    \operatorname{Ann}_R(x) &= \operatorname{Ann}_R(x_1) \cap \cdots \\
    &\quad \cap \operatorname{Ann}_R(x_n)
    \end{aligned}
    $$
    이고
    $$
    \begin{aligned}
    &\operatorname{Ann}_R\Bigl(\bigoplus_{i=1}^{n} M_i\Bigr) \\
    &\quad = \operatorname{Ann}_R(M_1) \cap \cdots \\
    &\qquad \cap \operatorname{Ann}_R(M_n)
    \end{aligned}
    $$
    이다. 오른쪽은 [[ideal|아이디얼]]을 $R$-가군 $R$의 부분가군([[submodule|부분가군]]의 (6))으로 본 열의 교집합이다. 특히 $\operatorname{Ann}_R(M \oplus M') = \operatorname{Ann}_R(M) \cap \operatorname{Ann}_R(M')$이다. $n = 0$이면 $\operatorname{Ann}_R\bigl(\bigoplus_{i=1}^{0} M_i\bigr) = R$이다.
:::

:::english
Let $R$ be a commutative ring with identity. $R$-modules, the zero $0_M$ and zero modules are those of the entry on modules; submodules are in the sense of the entry on submodules, and intersections of sequences of submodules are those of the entry on sums and intersections of submodules. $R$-homomorphisms, isomorphisms, $\cong$ and the identity $i_M$ are those of the entry on module homomorphisms; $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images; quotient modules $M/N$ and the canonical homomorphism $\pi_N$ are those of the entry on quotient modules; the annihilator $\operatorname{Ann}_R$ is that of the entry on cyclic modules and annihilators. Sums $\sum$ are those of the entry on finite sums in a ring, applied to additive groups of modules. Below, $n$, $m$ are integers $\ge 0$.

**Direct sum.** A function with domain $\{1, \dots, n\}$ whose value $M_i$ at each $i$ is an $R$-module is a **sequence of $R$-modules** of length $n$, written $M_1, \dots, M_n$; the same module may occur at several places. Let $U$ be the set of objects that belong to one of $M_1, \dots, M_n$. The set of functions $x$ from $\{1, \dots, n\}$ to $U$ with $x(i) \in M_i$ for all $i$ (the set of the direct product of the additive groups $(M_i, +)$), with the componentwise addition of that entry and the scalar multiplication $(rx)(i) = r\,x(i)$ for all $i$, is the **direct sum** of $M_1, \dots, M_n$, written $M_1 \oplus \cdots \oplus M_n = \bigoplus_{i=1}^{n} M_i$. The direct sum of two modules $M$, $M'$ is written $M \oplus M'$. $x(i)$ is the $i$-th **component** of $x$, also written $x_i$, and for $n \ge 1$ we also write $x$ as $(x_1, \dots, x_n)$; this is the function with value $x_i$ at $i$, not an ordered pair. If $n = 0$ the direct sum has exactly one element, the function with empty domain, and is called the **empty direct sum**.

**$R^0$.** For a natural number $n$, $R^n$ and $e_1, \dots, e_n$ are those of the entry on matrices over a commutative ring. $R^0$ is defined as the set of functions from $\{1, \dots, 0\} = \emptyset$ to $R$, a one-element set, regarded as a zero module by (3). $R^0$ has no $e_k$, and $0$ is not used as a size of matrices.

**Inclusions and projections.** For $1 \le k \le n$, the function $\iota_k : M_k \to \bigoplus_{i=1}^{n} M_i$ sending $y$ to the element whose $k$-th component is $y$ and whose other components are zero is the $k$-th **inclusion**, and the function $\operatorname{pr}_k : \bigoplus_{i=1}^{n} M_i \to M_k$ sending $x$ to $x_k$ is the $k$-th **projection**.

Let $M_1, \dots, M_n$ be a sequence of $R$-modules of length $n$.

1. (Module) $\bigoplus_{i=1}^{n} M_i$ is an $R$-module. Its zero is the element all of whose components are zero, and $-x$ has components $(-x)_i = -x_i$. $x = y$ exactly when $x_i = y_i$ for all $i$. The additive group of the direct sum is the same group as the direct product $\prod_{i=1}^{n} M_i$ of the additive groups. In particular, if $R = \mathbb{Z}$ and every $M_i$ is an abelian group regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups, the direct sum is the abelian group $\prod_{i=1}^{n} M_i$ regarded as a $\mathbb{Z}$-module by the same (2).
2. ($n = 0$, $n = 1$) If $n = 0$ the direct sum is a zero module. If $n = 1$, $\operatorname{pr}_1 : \bigoplus_{i=1}^{1} M_i \to M_1$ is an isomorphism.
3. ($R^n$) If $M_i = R$ for all $i$ ($R$ regarded as an $R$-module by (3)(i) of the entry on modules), then $\bigoplus_{i=1}^{n} M_i$ is the same set as $R^n$, and for $n \ge 1$ its addition and scalar multiplication are those of the $R$-module $R^n$ of (3)(ii) of that entry. For $n \ge 1$, $\iota_k(1) = e_k$ for all $k$. $R^0$ is a zero module.
4. (Inclusions and projections) For $1 \le k \le n$, $\iota_k$ and $\operatorname{pr}_k$ are $R$-homomorphisms, $\operatorname{pr}_k \circ \iota_k = i_{M_k}$, and $\operatorname{pr}_j \circ \iota_k$ is the zero homomorphism for $j \ne k$. Hence $\iota_k$ is injective and $\operatorname{pr}_k$ is surjective. For all $x$, $x = \sum_{k=1}^{n} \iota_k(x_k)$ (an empty sum if $n = 0$).
5. (Assembling homomorphisms) Let $N$ be an $R$-module.
   - (i) Given a function with domain $\{1, \dots, n\}$ whose value $f_k$ at each $k$ is an $R$-homomorphism $M_k \to N$ (a **sequence of homomorphisms**) $f_1, \dots, f_n$, the function $f : \bigoplus_{i=1}^{n} M_i \to N$ with value $\sum_{k=1}^{n} f_k(x_k)$ at $x$ is an $R$-homomorphism and $f \circ \iota_k = f_k$ for all $k$. It is the only $R$-homomorphism $g$ with $g \circ \iota_k = f_k$ for all $k$. If $n = 0$, $f$ is the zero homomorphism.
   - (ii) Given a sequence of homomorphisms $g_k : N \to M_k$, the function $g : N \to \bigoplus_{i=1}^{n} M_i$ sending $y$ to the element whose $k$-th component is $g_k(y)$ for all $k$ is an $R$-homomorphism with $\operatorname{pr}_k \circ g = g_k$ for all $k$, and it is the only $R$-homomorphism $h$ with $\operatorname{pr}_k \circ h = g_k$ for all $k$.
6. (Componentwise homomorphisms) Let $N_1, \dots, N_n$ be another sequence of $R$-modules of length $n$ and $f_1, \dots, f_n$ a sequence of homomorphisms with $f_k : M_k \to N_k$. The function $f : \bigoplus_{i=1}^{n} M_i \to \bigoplus_{i=1}^{n} N_i$ sending $x$ to the element with $k$-th component $f_k(x_k)$ is an $R$-homomorphism. $x \in \operatorname{Ker} f$ exactly when $x_k \in \operatorname{Ker} f_k$ for all $k$, and $y \in \operatorname{Ran} f$ exactly when $y_k \in \operatorname{Ran} f_k$ for all $k$. $f$ is injective (surjective, an isomorphism) exactly when every $f_k$ is. Hence, if every $f_k$ is an isomorphism, $\bigoplus_{i=1}^{n} M_i \cong \bigoplus_{i=1}^{n} N_i$.
7. (Direct sums of submodules) Let $N_1, \dots, N_n$ be a sequence of $R$-modules of length $n$ such that $N_k$ is a submodule of $M_k$ (regarded as a module with the operations of (2) of the entry on submodules) for all $k$. Then $\bigoplus_{i=1}^{n} N_i$ is a subset of $\bigoplus_{i=1}^{n} M_i$, and its elements are exactly the $x \in \bigoplus_{i=1}^{n} M_i$ with $x_k \in N_k$ for all $k$. It is a submodule of $\bigoplus_{i=1}^{n} M_i$, and the restricted addition and scalar multiplication are those of the direct sum $\bigoplus_{i=1}^{n} N_i$.
8. (Direct sums of quotients) For $N_1, \dots, N_n$ as in (7) let $P = \bigoplus_{i=1}^{n} N_i$. There is exactly one function $\bigl(\bigoplus_{i=1}^{n} M_i\bigr)/P \to \bigoplus_{i=1}^{n} (M_i/N_i)$ sending $x + P$ to the element with $k$-th component $x_k + N_k$ for all $k$, and it is an isomorphism. This is because $P$ is the kernel of the surjective homomorphism made by (6) from $f_k = \pi_{N_k}$.
9. (Detaching the last factor, concatenating, deleting zero modules)
   - (i) If $M_1, \dots, M_{n+1}$ is a sequence of $R$-modules of length $n + 1$, the function $\bigoplus_{i=1}^{n+1} M_i \to \bigl(\bigoplus_{i=1}^{n} M_i\bigr) \oplus M_{n+1}$ sending $x$ to the element with first component $x'$ and second component $x_{n+1}$ is an isomorphism. Here $x'$ is the restriction of $x$ to $\{1, \dots, n\}$, and $\bigoplus_{i=1}^{n} M_i$ is the direct sum of the first $n$ modules.
   - (ii) Let $M_1, \dots, M_n$ and $N_1, \dots, N_m$ be sequences of $R$-modules and $K_1, \dots, K_{n+m}$ the sequence of length $n + m$ with $K_i = M_i$ ($1 \le i \le n$) and $K_{n+j} = N_j$ ($1 \le j \le m$) (the **concatenation**). The function $\bigl(\bigoplus_{i=1}^{n} M_i\bigr) \oplus \bigl(\bigoplus_{j=1}^{m} N_j\bigr) \to \bigoplus_{i=1}^{n+m} K_i$ sending $(x, y)$ to the element whose $i$-th component is $x_i$ for $i \le n$ and whose $(n + j)$-th component is $y_j$ is an isomorphism. In particular $R^n \oplus R^m \cong R^{n+m}$.
   - (iii) Let $n \ge 1$ and suppose $M_l$ is a zero module for some $l \in \{1, \dots, n\}$. Let $D$ be the direct sum of the sequence of length $n - 1$ with value $M_i$ for $i < l$ and $M_{i+1}$ for $l \le i \le n - 1$ (the **sequence with the $l$-th deleted**). The function $\bigoplus_{i=1}^{n} M_i \to D$ sending $x$ to the element whose $i$-th component is $x_i$ for $i < l$ and $x_{i+1}$ for $l \le i \le n - 1$ is an isomorphism.
10. (Reordering) If $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection, the function $\bigoplus_{i=1}^{n} M_i \to \bigoplus_{i=1}^{n} M_{\sigma(i)}$ sending $x$ to the composite $x \circ \sigma$ is an isomorphism. The right side is the direct sum of the sequence with value $M_{\sigma(i)}$ at $i$, and the $i$-th component of $x \circ \sigma$ is $x_{\sigma(i)}$.
11. (Annihilators) For $x \in \bigoplus_{i=1}^{n} M_i$, $rx = 0$ exactly when $rx_k = 0_{M_k}$ for all $k$. Hence, for $n \ge 1$, $\operatorname{Ann}_R(x) = \operatorname{Ann}_R(x_1) \cap \cdots \cap \operatorname{Ann}_R(x_n)$ and $\operatorname{Ann}_R\bigl(\bigoplus_{i=1}^{n} M_i\bigr) = \operatorname{Ann}_R(M_1) \cap \cdots \cap \operatorname{Ann}_R(M_n)$, where the right sides are intersections of sequences of ideals regarded as submodules of the $R$-module $R$ ((6) of the entry on submodules). In particular $\operatorname{Ann}_R(M \oplus M') = \operatorname{Ann}_R(M) \cap \operatorname{Ann}_R(M')$. If $n = 0$, $\operatorname{Ann}_R\bigl(\bigoplus_{i=1}^{0} M_i\bigr) = R$.
:::

## 직관

직합은 가군 여러 개를 나란히 놓고 자리마다 따로 계산하는 가군입니다. 원소는 자리마다 그 자리의 가군에서 원소를 하나씩 고른 것이고, 더하기와 스칼라배는 자리마다 합니다. $R$을 $n$번 나란히 놓으면 $R^n$이 되므로, 직합은 $R^n$의 "자리마다 다른 가군을 놓아도 되는" 판입니다. 덧셈만 보면 군론의 여러 군의 직곱과 같은 군이고, 가군에서 새로 정할 것은 스칼라배 하나입니다.

직합으로 들어가고 나오는 준동형은 성분으로 다룹니다. 직합에서 나가는 준동형은 각 자리에서 나가는 준동형을 모아 더한 것이고((5)의 (i)), 직합으로 들어가는 준동형은 각 자리로 들어가는 준동형을 나란히 놓은 것입니다((5)의 (ii)). 자리마다 동형이면 직합도 동형이고((6)), 괄호를 치는 방식(9)이나 자리의 순서(10)를 바꾸어도, 영가군인 자리를 빼도 동형인 가군을 얻습니다. 스칼라 $r$가 직합의 원소를 지우는 것은 모든 성분을 지울 때이므로, 직합의 소멸 아이디얼은 성분들의 소멸 아이디얼의 교집합입니다((11)).

## 증명

:::idea
모든 것은 "두 원소가 같은 것은 성분이 모두 같을 때"라는 함수의 같음과, 연산이 성분마다 정해진다는 것에서 나온다. 가군의 조건, 준동형의 조건, 핵과 상은 성분마다 확인하고, 동형사상은 역함수를 성분으로 적어 보인다.
:::

:::hint
(4)의 $x = \sum_k \iota_k(x_k)$는 양쪽의 $j$번째 성분을 사영 $\operatorname{pr}_j$로 비교한다. $\operatorname{pr}_j$가 준동형이므로 합의 성분은 성분의 합이다.
:::

:::hint
(8)은 (6)을 $f_k = \pi_{N_k}$에 쓰고 제1 동형 정리를 쓴다.
:::

:::proof
아래에서 $\bigoplus = \bigoplus_{i=1}^{n} M_i$로 줄여 쓴다. 직합의 원소는 정의역이 $\{1, \dots, n\}$인 함수이므로 [[function|함수]]의 같음에 의해 두 원소 $x$, $y$가 같은 것은 정확히 모든 $i$에서 $x_i = y_i$일 때이다. 이것을 아래에서 "성분 비교"라 한다.

**1의 증명.** [[finite-direct-product|여러 군의 직곱]]의 (1)에 의해 성분마다의 덧셈으로 $\prod_{i=1}^{n} M_i$는 아벨군이고, 항등원은 모든 성분이 영원인 원소, $x$의 역원은 성분마다의 역원이다. 직합의 집합과 덧셈은 이 군의 것 그대로이다. $r \in R$이고 $x \in \bigoplus$이면 모든 $i$에서 $r\,x_i \in M_i$이므로 $rx$는 $\bigoplus$의 원소이고, 스칼라배는 $R \times \bigoplus \to \bigoplus$인 함수이다. [[module|가군]]의 정의의 스칼라배의 조건 (i)–(iv)는 성분 비교로 각 $M_i$의 조건에서 나온다. 예컨대 $r, s \in R$이면 모든 $i$에서 $(r(sx))_i = r(s x_i) = (rs)x_i = ((rs)x)_i$이고, $(r(x + y))_i = r(x_i + y_i) = rx_i + ry_i = (rx + ry)_i$이며, $(r + s)x$와 $1x$도 같은 방식이다. 따라서 $\bigoplus$는 $R$-가군이다. 마지막 문장은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 아벨군 위의 $\mathbb{Z}$-가군 구조가 하나뿐이기 때문이다.

**2의 증명.** $n = 0$이면 $\bigoplus$는 원소가 하나인 $R$-가군이므로 가군의 (4)의 영가군이다. $n = 1$이면 $\operatorname{pr}_1$은 (4)에 의해 $R$-준동형이고, $\bigoplus$의 원소는 $\{1\}$ 위의 함수이므로 성분 비교에 의해 단사이며, 각 $y \in M_1$에 대하여 $1$에서의 값이 $y$인 함수가 원상이므로 전사이다.

**3의 증명.** $U = R$이므로 $\bigoplus$는 $\{1, \dots, n\}$에서 $R$로의 함수 전체, 곧 [[matrix-over-a-ring|가환환 위의 행렬]]의 $R^n$($n = 0$이면 위에서 정한 $R^0$)과 같은 집합이다. 덧셈과 스칼라배는 양쪽 모두 성분마다 $R$의 덧셈과 곱셈으로 정해지므로 같다. $\iota_k(1)$은 $k$번째 성분이 $1$이고 나머지가 $0$인 함수이므로 $e_k$이다. $R^0$은 (2)에 의해 영가군이다.

**4의 증명.** $\iota_k(y + y')$와 $\iota_k(y) + \iota_k(y')$는 $k$번째 성분이 $y + y'$이고 나머지 성분이 $0 + 0 = 0$이므로 같고, $\iota_k(ry)$와 $r\iota_k(y)$는 $k$번째 성분이 $ry$이고 나머지 성분이 $r0 = 0$([[module|가군]]의 (1)의 (i))이므로 같다. $\operatorname{pr}_k(x + y) = x_k + y_k$, $\operatorname{pr}_k(rx) = rx_k$는 연산의 정의이다. 따라서 둘 다 [[module-homomorphism|가군 준동형]]이다. $\operatorname{pr}_k(\iota_k(y)) = y$이고, $j \ne k$이면 $\operatorname{pr}_j(\iota_k(y)) = 0$이다. $\operatorname{pr}_k \circ \iota_k$가 항등함수이므로 $\iota_k$는 단사이고 $\operatorname{pr}_k$는 전사이다.

$x \in \bigoplus$와 $j \in \{1, \dots, n\}$을 잡자. $\operatorname{pr}_j$는 덧셈군의 군 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해
$$
\begin{aligned}
\operatorname{pr}_j\Bigl(\sum_{k=1}^{n} \iota_k(x_k)\Bigr) &= \sum_{k=1}^{n} \operatorname{pr}_j(\iota_k(x_k)) \\
&= x_j
\end{aligned}
$$
이다. 마지막 등호는 $k \ne j$인 항이 모두 $0$이므로 같은 항목의 (6)의 (v)이다. 성분 비교로 $x = \sum_{k=1}^{n} \iota_k(x_k)$이다. $n = 0$이면 $\bigoplus$의 원소가 하나뿐이므로 $x$는 영원, 곧 빈 합이다.

**5의 증명.** (i) $f(x + y) = \sum_k f_k(x_k + y_k) = \sum_k (f_k(x_k) + f_k(y_k)) = f(x) + f(y)$이다. 가운데 등호는 $f_k$가 준동형이기 때문이고, 마지막은 환의 유한 합의 (6)의 (i)이다. $f(rx) = \sum_k f_k(rx_k) = \sum_k r f_k(x_k) = r f(x)$이고, 마지막 등호는 [[module|가군]]의 (2)의 (i)이다. $y \in M_k$이면 $\iota_k(y)$의 성분은 $k$번째가 $y$, 나머지가 $0$이므로 $f(\iota_k(y)) = f_k(y) + \sum_{j \ne k} f_j(0) = f_k(y)$이다(환의 유한 합의 (6)의 (v)). $g$가 준동형이고 모든 $k$에서 $g \circ \iota_k = f_k$이면 (4)와 환의 유한 합의 (7)에 의해
$$
\begin{aligned}
g(x) &= g\Bigl(\sum_{k=1}^{n} \iota_k(x_k)\Bigr) \\
&= \sum_{k=1}^{n} g(\iota_k(x_k)) \\
&= \sum_{k=1}^{n} f_k(x_k) = f(x)
\end{aligned}
$$
이다. $n = 0$이면 $f$의 값은 빈 합 $0_N$뿐이다.

(ii) $g(y)$의 $k$번째 성분 $g_k(y)$는 $M_k$의 원소이므로 $g(y) \in \bigoplus$이다. $g(y + y')$와 $g(y) + g(y')$는 $k$번째 성분이 $g_k(y + y') = g_k(y) + g_k(y')$로 같고, $g(ry)$와 $rg(y)$도 같은 방식으로 같다. $\operatorname{pr}_k(g(y)) = g_k(y)$는 정의이다. $h$가 모든 $k$에서 $\operatorname{pr}_k \circ h = g_k$이면 $h(y)$와 $g(y)$의 $k$번째 성분이 모두 $g_k(y)$이므로 성분 비교로 $h = g$이다.

**6의 증명.** $f$가 준동형인 것은 (5)의 (ii)를 $N = \bigoplus$와 $g_k = f_k \circ \operatorname{pr}_k$에 쓴 것이다(준동형의 합성은 [[module-homomorphism|가군 준동형]]의 (3)). $f(x) = 0$인 것은 성분 비교로 모든 $k$에서 $f_k(x_k) = 0$일 때이다. $y \in \operatorname{Ran} f$이면 $y = f(x)$이므로 $y_k = f_k(x_k) \in \operatorname{Ran} f_k$이다. 거꾸로 모든 $k$에서 $y_k \in \operatorname{Ran} f_k$이면 원상의 집합 $\{z \in M_k : f_k(z) = y_k\}$가 모두 공집합이 아니지만, 원상을 자리마다 하나씩 고르지 않고 다음과 같이 귀납으로 보인다. 명제 "$\{1, \dots, j\}$의 모든 $k$에서 $y_k = f_k(x_k)$인 $x \in \bigoplus$가 있다"($0 \le j \le n$)는 $j = 0$이면 $x = 0$으로 참이다. $j < n$에서 참이고 $x$가 그런 원소이면 $y_{j+1} = f_{j+1}(z)$인 $z \in M_{j+1}$이 있고, $x$의 $j+1$번째 성분을 $z$로 바꾼 원소 $x + \iota_{j+1}(z - x_{j+1})$이 $j + 1$에서의 명제를 만족한다. $j = n$이면 $f(x) = y$이다.

[[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $f$가 단사인 것은 $\operatorname{Ker} f = \{0\}$일 때이다. 위의 핵의 기술에 의해 이것은 모든 $k$에서 $\operatorname{Ker} f_k = \{0\}$인 것과 같다. 모든 $\operatorname{Ker} f_k = \{0\}$이면 핵은 $\{0\}$이다. 거꾸로 $\operatorname{Ker} f = \{0\}$이고 $z \in \operatorname{Ker} f_k$이면 $\iota_k(z) \in \operatorname{Ker} f$이므로 $\iota_k(z) = 0$이고 $\iota_k$가 단사이므로 $z = 0$이다. 전사도 같다: 모든 $f_k$가 전사이면 위의 상의 기술에 의해 $f$가 전사이고, $f$가 전사이고 $w \in N_k$이면 $\iota_k(w) = f(x)$인 $x$가 있어 $w = f_k(x_k)$이다. 동형사상은 전단사인 준동형이므로 앞의 둘에서 나온다.

**7의 증명.** $N_1, \dots, N_n$ 가운데 어느 하나의 원소인 대상은 $M_1, \dots, M_n$ 가운데 어느 하나의 원소이므로, $\bigoplus_{i=1}^{n} N_i$의 원소 $x$는 모든 $k$에서 $x_k \in N_k \subseteq M_k$인 함수이고, [[function|함수]]의 공역은 선언하기 나름이므로 $\bigoplus$의 원소이다. 거꾸로 $x \in \bigoplus$가 모든 $k$에서 $x_k \in N_k$이면 같은 까닭으로 $x \in \bigoplus_{i=1}^{n} N_i$이다. 이 집합은 (6)의 준동형 $f$를 $f_k = \pi_{N_k}$로 만들었을 때의 핵이다. $x_k \in N_k$인 것은 정확히 $\pi_{N_k}(x_k) = N_k$일 때이기 때문이다([[quotient-module|몫가군]]의 (3)). 따라서 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 부분가군이다. 제한한 연산은 성분마다 $M_k$의 연산이고, [[submodule|부분가군]]의 (2)에 의해 $N_k$의 연산은 $M_k$의 연산을 제한한 것이므로 직합 $\bigoplus_{i=1}^{n} N_i$의 연산과 같다.

**8의 증명.** (6)을 $f_k = \pi_{N_k} : M_k \to M_k/N_k$에 쓰자. 몫가군의 (3)에 의해 모든 $\pi_{N_k}$는 전사이므로 (6)의 $f$는 전사이고, 7의 증명에서 본 것처럼 $\operatorname{Ker} f = P$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 함수 $\bigoplus / P \to \operatorname{Ran} f$로서 모든 $x$에서 $x + P$를 $f(x)$로 보내는 것이 정확히 하나 있고 그것은 동형사상이다. $\operatorname{Ran} f = \bigoplus_{i=1}^{n}(M_i/N_i)$이고 $f(x)$의 $k$번째 성분은 $x_k + N_k$이다.

**9의 증명.** (i) 함수를 $\phi$라 하자. $\phi(x)$의 첫째 성분 $x'$은 처음 $n$개의 직합의 원소이고 둘째 성분 $x_{n+1}$은 $M_{n+1}$의 원소이다. 성분마다 연산을 하므로 $(x + y)' = x' + y'$, $(rx)' = rx'$이고, 따라서 $\phi$는 준동형이다. $\phi(x) = \phi(y)$이면 $x' = y'$이고 $x_{n+1} = y_{n+1}$이므로 성분 비교로 $x = y$이다. 처음 $n$개의 직합의 원소 $u$와 $v \in M_{n+1}$에 대하여 $i \le n$에서 $u_i$, $n + 1$에서 $v$를 값으로 하는 함수 $x$는 $\phi(x) = (u, v)$이므로 $\phi$는 전사이다.

(ii) 함수를 $\psi$라 하자. 성분마다 연산을 하므로 $\psi$는 준동형이다. $\psi(x, y) = 0$이면 모든 $x_i$와 $y_j$가 $0$이므로 $(x, y) = 0$이고, $\psi$는 단사이다. $z \in \bigoplus_{i=1}^{n+m} K_i$이면 $x_i = z_i$, $y_j = z_{n+j}$로 둔 $(x, y)$가 $\psi(x, y) = z$를 만족하므로 전사이다. 모든 $M_i$와 $N_j$가 $R$이면 모든 $K_i$가 $R$이므로 (3)에 의해 $R^n \oplus R^m \cong R^{n+m}$이다.

(iii) 함수를 $\delta$라 하자. 성분마다 연산을 하므로 $\delta$는 준동형이다. $\delta(x) = 0$이면 $l$과 다른 모든 $i$에서 $x_i = 0$이고 $x_l \in M_l = \{0\}$이므로 $x = 0$이다. $D$의 원소 $w$에 대하여 $i < l$에서 $w_i$, $l$에서 $0$, $l < i \le n$에서 $w_{i-1}$을 값으로 하는 원소 $x$가 $\delta(x) = w$를 만족한다.

**10의 증명.** $x \in \bigoplus$이면 모든 $i$에서 $(x \circ \sigma)(i) = x_{\sigma(i)} \in M_{\sigma(i)}$이므로 $x \circ \sigma$는 오른쪽 직합의 원소이다. 성분마다 연산을 하므로 $(x + y) \circ \sigma = x \circ \sigma + y \circ \sigma$이고 $(rx) \circ \sigma = r(x \circ \sigma)$이다. $\sigma$의 [[inverse-function|역함수]] $\sigma^{-1}$에 대하여 오른쪽 직합의 원소 $w$를 $w \circ \sigma^{-1}$로 보내는 함수가 있다. $w \circ \sigma^{-1}$의 $j$번째 성분 $w(\sigma^{-1}(j))$는 $M_{\sigma(\sigma^{-1}(j))} = M_j$의 원소이기 때문이다. [[function-composition|합성]]의 결합법칙에 의해 두 함수는 서로의 역함수이므로 첫 함수는 전단사이다.

**11의 증명.** $rx$의 $k$번째 성분은 $rx_k$이고 영원의 성분은 모두 영원이므로, 성분 비교로 $rx = 0$인 것은 모든 $k$에서 $rx_k = 0$일 때이다. $n \ge 1$이면 이것은 $r$가 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 뜻에서 $\operatorname{Ann}_R(x_1) \cap \cdots \cap \operatorname{Ann}_R(x_n)$에 드는 것과 같다. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (1)에 의해 이 소멸 아이디얼들은 아이디얼, 곧 $R$-가군 $R$의 부분가군이다. $r \in \operatorname{Ann}_R(\bigoplus)$이면 모든 $k$와 $z \in M_k$에서 $r\iota_k(z) = 0$이므로 $\iota_k(rz) = 0$이고 $rz = 0$이다. 곧 $r \in \operatorname{Ann}_R(M_k)$이다. 거꾸로 $r$가 모든 $\operatorname{Ann}_R(M_k)$에 들면 모든 $x$에서 모든 $rx_k = 0$이므로 $rx = 0$이다. $n = 0$이면 직합이 영가군이므로 순환 가군과 소멸 아이디얼의 (1)에 의해 소멸 아이디얼은 $R$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z} \oplus \mathbb{Z}_4$에서의 계산]
$M_1 = \mathbb{Z}$, $M_2 = \mathbb{Z}_4$인 $\mathbb{Z}$-가군의 직합에서 $x = (3, [1])$, $y = (-5, [3])$이면 $x + y = (-2, [0])$이고 $2x = (6, [2])$, $4x = (12, [0])$이다. (11)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(x) = \operatorname{Ann}_{\mathbb{Z}}(3) \cap \operatorname{Ann}_{\mathbb{Z}}([1]) = \{0\} \cap 4\mathbb{Z} = \{0\}$이고, $\operatorname{Ann}_{\mathbb{Z}}((0, [2])) = \mathbb{Z} \cap 2\mathbb{Z} = 2\mathbb{Z}$이다. 가군 전체의 소멸 아이디얼은 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}) \cap \operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}_4) = \{0\} \cap 4\mathbb{Z} = \{0\}$이다. 여기서 $\operatorname{Ann}_{\mathbb{Z}}(3) = \{0\}$인 것은 $3r = 0$인 정수 $r$가 $0$뿐이기 때문이고, $\mathbb{Z}_4$의 원소의 소멸 아이디얼은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (9)의 (ii)에 의해 그 위수의 배수 전체이다.
:::

:::example[$\mathbb{Z}_2 \oplus \mathbb{Z}_3$에서 $\mathbb{Z}_6$으로]
(5)의 (ii)를 $N = \mathbb{Z}$, $g_1(a) = [a]_2$, $g_2(a) = [a]_3$에 쓰면 $\mathbb{Z} \to \mathbb{Z}_2 \oplus \mathbb{Z}_3$, $a$를 $([a]_2, [a]_3)$으로 보내는 $\mathbb{Z}$-준동형 $g$가 있다. 직합의 여섯 원소 $([0], [0])$, $([1], [0])$, $([0], [1])$, $([1], [1])$, $([0], [2])$, $([1], [2])$는 차례로 $g(0)$, $g(3)$, $g(4)$, $g(1)$, $g(2)$, $g(5)$이므로 $g$는 전사이다. 핵은 $2$와 $3$이 모두 나누는 정수 전체 $6\mathbb{Z}$이다. 따라서 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 몫가군 $\mathbb{Z}/6\mathbb{Z}$는 $\mathbb{Z}_2 \oplus \mathbb{Z}_3$과 동형이다.
:::

:::counterexample[$\mathbb{Z} \oplus \mathbb{Z}$의 대각선은 성분 부분가군의 직합 꼴이 아니다]
$\Delta = \{(a, a) : a \in \mathbb{Z}\}$는 $\mathbb{Z} \oplus \mathbb{Z}$의 부분가군이다. 그러나 (7)의 꼴 $N_1 \oplus N_2$($N_1$, $N_2$는 $\mathbb{Z}$의 부분가군)가 아니다. 그런 꼴이면 $(1, 1) \in \Delta$에서 $1 \in N_1$이고 $1 \in N_2$이므로 $N_1 = N_2 = \mathbb{Z}$가 되어 $(1, 0) \in N_1 \oplus N_2 = \Delta$이어야 하는데, $(1, 0)$은 두 성분이 달라 $\Delta$에 들지 않는다. 직합의 부분가군이 모두 성분마다의 부분가군을 모은 것은 아니다.
:::

## 역사와 맥락

출처는 군의 직곱과 직합을 첨자 집합이 무한할 수도 있는 경우까지 정의하고, 유한 개일 때는 둘이 같다고 적습니다. 이 사이트는 유한 직합만 다룹니다. 원소를 정의역이 $\{1, \dots, n\}$인 함수로 정하므로 $R^n$의 원소와 같은 대상이 되고, $n = 0$의 빈 직합이 자연스럽게 영가군 $R^0$이 됩니다.

선형대수 쪽의 항목 "일차독립인 부분공간들"은 부분공간들의 합에 직합 기호를 두지 않았습니다. 이 항목의 $\oplus$는 가군의 직합이고, 선형대수 강의의 벡터공간 항목의 확인 질문이 다른 덧셈의 이름으로 쓴 $\oplus$와는 관계가 없습니다.

## 확인 질문

:::check[$R$-가군 $M$에 대하여 $R^0 \oplus M$은 $M$과 동형인가?]
그렇다. $R^0$은 영가군이므로 (9)의 (iii)을 $n = 2$, $l = 1$에 쓰면 $R^0 \oplus M$은 길이 $1$인 열 $M$의 직합과 동형이고, (2)에 의해 그것은 $\operatorname{pr}_1$로 $M$과 동형이다. 동형사상은 $(0, x)$를 $x$로 보낸다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_4 \oplus \mathbb{Z}_6$의 소멸 아이디얼은?]
(11)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}_4) \cap \operatorname{Ann}_{\mathbb{Z}}(\mathbb{Z}_6) = 4\mathbb{Z} \cap 6\mathbb{Z} = 12\mathbb{Z}$이다. $4$와 $6$이 모두 나누는 정수는 $12$의 배수이기 때문이다.
:::
