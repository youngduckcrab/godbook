---
title: 다항식을 대입한 사상의 가역성과 스펙트럼 사상 정리
title_en: Invertibility of a Polynomial of a Map and the Spectral Mapping Theorem
aliases: [스펙트럼 사상 정리, 다항식을 대입한 사상의 가역성, 최소다항식과 가역성, 최소다항식의 상수항, spectral mapping theorem, invertibility of a polynomial of a matrix, constant term of the minimal polynomial]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 유한차원 공간 위의 선형사상 T 와 다항식 f 에 대하여 f(T) 가 동형사상인 것은 정확히 f 와 T 의 최소다항식이 서로소일 때이고 그때 역사상이 T 의 다항식이라는 것, T 가 동형사상인 것은 최소다항식의 상수항이 0 이 아닐 때라는 것을 증명한다. 특성다항식이 완전히 인수분해되면 f(T) 의 가역성이 T 의 고윳값에서의 f 의 값으로 판정되고, f(T) 의 고윳값이 정확히 T 의 고윳값에서의 f 의 값이라는 스펙트럼 사상 정리가 성립한다. 한쪽 포함은 언제나 성립하지만 실근이 모자란 행렬에서는 거꾸로가 깨질 수 있다.
requires: [function, vector-space, linear-map, linear-maps-form-a-vector-space, isomorphism, injective-surjective-bijective, dimension, matrix, matrix-vector-product, matrix-product, invertible-matrix, eigenvalue-and-eigenvector, eigenvalue-examples, characteristic-polynomial, eigenvalue-iff-root, split-characteristic-polynomial, diagonalizable, real-number-arithmetic, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, polynomial-of-linear-map, polynomial-of-map-and-matrices, polynomial-on-eigenvectors-and-invariant-subspaces, polynomial-of-linear-map-examples, coprime-polynomials-and-bezout, minimal-polynomial-of-linear-map, roots-of-minimal-polynomial]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 2절 Spectral Mapping Theorem, 2.1 Polynomials of operators, p.257; 2.2 Spectral Mapping Theorem, Theorem 2.1 과 그 뒤 문단, Remark, p.257; Corollary 2.2 와 Theorem 2.1 의 증명, p.258"
    checked: original
    note: "출처 9장 2.2(p.257)는 정사각행렬 A 의 스펙트럼 σ(A) 를 고윳값 전체의 집합(중복도를 세지 않는다)으로 두고, Theorem 2.1 에서 모든 다항식 p 에 대하여 σ(p(A)) = p(σ(A)), 곧 μ 가 p(A) 의 고윳값인 것은 정확히 어떤 고윳값 λ 로 μ = p(λ) 일 때라고 진술한다. 바로 뒤 문단은 이 정리가 고윳값의 중복도에 대해서는 말하지 않는다고 적는다. 출처는 스칼라를 복소수로 두고, 증명(p.258)은 q(z) = p(z) − μ 를 일차식들의 곱 a(z − z_1)⋯(z − z_N) 으로 쓴 뒤 가역인 사상들의 곱은 가역이므로 어떤 A − z_k I 가 가역이 아니라는 것으로 한다. 실수에서는 q 가 일차식들의 곱으로 쓰이지 않을 수 있어 이 증명을 그대로 쓸 수 없다. 이 항목은 스칼라를 실수로 두고, 일반적인 판정 (1)을 최소다항식과 베주 항등식으로 증명한 뒤 특성다항식이 완전히 인수분해된다는 가정 아래 (3)의 (ii)와 (4)의 (ii)를 얻는다. 출처의 Remark(p.257)는 한쪽 포함 p(σ(A)) ⊂ σ(p(A)) 를 trivial 이라 하고 Ax = λx 에서 p(A)x = p(λ)x 로 보이는데, 이 항목의 (4)의 (i)과 같고 그 근거를 고유벡터·불변 부분공간과 다항식 항목에서 인용한다. 출처의 Corollary 2.2(p.258)는 A 의 고윳값이 λ_1, …, λ_n 이면 p(A) 가 가역인 것은 정확히 모든 k 에서 p(λ_k) ≠ 0 일 때라고 진술한다(이 항목의 (3)을 복소수에서 진술한 것). 출처 2.1(p.257)은 p(z) = a(z − z_1)⋯(z − z_N) 이면 p(A) = a(A − z_1 I)⋯(A − z_N I) 라고 적고, 위 증명은 이것을 쓴다. 반례 '실고윳값이 없는 행렬에서 판정과 스펙트럼 사상이 깨지는 예'는 출처의 증명이 복소수의 일차식 분해에 기대는 단계가 실수에서 쓰이지 않는 경우를 보인다. 예시 '완전히 인수분해되는 행렬에서 고윳값으로 가역성을 판정한 예'는 출처 Corollary 2.2 를 그 행렬에 쓴 것과 같은 발상이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1373–1443, 1626–1662; Lemma le:PolyMapsFactor, src/jc/jc4.tex:274–287"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. IV.1 의 연습문제(jc4.tex:1626–1662)의 (a)는 행렬이 가역인 것은 정확히 그 최소다항식의 상수항이 0 이 아닐 때임을 보이게 하고, 풀이는 m(x) = x^n + ⋯ + m_1 x + m_0 에서 (−1/m_0)(T^{n−1} + ⋯ + m_1 I) 가 역행렬이라고 적는다. 이 항목의 (2)와 그 역사상의 식은 같은 결론과 같은 발상이고, 이 항목은 (1)의 X 에 대한 경우로 얻는다. 예시 '최소다항식으로 대각행렬의 역행렬을 구한 예'에서 역행렬을 구하는 것과 확인 질문 '유한차원 공간 위의 사상 $T$의 최소다항식이 $X^2 - 3X$이면 $T - 2\\, i_V$는 동형사상인가? 그렇다면 역사상은 무엇인가?'에서 역사상을 T 의 다항식으로 쓰는 것도 이 풀이와 같은 발상이다. 예시 '최소다항식으로 대각행렬의 역행렬을 구한 예'의 m_D 를 구하는 것은 IV.1 의 연습문제(jc4.tex:1373–1443)의 풀이가 대각행렬 diag(3, 3, 1) 의 최소다항식을 같은 일차식을 한 번씩만 곱해 (x − 3)(x − 1) 로 구하는 것과 같은 발상이다. 출처의 le:PolyMapsFactor(jc4.tex:274–287)는 일차식들의 곱으로 인수분해된 다항식의 대입을 인수마다의 합성으로 쓰는 것으로, Treil 의 증명이 쓰는 단계와 같은 사실이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Judson Theorem 21.10 의 위치 대조, 순환 치환행렬·사영의 최소다항식, V = {0} 에서 m_T = 1). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])이라 하자. 최소다항식 $m_T$, $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 다항식이 서로소라는 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 것이다. $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 실수 $c$에 대하여 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 대입한 값이다. 동형사상과 역함수 $S^{-1}$은 [[isomorphism|동형사상]]의 것, 가역과 역행렬은 [[invertible-matrix|가역행렬]]의 것, 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. 특성다항식 $p_T$, $p_A$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]과 [[characteristic-polynomial|특성다항식]]의 것이고, 완전히 인수분해된다는 것은 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. 아래에서 $f \in \mathbb{R}[X]$이다.

