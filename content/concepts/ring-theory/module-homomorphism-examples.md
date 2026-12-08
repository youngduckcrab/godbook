---
title: 가군 준동형의 예
title_en: Examples of Module Homomorphisms
aliases: [스칼라를 곱하는 사상, 곱하는 사상, multiplication map, homomorphisms out of R, homomorphisms out of R^n]
kind: proposition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 스칼라 a 를 곱하는 사상은 R-준동형이고 그 핵과 상을 구한다. R 에서 나가는 준동형은 1 의 값으로, Rⁿ 에서 나가는 준동형은 e₁, …, eₙ 의 값으로 정해지며 그 값은 마음대로 정할 수 있다. ℤₙ 에서 ℤₘ 으로 가는 ℤ-준동형을 모두 구한다.
requires: [function, injective-surjective-bijective, divisibility, integers-modulo-n, number-groups, group-homomorphism, homomorphism-kernel-and-image, quotient-group, homomorphism-through-a-quotient, ring, integral-domain, ideal, matrix-over-a-ring, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, module-examples, module-homomorphism, kernel-and-image-of-module-homomorphism]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Homomorphisms and Isomorphisms 소절: 예 'Multipication Map is R-Map', source/main.ptx:13898–13944. 같은 절의 \\Hom 소절: '\\Hom'(def-r-mod-hom), 14034–14043; 'Hom_R(R,M) ≅ M'(thm-hom-iso), 14069–14081; 연습 14083–14089. Bases, Free Modules, Vector Spaces 장, Free Modules 절의 Bases 소절: 'UMP for Free R-Modules'(thm-ump-for-free-modules), 14951–14998과 그 뒤 주의 15000–15018; 'Every R-module is the Quotient of a Free Module'(thm-free-quotient), 15021–15054. Qualifying Exams 부록, January 2019 절의 Section II: Rings, Modules, and Linear Algebra 소절: 'Problem 5', 27826–27862"
    checked: original
    note: "출처는 가환환 R 위의 R-가군 M 과 r ∈ R 에 대하여 곱하는 사상 φ_r(m) = rm 이 R-가군 준동형이라는 것을 예로 들고, 증명에서 r(sm) = (rs)m = (sr)m = s(rm) 으로 가환성을 쓴다(13904–13932). 이 항목의 (1)의 첫 문장이다. 출처는 준동형 전체의 집합 Hom_R(M, N) 을 정의하고(14034–14043) Hom_R(R, M) ≅ M 을 정리로 진술하며, 증명 자리에는 'in Eloísa notes' 라고만 적는다(14076–14080). 이 항목은 Hom 을 가군으로 두지 않고, 그 정리의 집합 부분 — R 에서 M 으로 가는 R-준동형이 1 에서의 값으로 하나씩 정해진다는 것 — 을 (2)로 진술하고 증명한다. 출처는 자유 가군의 보편 성질로, 기저 B 위의 함수 j 마다 그것을 연장하는 준동형이 하나 있다고 진술하고 증명한다(14951–14998). 진술(14956)과 유일성 증명(14990)은 조건을 'φ(b) = φ(b)', 'ϕ(b) = ϕ(b)' 로 적고, 존재 증명이 얻는 것은 f(y) = j(y) 이다(14985). 이 항목의 (3)은 그 성질을 R^n 과 e_1, …, e_n 에 대해 진술한 것이다. 출처는 생성원 m_i 로 (r_i) 를 Σ r_i m_i 로 보내는 사상이 전사 준동형이라는 것을 자유 가군의 몫 정리의 증명에서 쓴다(15034–15046). 출처의 연습 14083–14089 는 Hom_ℤ(ℤ/n, ℤ/m) ≅ ℤ/gcd(m, n) 을 보이라고 한다. 이 항목의 (4)는 그 준동형들을 정수 b 로 나타내는 것이고, 예 '$\\mathbb{Z}_6$에서 $\\mathbb{Z}_4$로 가는 $\\mathbb{Z}$-준동형'은 n = 6, m = 4 에서 그 개수 2 = gcd(6, 4) 를 센다. 출처의 자격시험 문제 January 2019 Section II 'Problem 5' 는 Hom_ℤ(ℤ/nℤ, A) ≅ A_n = {a ∈ A : na = 0} 을 보이라고 하고, 풀이는 각 준동형이 1 의 값으로 정해지고 그 값 a 가 na = 0 을 만족한다고 적는다(27847–27848). (4)의 '거꾸로' 부분(m 이 nb 를 나눈다)과 같은 발상이고, 반례 '$\\mathbb{Z}_4$에서 $\\mathbb{Z}$로 가는 $\\mathbb{Z}$-준동형' 은 그 문제를 A = ℤ, n = 4 에 쓴 경우(A_4 = {0})와 같은 결론이다."