1. (가역성과 서로소) $f(T)$가 동형사상인 것은 정확히 $f$와 $m_T$가 서로소일 때이다. 이때 $af + bm_T = 1$인 $a, b \in \mathbb{R}[X]$가 있고, 그런 모든 $a$에 대하여 $f(T)^{-1} = a(T)$이다. 특히 $V = \{0_V\}$이면 $m_T = 1$이므로 모든 $f$에서 $f(T)$는 동형사상이다.
2. ($T$ 자신) $T$가 동형사상인 것은 정확히 $m_T(0) \ne 0$일 때, 곧 $m_T$의 상수항이 $0$이 아닐 때이다. 이때 $m_T = Xq + m_T(0)$인 $q \in \mathbb{R}[X]$가 정확히 하나 있고, $T^{-1} = -m_T(0)^{-1}\, q(T)$이다.
3. (고윳값에서의 값으로 판정하기)
   - (i) $f(T)$가 동형사상이면 $T$의 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$이다.
   - (ii) $\dim V = n \ge 1$이고 $p_T$가 완전히 인수분해되면, $T$의 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$인 것은 정확히 $f(T)$가 동형사상일 때이다.
4. (스펙트럼 사상 정리) $\mu$가 실수라 하자.
   - (i) 실수 $\lambda$가 $T$의 고윳값이면 $f(\lambda)$는 $f(T)$의 고윳값이다.
   - (ii) $\dim V = n \ge 1$이고 $p_T$가 완전히 인수분해되면, $\mu$가 $f(T)$의 고윳값인 것은 정확히 $f(\lambda) = \mu$인 $T$의 고윳값 $\lambda$가 있을 때이다.
5. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이면, (1)–(4)는 $T$를 $A$로, $V$를 $\mathbb{R}^n$으로, "동형사상"을 "가역"으로, $i_V$를 단위행렬 $I_n$으로 바꾸어도 성립한다. 곧 $f(A)$가 가역인 것은 정확히 $f$와 $m_A$가 서로소일 때이고, 그때 $af + bm_A = 1$이면 $f(A)^{-1} = a(A)$이다. $A$가 가역인 것은 정확히 $m_A(0) \ne 0$일 때이고, 그때 $m_A = Xq + m_A(0)$이면 $A^{-1} = -m_A(0)^{-1}\, q(A)$이다. $p_A$가 완전히 인수분해되면, $f(A)$가 가역인 것은 정확히 $A$의 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$일 때이고, 실수 $\mu$가 $f(A)$의 고윳값인 것은 정확히 $f(\lambda) = \mu$인 $A$의 고윳값 $\lambda$가 있을 때이다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $T \in L(V, V)$ (the entry on spaces of linear maps). The minimal polynomials $m_T$, $m_A$ are those of the entry on minimal polynomials of linear maps, and coprimality of polynomials is that of the entry on coprime polynomials and Bézout's identity. The evaluations $f(T)$, $f(A)$ of $f \in \mathbb{R}[X]$ are those of the entry on polynomials of linear maps and matrices, and for a real number $c$, $f(c)$ is the value of the entry on evaluation homomorphisms. Isomorphisms and inverse functions $S^{-1}$ are those of the entry on isomorphisms, invertibility and inverse matrices are those of the entry on invertible matrices, and eigenvalues are those of the entry on eigenvalues and eigenvectors. The characteristic polynomials $p_T$, $p_A$ are those of the entries on eigenvalues as roots and on characteristic polynomials, and splitting is that of the entry on split characteristic polynomials. Below, $f \in \mathbb{R}[X]$.

1. (Invertibility and coprimality) $f(T)$ is an isomorphism exactly when $f$ and $m_T$ are coprime. In that case there are $a, b \in \mathbb{R}[X]$ with $af + bm_T = 1$, and for every such $a$ we have $f(T)^{-1} = a(T)$. In particular, if $V = \{0_V\}$, then $m_T = 1$, so $f(T)$ is an isomorphism for every $f$.
2. ($T$ itself) $T$ is an isomorphism exactly when $m_T(0) \ne 0$, that is, when the constant term of $m_T$ is not $0$. In that case there is exactly one $q \in \mathbb{R}[X]$ with $m_T = Xq + m_T(0)$, and $T^{-1} = -m_T(0)^{-1}\, q(T)$.
3. (Deciding by values at eigenvalues)
   - (i) If $f(T)$ is an isomorphism, then $f(\lambda) \ne 0$ for every eigenvalue $\lambda$ of $T$.
   - (ii) If $\dim V = n \ge 1$ and $p_T$ splits, then $f(\lambda) \ne 0$ for every eigenvalue $\lambda$ of $T$ exactly when $f(T)$ is an isomorphism.