proof: full
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. $R$는 가군의 (3)의 (i)로, $R^n$은 가군의 (3)의 (ii)로 $R$-가군으로 보고, $e_1, \dots, e_n$은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이다. $aM$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것, $\operatorname{span}_R$과 $Rx$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, [[module-examples|가군의 예]]처럼 법이 둘인 [[integers-modulo-n|법 n의 정수]]를 한 식에 쓰므로 자연수 $m$과 정수 $k$에 대하여 $\mathbb{Z}_m$의 원소 $[k]$를 $[k]_m$으로 쓴다.

1. (스칼라를 곱하는 사상) $a \in R$이면 모든 $x \in M$에서 값이 $ax$인 함수 $M \to M$은 $R$-준동형이다. 이것을 **$a$를 곱하는 사상**(multiplication map)이라 한다. 그 핵은 $\{x \in M : ax = 0_M\}$이고 상은 $aM$이다. $a = 1$이면 이 사상은 항등함수 $i_M$이고, $a = 0$이면 영 준동형이다. $a$가 $R$의 가역원이면 $a$를 곱하는 사상은 동형사상이고, 그 역함수는 $a^{-1}$을 곱하는 사상이다.
2. ($R$에서 나가는 준동형) $x \in M$이면 모든 $r \in R$에서 값이 $rx$인 함수 $R \to M$은 $R$-준동형이고, 그 상은 $Rx$, 핵은 $\{r \in R : rx = 0_M\}$이며 이 핵은 $R$의 [[ideal|아이디얼]]이다. 거꾸로 $\psi : R \to M$이 $R$-준동형이면 모든 $r \in R$에서 $\psi(r) = r\psi(1)$이다. 따라서 각 $x \in M$에 대하여 $1$을 $x$로 보내는 $R$-준동형 $R \to M$이 정확히 하나 있고, 두 $R$-준동형 $R \to M$은 $1$에서의 값이 같으면 같다.
3. ($R^n$에서 나가는 준동형) $n$이 자연수이고 $x_1, \dots, x_n$이 $M$의 원소의 열이면, 각 $r = (r_1, \dots, r_n) \in R^n$에서 값이 $\sum_{k=1}^{n} r_k x_k$인 함수 $R^n \to M$은 $R$-준동형이고, 모든 $k$에서 $e_k$를 $x_k$로 보내며, 그 상은 $\operatorname{span}_R(x_1, \dots, x_n)$이다. 따라서 이 준동형이 전사인 것은 정확히 $x_1, \dots, x_n$이 $M$을 생성할 때이다. 거꾸로 $\psi : R^n \to M$이 $R$-준동형이면 $\psi$는 $x_k = \psi(e_k)$로 둔 이 준동형과 같다. 따라서 $e_1, \dots, e_n$을 차례로 $x_1, \dots, x_n$으로 보내는 $R$-준동형 $R^n \to M$이 정확히 하나 있다. 특히 $k \in \{1, \dots, n\}$이면 각 $r \in R^n$에서 값이 성분 $r_k$인 함수 $R^n \to R$는 $R$-준동형이다.
4. ($\mathbb{Z}_n$에서 $\mathbb{Z}_m$으로) $n$, $m$이 자연수이고 $b$가 정수라 하자. 함수 $\mathbb{Z}_n \to \mathbb{Z}_m$으로서 모든 정수 $a$에서 $[a]_n$을 $[ab]_m$으로 보내는 것이 있는 것은 정확히 $m$이 $nb$를 나눌 때([[divisibility|나누어떨어짐]])이고, 그때 그런 함수는 하나뿐이며 $\mathbb{Z}$-준동형이다. 거꾸로 $\psi : \mathbb{Z}_n \to \mathbb{Z}_m$이 $\mathbb{Z}$-준동형이고 $\psi([1]_n) = [b]_m$이면, $m$은 $nb$를 나누고 모든 정수 $a$에서 $\psi([a]_n) = [ab]_m$이다.
:::

:::english
Let $R$ be a commutative ring with unity and $M$ an $R$-module in the sense of the entry on modules. $R$-homomorphisms and isomorphisms are those of the entry on module homomorphisms, and $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images of module homomorphisms. $R$ is regarded as an $R$-module by (3)(i) of the entry on modules and $R^n$ by (3)(ii), and $e_1, \dots, e_n$ are those of the entry on matrices over a ring. $aM$ is that of the entry on sums and intersections of submodules, and $\operatorname{span}_R$ and $Rx$ are those of the entry on generated submodules. Abelian groups are regarded as $\mathbb{Z}$-modules by (2) of the entry on modules, vector spaces and abelian groups, and since, as in the entry on examples of modules, integers modulo two different moduli appear in one formula, for a natural number $m$ and an integer $k$ we write the element $[k]$ of $\mathbb{Z}_m$ as $[k]_m$.

1. (Multiplication by a scalar) If $a \in R$, the function $M \to M$ whose value at every $x \in M$ is $ax$ is an $R$-homomorphism, called **multiplication by $a$**. Its kernel is $\{x \in M : ax = 0_M\}$ and its image is $aM$. If $a = 1$ it is the identity $i_M$, and if $a = 0$ it is the zero homomorphism. If $a$ is a unit of $R$, multiplication by $a$ is an isomorphism whose inverse is multiplication by $a^{-1}$.
2. (Homomorphisms out of $R$) If $x \in M$, the function $R \to M$ whose value at every $r \in R$ is $rx$ is an $R$-homomorphism; its image is $Rx$, and its kernel is $\{r \in R : rx = 0_M\}$, which is an ideal of $R$. Conversely, if $\psi : R \to M$ is an $R$-homomorphism, then $\psi(r) = r\psi(1)$ for all $r \in R$. Hence for each $x \in M$ there is exactly one $R$-homomorphism $R \to M$ sending $1$ to $x$, and two $R$-homomorphisms $R \to M$ with the same value at $1$ are equal.
3. (Homomorphisms out of $R^n$) If $n$ is a natural number and $x_1, \dots, x_n$ is a sequence of elements of $M$, the function $R^n \to M$ whose value at each $r = (r_1, \dots, r_n) \in R^n$ is $\sum_{k=1}^{n} r_k x_k$ is an $R$-homomorphism, sends $e_k$ to $x_k$ for every $k$, and has image $\operatorname{span}_R(x_1, \dots, x_n)$. Hence it is surjective exactly when $x_1, \dots, x_n$ generate $M$. Conversely, if $\psi : R^n \to M$ is an $R$-homomorphism, then $\psi$ equals this homomorphism with $x_k = \psi(e_k)$. Hence there is exactly one $R$-homomorphism $R^n \to M$ sending $e_1, \dots, e_n$ to $x_1, \dots, x_n$ in turn. In particular, for $k \in \{1, \dots, n\}$ the function $R^n \to R$ whose value at each $r \in R^n$ is the entry $r_k$ is an $R$-homomorphism.
4. (From $\mathbb{Z}_n$ to $\mathbb{Z}_m$) Let $n$, $m$ be natural numbers and $b$ an integer. There is a function $\mathbb{Z}_n \to \mathbb{Z}_m$ sending $[a]_n$ to $[ab]_m$ for every integer $a$ exactly when $m$ divides $nb$; in that case there is only one such function and it is a $\mathbb{Z}$-homomorphism. Conversely, if $\psi : \mathbb{Z}_n \to \mathbb{Z}_m$ is a $\mathbb{Z}$-homomorphism with $\psi([1]_n) = [b]_m$, then $m$ divides $nb$ and $\psi([a]_n) = [ab]_m$ for every integer $a$.
:::