4. (Spectral mapping theorem) Let $\mu$ be a real number.
   - (i) If a real number $\lambda$ is an eigenvalue of $T$, then $f(\lambda)$ is an eigenvalue of $f(T)$.
   - (ii) If $\dim V = n \ge 1$ and $p_T$ splits, then $\mu$ is an eigenvalue of $f(T)$ exactly when there is an eigenvalue $\lambda$ of $T$ with $f(\lambda) = \mu$.
5. (Matrices) If $n$ is a natural number and $A$ is an $n \times n$ matrix, then (1)–(4) hold with $T$ replaced by $A$, $V$ by $\mathbb{R}^n$, "isomorphism" by "invertible" and $i_V$ by the identity matrix $I_n$. That is, $f(A)$ is invertible exactly when $f$ and $m_A$ are coprime, and then $f(A)^{-1} = a(A)$ whenever $af + bm_A = 1$. $A$ is invertible exactly when $m_A(0) \ne 0$, and then $A^{-1} = -m_A(0)^{-1}\, q(A)$ where $m_A = Xq + m_A(0)$. If $p_A$ splits, then $f(A)$ is invertible exactly when $f(\lambda) \ne 0$ for every eigenvalue $\lambda$ of $A$, and a real number $\mu$ is an eigenvalue of $f(A)$ exactly when there is an eigenvalue $\lambda$ of $A$ with $f(\lambda) = \mu$.
:::

## 직관

$f(T)$가 동형사상이 아니면 $f(T)$가 $0_V$로 보내는 영이 아닌 벡터가 있습니다. 최소다항식으로 보면, $f$와 $m_T$가 차수 $1$ 이상인 모닉 공약수 $d$를 가질 때 $m_T = de$에서 $e$는 $m_T$보다 차수가 작아 $e(T)$가 영사상이 아니고, $e(T)$가 $0_V$로 보내지 않는 벡터 $w$에서 $e(T)w$가 바로 $f(T)$의 핵에 든 영이 아닌 벡터가 됩니다. 거꾸로 차수 $1$ 이상인 모닉 공약수가 없으면 베주 항등식 $af + bm_T = 1$에 $T$를 대입해 $a(T) \circ f(T) = i_V$를 얻습니다. $m_T(T) = o$이기 때문입니다. 그래서 역사상도 $T$의 다항식 $a(T)$입니다((1)).

$f$와 $m_T$가 서로소인지는 $m_T$가 일차식들의 곱으로 완전히 쪼개질 때 쉽게 읽힙니다. 그때 $m_T$의 일차 인수는 정확히 $X - \lambda$($\lambda$는 고윳값)이고, $f$가 이 일차식들 모두와 서로소라는 것은 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$이라는 것입니다((3)). $f - \mu$에 이것을 쓰면 "$f(T) - \mu\, i_V$가 동형사상이 아니다", 곧 $\mu$가 $f(T)$의 고윳값이라는 것이 "어떤 고윳값 $\lambda$에서 $f(\lambda) = \mu$"와 같아집니다((4)).

비유하자면 고윳값은 $T$가 "수처럼 행동하는" 자리입니다. 그런 자리마다 $f(T)$도 수 $f(\lambda)$처럼 행동하므로 $f(\lambda)$는 언제나 $f(T)$의 고윳값입니다((4)의 (i)). 거꾸로 $f(T)$가 수처럼 행동하는 자리가 모두 $T$의 그런 자리에서 오려면 $T$에 그런 자리가 충분히 있어야 하고, 특성다항식이 완전히 인수분해된다는 가정이 그것을 보장합니다. 실고윳값이 없는 행렬에서는 이 거꾸로가 깨질 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 베주 항등식에 $T$를 대입하는 방향과, 차수 $1$ 이상인 공약수가 있으면 최소다항식보다 차수가 작은 몫을 대입한 사상의 상에서 $f(T)$의 핵의 원소를 찾는 방향이다. (2)는 (1)을 $f = X$에 쓴 것이다. (3)의 (ii)는 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (4)로 $m_T$를 일차식들의 곱으로 쓰고 서로소를 인수마다 확인한다. (4)의 (ii)는 (3)을 $f - \mu$에 쓴다.
:::