## 직관

준동형은 생성원에서의 값으로 정해집니다. $R$는 $1$ 하나로, $R^n$은 $e_1, \dots, e_n$으로 생성되므로 (2), (3)처럼 그 값만 정하면 준동형 전체가 정해집니다. 게다가 $R$와 $R^n$에서는 그 값을 아무렇게나 정해도 준동형이 됩니다. 생성원 사이에 "어떤 일차결합이 $0$이다" 같은 제약이 없기 때문입니다. $\mathbb{Z}_n$은 $[1]_n$ 하나로 생성되지만 $n[1]_n = [0]_n$이라는 제약이 있어서, (4)처럼 $[1]_n$의 값 $[b]_m$도 $n[b]_m = [0]_m$을 만족해야 합니다. 마치 $n$걸음 걸으면 제자리로 오는 원형 트랙을 다른 트랙에 옮겨 그릴 때, 옮긴 그림에서도 $n$걸음 뒤에는 제자리여야 하는 것과 같습니다.

(1)에서는 $R$가 가환이라는 것이 쓰입니다. $a(rx) = r(ax)$가 [[module|가군]]의 (1)의 (v)이기 때문입니다.

## 증명

:::idea
(1)–(3)은 [[module-homomorphism|가군 준동형]]의 (2)의 판정식 하나씩이다. 나가는 준동형이 생성원의 값으로 정해진다는 것은 원소를 생성원의 일차결합으로 쓰고 준동형에 넣으면 된다. (4)는 $\mathbb{Z}$에서 $\mathbb{Z}_m$으로 가는 군 준동형을 몫군 $\mathbb{Z}/n\mathbb{Z}$에 내려보낼 수 있는 조건이다.
:::

:::proof
**1의 증명.** $a$를 곱하는 사상을 $\lambda$라 하자. $r \in R$, $x, y \in M$이면 가군의 정의의 조건 (iii)과 가군의 (1)의 (v)에 의해 $\lambda(rx + y) = a(rx) + ay = r(ax) + ay = r\lambda(x) + \lambda(y)$이므로, [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\lambda$는 $R$-준동형이다. 핵과 상은 정의 그대로 $\{x : ax = 0_M\}$과 $\{ax : x \in M\} = aM$이다. $1x = x$이고 가군의 (1)의 (i)에 의해 $0x = 0_M$이다. $a$가 가역원이면 $a^{-1}$을 곱하는 사상 $\lambda'$에 대하여 가군의 정의의 조건 (i)로 $\lambda'(\lambda(x)) = a^{-1}(ax) = (a^{-1}a)x = 1x = x$이고 같은 방식으로 $\lambda(\lambda'(x)) = x$이다. $\lambda'$도 이 증명의 앞부분에 의해 $R$-준동형이므로, 가군 준동형의 (4)의 (ii)에 의해 $\lambda$는 동형사상이고 $\lambda^{-1} = \lambda'$이다.

**2의 증명.** 값이 $rx$인 함수를 $\rho$라 하자. $s, r, t \in R$이면 가군의 정의의 조건 (i), (ii)에 의해 $\rho(sr + t) = (sr + t)x = s(rx) + tx = s\rho(r) + \rho(t)$이므로 $\rho$는 $R$-준동형이다. 상은 정의 그대로 $\{rx : r \in R\} = Rx$이다. 핵은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 $R$-가군 $R$의 부분가군이므로 [[submodule|부분가군]]의 (6)에 의해 $R$의 아이디얼이다. $\psi : R \to M$이 $R$-준동형이면 $R$-가군 $R$의 스칼라배는 곱이므로 $r = r1$이고, $\psi(r) = \psi(r1) = r\psi(1)$이다. 따라서 $\psi(1) = x$인 $\psi$는 $\rho$와 같고, $\rho(1) = 1x = x$이다.

**3의 증명.** 값이 $\sum_{k=1}^{n} r_k x_k$인 함수를 $\sigma$라 하자. $c \in R$, $r, s \in R^n$이면 $cr + s$의 $k$번째 성분은 $cr_k + s_k$이므로([[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (iii)), 가군의 (2)의 (iii), (iv)에 의해
$$
\begin{aligned}
\sigma(cr + s) &= \sum_{k=1}^{n} (cr_k + s_k) x_k \\
&= c\sum_{k=1}^{n} r_k x_k + \sum_{k=1}^{n} s_k x_k
\end{aligned}
$$
이고, 이것은 $c\sigma(r) + \sigma(s)$이다. 따라서 $\sigma$는 $R$-준동형이다. $e_k$의 성분은 $k$번째가 $1$이고 나머지가 $0$이므로 가군의 (2)의 (v)에 의해 $\sigma(e_k) = 1x_k = x_k$이다. 상은 정의 그대로 $\operatorname{span}_R(x_1, \dots, x_n)$이고, 전사인 것은 핵과 상의 (3)에 의해 정확히 이것이 $M$일 때이다. $\psi$가 $R$-준동형이면 가환환 위의 행렬의 (1)의 (iv)의 $r = \sum_{k=1}^{n} r_k e_k$와 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\psi(r) = \sum_{k=1}^{n} r_k\psi(e_k)$이므로, $\psi$는 $x_k = \psi(e_k)$로 둔 $\sigma$와 같다. 끝으로 $M = R$로 두고 $j = k$이면 $x_j = 1$, $j \ne k$이면 $x_j = 0$인 열을 잡으면, 가군의 (2)의 (v)에 의해 $\sigma(r) = r_k 1 = r_k$이다.

**4의 증명.** 각 정수 $a$에서 값이 $[ab]_m$인 함수 $f : \mathbb{Z} \to \mathbb{Z}_m$은 $f(a + a') = [ab + a'b]_m = [ab]_m + [a'b]_m$이므로 군 $(\mathbb{Z}, +)$에서 $(\mathbb{Z}_m, +)$로의 [[group-homomorphism|군 준동형]]이다. 그 핵 $K$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (1)에 의해 부분군이다. [[quotient-group|몫군]]의 (6)에 의해 $\mathbb{Z}_n = \mathbb{Z}/n\mathbb{Z}$이고 $[a]_n = a + n\mathbb{Z}$이므로, "모든 $a$에서 $[a]_n$을 $[ab]_m$으로 보내는 함수"는 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 $f$가 $\mathbb{Z}/n\mathbb{Z}$에 정하는 함수이다. 그 (3)에 의해 그런 함수가 있으면 $n\mathbb{Z} \subseteq K$이고, 특히 $n \in K$, 곧 $[nb]_m = [0]_m$이어서 $m$이 $nb$를 나눈다([[integers-modulo-n|법 n의 정수]]). 거꾸로 $m$이 $nb$를 나누면 $n \in K$이고 $K$는 부분군이므로 모든 정수 $q$에서 $qn \in K$, 곧 $n\mathbb{Z} \subseteq K$이다. 그러면 같은 항목의 (1)에 의해 그런 함수가 정확히 하나 있고 군 준동형이며, [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\mathbb{Z}$-준동형이다.

$\psi$가 $\mathbb{Z}$-준동형이고 $\psi([1]_n) = [b]_m$이라 하자. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}_n$에서 $a[1]_n = [a]_n$이고 $\mathbb{Z}_m$에서 $a[b]_m = [ab]_m$이므로, $\psi([a]_n) = \psi(a[1]_n) = a\psi([1]_n) = [ab]_m$이다. 곧 $\psi$는 앞 문단의 함수이고, 앞 문단에 의해 $m$이 $nb$를 나눈다.

:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $3$을 곱하는 사상]
(1)의 $a = 3$, $M = \mathbb{Z}_{12}$를 보자. 스칼라배는 $3[k]_{12} = [3k]_{12}$이다. 핵은 $3k$가 $12$의 배수인 $[k]_{12}$, 곧 $k$가 $4$의 배수인 것 전체 $\{[0]_{12}, [4]_{12}, [8]_{12}\}$이고, 상은 $3\mathbb{Z}_{12} = \{[0]_{12}, [3]_{12}, [6]_{12}, [9]_{12}\}$이다. $3 \ne 0$인데도 이 사상은 단사가 아니다. 한편 $5$를 곱하는 사상은 $5 \cdot 5 = 25$이므로 $5[5k]_{12} = [25k]_{12} = [k]_{12}$가 되어, 자기 자신이 역함수인 동형사상이다. 스칼라의 환 $\mathbb{Z}$에서 $5$는 가역원이 아니므로, 이것은 (1)의 마지막 문장이 아니라 직접 셈으로 얻은 것이다.
:::

:::example[$\mathbb{Z}_6$에서 $\mathbb{Z}_4$로 가는 $\mathbb{Z}$-준동형]
(4)의 $n = 6$, $m = 4$를 보자. $\mathbb{Z}$-준동형 $\psi$는 $\psi([1]_6) = [b]_4$인 $b \in \{0, 1, 2, 3\}$으로 정해지고, $4$가 $6b$를 나누어야 한다. $6b$는 $b = 0, 1, 2, 3$에서 $0, 6, 12, 18$이고 그 가운데 $4$의 배수는 $0$과 $12$이다. 따라서 $\mathbb{Z}_6$에서 $\mathbb{Z}_4$로 가는 $\mathbb{Z}$-준동형은 영 준동형과, $[a]_6$을 $[2a]_4$로 보내는 것의 둘뿐이다. 뒤의 것의 핵은 $2a$가 $4$의 배수인 $[a]_6$, 곧 $a$가 짝수인 것 전체 $\{[0]_6, [2]_6, [4]_6\}$이고 상은 $\{[0]_4, [2]_4\}$이다. 예컨대 $[3]_6$은 $[6]_4 = [2]_4$로 간다.
:::

:::counterexample[$\mathbb{Z}_4$에서 $\mathbb{Z}$로 가는 $\mathbb{Z}$-준동형]
$\mathbb{Z}_4$에서 $\mathbb{Z}$로 $[a]_4$를 $a$로 보내는 함수는 없다. $[0]_4 = [4]_4$인데 $0 \ne 4$이기 때문이다. 더 나아가 $\mathbb{Z}$-준동형 $\psi : \mathbb{Z}_4 \to \mathbb{Z}$는 영 준동형뿐이다. $x = [a]_4 \in \mathbb{Z}_4$이면 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $4x = [4a]_4 = [0]_4$이므로 $4\psi(x) = \psi(4x) = \psi([0]_4) = 0$이고, $\mathbb{Z}$는 [[integral-domain|정역]]이므로 $\psi(x) = 0$이다. (3)에서는 $e_k$의 값을 마음대로 정할 수 있었지만, $\mathbb{Z}_4$의 생성원 $[1]_4$의 값은 마음대로 정할 수 없다.
:::

## 확인 질문

:::check[$R$-준동형 $\psi : R \to R$는 어떤 꼴인가?]
$\psi(1)$을 곱하는 사상이다. (2)에 의해 모든 $r$에서 $\psi(r) = r\psi(1)$이고, $R$가 가환이므로 이것은 $\psi(1)r$이다. 거꾸로 (1)에 의해 어떤 $a \in R$를 곱하는 사상도 $R$-준동형이다. 따라서 $R$-준동형 $R \to R$는 정확히 $a \in R$를 곱하는 사상들이고, 서로 다른 $a$는 서로 다른 준동형을 준다($1$의 값이 $a$이다).
:::

:::check[$e_1$을 $3$으로, $e_2$를 $5$로 보내는 $\mathbb{Z}$-준동형 $\mathbb{Z}^2 \to \mathbb{Z}$의 $(2, -1)$에서의 값과, 이 준동형이 전사인지는?]
값은 $2 \cdot 3 + (-1) \cdot 5 = 1$이다. (3)에 의해 값은 $2\psi(e_1) + (-1)\psi(e_2)$이다. 상은 $\mathbb{Z}$의 부분가군이고 $1$을 품으므로, [[submodule|부분가군]]의 정의의 조건 (ii)에 의해 모든 정수 $q = q1$을 품는다. 따라서 전사이다.
:::