:::hint
$af + bm_T = 1$이면 $(af)(T) = 1(T) - (bm_T)(T) = i_V - b(T) \circ m_T(T)$이다.
:::

:::hint
$f$와 $X - \mu_j$가 서로소인 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)의 (iv)에 의해 정확히 $f(\mu_j) \ne 0$일 때이다.
:::

:::proof
**쓰는 사실.** "최소다항식의 (n)"은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (n), "근과 고윳값의 (n)"은 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "베주의 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (n), "차수의 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 (n)이다. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$은 체이므로 베주 항목을 $F = \mathbb{R}$로 쓴다. 대입 준동형의 (2)에 의해 실수 $c$에서 $(g - h)(c) = g(c) - h(c)$, $(gh)(c) = g(c)h(c)$이고, 그 항목의 (1)에 의해 상수 다항식 $a$에서 $a(c) = a$이다. 이것을 (가)라 부른다.

**1의 증명.** $f$와 $m_T$가 서로소라 하자. 베주의 (1)에 의해 $af + bm_T = 1$인 $a, b$가 있다. 이런 $a, b$ 각각에 대하여 $af = 1 - bm_T$이고, 대입의 (2), (3)의 (i), (ii)와 최소다항식의 (3)의 (i)에 의해
$$
\begin{aligned}
a(T) \circ f(T) &= (af)(T) \\
&= 1(T) - (bm_T)(T) \\
&= i_V - b(T) \circ m_T(T) \\
&= i_V - b(T) \circ o \\
&= i_V - o = i_V
\end{aligned}
$$
이다. 여기서 모든 $v$에서 $(b(T) \circ o)(v) = b(T)(0_V) = 0_V$이므로([[linear-map|선형사상]]의 (T1)) $b(T) \circ o = o$이다([[function|함수]]). 대입의 (3)의 (ii)에 의해 $f(T) \circ a(T) = a(T) \circ f(T) = i_V$이다. $a(T)$는 선형사상이므로 [[isomorphism|동형사상]]의 (3)에 의해 $f(T)$는 동형사상이고 $f(T)^{-1} = a(T)$이다.

거꾸로 $f$와 $m_T$가 서로소가 아니라 하자. 서로소의 정의에 의해 $d \mid f$이고 $d \mid m_T$이며 $d \ne 1$인 모닉 다항식 $d$가 있다. $\deg d = 0$이면 차수의 (2)에 의해 $d$는 영이 아닌 상수이고 모닉이므로 $d = 1$이 되므로, $\deg d \ge 1$이다. $m_T = de$, $f = dh$인 $e, h \in \mathbb{R}[X]$를 잡는다. $m_T \ne 0$이므로 $e \ne 0$이고, $d$가 모닉이므로 차수의 (5)에 의해 $\deg m_T = \deg d + \deg e > \deg e$이다. 최소다항식의 (3)의 (iii)에 의해 $e(T) \ne o$이므로 $e(T)w \ne 0_V$인 $w \in V$가 있다. $\mathbb{R}[X]$에서 $fe = (dh)e = h(de) = hm_T$이므로(가환환의 곱셈) 대입의 (3)의 (ii)와 최소다항식의 (3)의 (i)에 의해
$$
\begin{aligned}
f(T)\bigl(e(T)w\bigr) &= (fe)(T)\,w \\
&= (hm_T)(T)\,w \\
&= h(T)\bigl(m_T(T)w\bigr) \\
&= h(T)(0_V) = 0_V
\end{aligned}
$$
이다. 따라서 $f(T)$는 서로 다른 두 점 $e(T)w$와 $0_V$를 같은 값 $0_V$로 보내므로([[linear-map|선형사상]]의 (T1)) [[injective-surjective-bijective|단사]]가 아니고, 동형사상이 아니다.

$V = \{0_V\}$이면 최소다항식의 (2)의 (i)에 의해 $m_T = 1$이고, 베주의 (2)의 (ii), (i)에 의해 $f$와 $1$은 서로소이므로 앞의 동치에 의해 $f(T)$는 동형사상이다.

**2의 증명.** 대입의 (2)에 의해 $X(T) = T$이고, [[polynomial-ring|다항식환]]의 읽는 약속에 의해 $X - 0 = X$이다. (1)에 의해 $T$가 동형사상인 것은 정확히 $X$와 $m_T$가 서로소일 때이고, 베주의 (2)의 (i)과 (iv)($\mu = 0$)에 의해 이것은 정확히 $m_T(0) \ne 0$일 때이다. [[evaluation-homomorphism|대입 준동형]]의 정의에 의해 $m_T(0) = \sum_{k=0}^{N} \operatorname{coef}_k(m_T)\, 0^k = \operatorname{coef}_0(m_T)$이므로($0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i), (v)) 이것은 $m_T$의 상수항이다.

$c = m_T(0) \ne 0$이라 하자. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)에 의해 $m_T = (X - 0)q + c = Xq + c$인 $q$가 정확히 하나 있다. $a = -c^{-1}q$, $b = c^{-1}$이라 하면
$$
\begin{aligned}
aX + bm_T &= -c^{-1}qX \\
&\quad + c^{-1}(Xq + c) \\
&= c^{-1}c = 1
\end{aligned}
$$
이다($\mathbb{R}[X]$는 가환환이고 상수 다항식 $c^{-1}$과 $c$의 곱은 $1$이다. [[real-number-arithmetic|(K8)]]과 읽는 약속). (1)에 의해 $T^{-1} = a(T) = (-c^{-1}q)(T) = -c^{-1}q(T)$이다(대입의 (3)의 (i)).

**3의 증명.** (i) $f(T)$가 동형사상이고 $\lambda$가 $T$의 고윳값이라 하자. $f(\lambda) = 0$이면 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (1)의 (i)에 의해 $0 = f(\lambda)$는 $f(T)$의 고윳값이고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (6)에 의해 $f(T)$는 단사가 아니어서 동형사상이 아니다. 따라서 $f(\lambda) \ne 0$이다.

(ii) (i)이 한 방향이다. 거꾸로 $T$의 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$이라 하자. $r$, $\mu$, $m$을 $p_T$의 완전 인수분해라 하면 근과 고윳값의 (4)에 의해 $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이고 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$, $1 \le k_j \le m_j$이다. 각 $j$에서 $\mu_j$는 고윳값이므로 $f(\mu_j) \ne 0$이고, 베주의 (2)의 (iv)에 의해 $f$와 $X - \mu_j$는 서로소이다. 베주의 (2)의 (i)과 (3)의 "특히"에 의해 $(X - \mu_j)^{k_j}$와 $f$는 서로소이고, 베주의 (3)을 $j$번째 항이 $(X - \mu_j)^{k_j}$인 열과 $h = f$에 쓰면 그 곱 $m_T$와 $f$는 서로소이다. (1)에 의해 $f(T)$는 동형사상이다.

**4의 증명.** (i)은 고유벡터·불변 부분공간과 다항식의 (1)의 (i)이다.

(ii) $g = f - \mu$라 하자. 대입의 (2), (3)의 (i)에 의해 $g(T) = f(T) - \mu\, i_V$이고, (가)에 의해 실수 $\lambda$에서 $g(\lambda) = f(\lambda) - \mu$이다. $V$는 유한차원이므로 고윳값과 고유벡터의 (3)을 사상 $f(T)$에 쓰면, $\mu$가 $f(T)$의 고윳값인 것은 정확히 $f(T) - \mu\, i_V = g(T)$가 동형사상이 아닐 때이다. (3)의 (ii)를 $g$에 쓰면, 이것은 정확히 $g(\lambda) = 0$인 $T$의 고윳값 $\lambda$가 있을 때, 곧 $f(\lambda) = \mu$인 $T$의 고윳값 $\lambda$가 있을 때이다([[real-number-arithmetic|실수의 계산]]).

**5의 증명.** 최소다항식의 (2)의 (iv)에 의해 $m_A = m_{T_A}$이고, [[dimension|유한차원과 차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고 $\dim \mathbb{R}^n = n \ge 1$이다. [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $f(T_A) = T_{f(A)}$이고, [[invertible-matrix|가역행렬]]의 (2)에 의해 $f(A)$가 가역인 것은 정확히 $T_{f(A)} = f(T_A)$가 동형사상일 때이다. 따라서 (1)을 $T_A$에 쓰면 $f(A)$가 가역인 것은 정확히 $f$와 $m_A$가 서로소일 때이다. $af + bm_A = 1$이면 대입의 (6)의 (ii), (iii)과 최소다항식의 (5)의 (i)에 의해 $a(A)f(A) = (af)(A) = I_n - b(A)m_A(A) = I_n - b(A)O = I_n$이고 $f(A)a(A) = a(A)f(A) = I_n$이다($b(A)O = O$는 [[matrix-product|행렬의 곱]]의 (2)로 성분을 계산하면 모든 성분이 $0$이다). 따라서 $a(A)$는 $f(A)$의 왼쪽 역이고 오른쪽 역이어서 가역행렬의 (1)에 의해 $f(A)^{-1} = a(A)$이다. $f = X$이고 $a = -m_A(0)^{-1}q$이면 대입의 (6)의 (ii), (iii)에 의해 $a(A) = -m_A(0)^{-1}q(A)$이다. 고윳값과 고유벡터의 정의에 의해 $A$와 $f(A)$의 고윳값은 각각 $T_A$와 $T_{f(A)} = f(T_A)$의 고윳값이고, 고윳값과 특성다항식의 근의 (7)에 의해 $p_{T_A} = p_A$이므로 $A$가 완전히 인수분해되는 것은 정확히 $T_A$가 그럴 때이다. 따라서 나머지는 (3), (4)를 $T_A$에 쓴 것이다.
:::

## 예시와 반례

:::example[최소다항식으로 대각행렬의 역행렬을 구한 예]
$D = \operatorname{diag}(2, 2, 5)$([[diagonalizable|대각화 가능]]의 대각행렬)라 합시다. $g = (X - 2)(X - 5)$이면 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (ii)에 의해 $g(D) = \operatorname{diag}(g(2), g(2), g(5)) = \operatorname{diag}(0, 0, 0) = O$이므로 $m_D$는 $(X - 2)(X - 5)$를 나누는 차수 $1$ 이상의 모닉 다항식이고([[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (2)의 (iv), (5)의 (i)), 베주 항목의 (6)의 (i)에 의해 $X - 2$, $X - 5$, $(X - 2)(X - 5)$ 가운데 하나입니다. $D - 2I_3 \ne O$이고 $D - 5I_3 \ne O$이므로 $m_D = (X - 2)(X - 5) = X^2 - 7X + 10$입니다. $m_D(0) = 10 \ne 0$이므로 (5)의 (2)에 의해 $D$는 가역이고, $q = X - 7$이며
$$
\begin{aligned}
D^{-1} &= -10^{-1}(D - 7I_3) \\
&= 10^{-1}\operatorname{diag}(5, 5, 2) \\
&= \operatorname{diag}(2^{-1}, 2^{-1}, 5^{-1})
\end{aligned}
$$
입니다. [[matrix-product|행렬의 곱]]의 (2)로 곱해 보면 $D\operatorname{diag}(2^{-1}, 2^{-1}, 5^{-1}) = \operatorname{diag}(1, 1, 1) = I_3$입니다. $m_D$의 차수가 $2$이므로 역행렬이 $D$의 일차식으로 쓰였습니다.
:::

:::example[완전히 인수분해되는 행렬에서 고윳값으로 가역성을 판정한 예]
[[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (2)의 $C = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$는 위삼각행렬이므로 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (4)에 의해 완전히 인수분해되고, 다항식 대입의 예의 (2)의 (ii)에 의해 고윳값은 정확히 $2$ 하나입니다. $f = X^2 - 1$이면 $f(2) = 3 \ne 0$이므로 (5)의 (3)에 의해 $C^2 - I_3$은 가역입니다. $f = X^2 - 4$이면 $f(2) = 0$이므로 $C^2 - 4I_3$은 가역이 아닙니다. (5)의 (4)에 의해 $C^2 - I_3$의 고윳값은 정확히 $f(2) = 3$입니다.
:::

:::counterexample[실고윳값이 없는 행렬에서 판정과 스펙트럼 사상이 깨지는 예]
[[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (1)의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)에 의해 고윳값이 없습니다. 그래서 $f = X^2 + 1$에 대해 "$J$의 모든 고윳값 $\lambda$에서 $f(\lambda) \ne 0$"은 빈 조건으로 참이지만, 같은 항목의 (1)의 (i)에 의해 $f(J) = O$는 가역이 아닙니다. 또 같은 항목의 (1)의 (ii)에 의해 $-1$은 $J^2 = (X^2)(J)$의 고윳값이지만 $\lambda^2 = -1$인 $J$의 고윳값 $\lambda$는 없습니다. 두 경우 모두 $p_J$가 완전히 인수분해되지 않아((3)의 (ii)와 (4)의 (ii)의 가정이 성립하지 않아) 결론이 깨질 수 있다는 것을 보입니다. 완전히 인수분해된다면 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $J$에 고윳값 $\mu_1$이 있어야 합니다. 이때도 (1)은 성립합니다. $f(J) = O$이므로 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (5)의 (i)에 의해 $m_J$는 $X^2 + 1$을 나누고, 그 항목의 (2)의 (iv)에 의해 $m_J \ne 1$이므로 $m_J$는 $X^2 + 1$과 $m_J$를 함께 나누는 $1$이 아닌 모닉 다항식입니다. 곧 둘은 서로소가 아닙니다.
:::

## 확인 질문

:::check[유한차원 공간 위의 사상 $T$의 최소다항식이 $X^2 - 3X$이면 $T - 2\, i_V$는 동형사상인가? 그렇다면 역사상은 무엇인가?]
동형사상이고 $(T - 2\, i_V)^{-1} = 2^{-1}(T - i_V)$입니다. $m_T(2) = 4 - 6 = -2 \ne 0$이므로 베주 항목의 (2)의 (iv), (i)에 의해 $X - 2$와 $m_T$는 서로소이고, (1)에 의해 $T - 2\, i_V = (X - 2)(T)$는 동형사상입니다. $(X - 2)(X - 1) = X^2 - 3X + 2 = m_T + 2$이므로 $a = 2^{-1}(X - 1)$, $b = -2^{-1}$이면 $a(X - 2) + bm_T = 2^{-1}(m_T + 2) - 2^{-1}m_T = 1$이고, (1)에 의해 역사상은 $a(T) = 2^{-1}(T - i_V)$입니다.
:::

:::check[$\dim V \ge 1$이고 $p_T$가 완전히 인수분해되며 $T$의 고윳값이 $0$뿐이면 $T + i_V$는 동형사상인가?]
동형사상입니다. $f = X + 1$이면 $f(T) = T + i_V$이고, 유일한 고윳값 $0$에서 $f(0) = 1 \ne 0$이므로 (3)의 (ii)에 의해 $f(T)$는 동형사상입니다. (4)의 (ii)에 의해 $T + i_V$의 고윳값은 정확히 $1$입니다.
:::
