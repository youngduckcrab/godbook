---
title: 일반화된 고유공간
title_en: Generalized Eigenspace
aliases: [일반화된 고유벡터, 고윳값의 깊이, generalized eigenvector, depth of an eigenvalue]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 유한차원 공간 V 위의 선형사상 T 와 실수 λ 에 대하여, T − λ i 의 dim V 제곱의 핵을 λ 에 대한 T 의 일반화된 고유공간이라 한다. 이것은 T − λ i 를 몇 번 걸면 영벡터가 되는 벡터 전체이고, T-불변이며, 영벡터만이 아닌 것은 정확히 λ 가 고윳값일 때이다. 서로 다른 두 실수의 일반화된 고유공간은 영벡터에서만 만나고, T 를 거기로 제한하면 λ 가 하나뿐인 고윳값이다. 고윳값이면 핵의 사슬이 그 공간에 이르는 가장 작은 지수를 깊이라 한다.
requires: [function, prime-number, well-ordering-principle, vector-space, vector-space-basic-properties, subspace, linear-map, linear-maps-form-a-vector-space, kernel-and-range, injective-surjective-bijective, isomorphism, dimension, dimension-of-subspace, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, polynomial-ring, evaluation-homomorphism, coprime-polynomials-and-bezout, power-of-linear-map, polynomial-of-linear-map, kernel-decomposition, kernels-of-powers, diagonalizable, eigenvalues-of-triangular-matrix, polynomial-of-map-and-matrices]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.2 Generalized eigenspaces 의 Definition 3.2 와 (3.1), p.260; Definition(depth), (3.2)와 성질 a)–c), p.261; Theorem 3.4 의 증명의 Lemma 3.6 과 그 둘째 증명, p.262; 9장 2절 연습문제 2.1, p.258; 9장 5.1 Remarks about computing Jordan canonical basis, p.273; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "출처 Definition 3.2(p.260)는 어떤 k ≥ 1 에서 (A − λI)^k v = 0 인 벡터를 (고윳값 λ 에 속하는) 일반화된 고유벡터라 하고, 그런 벡터 전체와 0 을 모은 E_λ 를 일반화된 고유공간이라 하며 (3.1)에서 E_λ 를 k ≥ 1 에 대한 Ker(A − λI)^k 들의 합집합으로 쓴다. 이 항목은 기호 G_λ(T) 를 쓰고 Ker(T − λ i_V)^n (n = dim V) 으로 정의하며, 합집합 꼴과 같다는 것을 (1)의 원소별 동치로 진술한다. 출처는 고윳값 λ 에 대하여 정의하고('corresponding to an eigenvalue λ'), 이 항목은 모든 실수 λ 에 대하여 정의한다((3)). 출처의 깊이 d(λ)(p.261)는 Ker(A − λI)^{d−1} ⊊ Ker(A − λI)^d = Ker(A − λI)^{d+1} 인 수 d 이고, (6)의 (iii)이 이 항목의 깊이 e 가 그 수와 같다는 것이다. 출처의 성질 a)는 (2)의 T-불변, b)는 (5)의 (i)과 (6)의 (ii)의 꼴, c) σ(A|_{E_λ}) = {λ} 는 (5)의 (iii)이다. 출처는 c)를 A|_{E_λ} − λI 가 멱영이고 멱영사상의 스펙트럼이 {0} 이라는 연습문제 2.1(p.258)에 기대어 보이고, 이 항목은 (4)의 서로 다른 두 값의 교집합으로 보인다. (4)의 (i)은 출처 Lemma 3.6 의 둘째 증명(p.262)이 스펙트럼 사상 정리로 p_k(A)|_{E_k} = p_k(A_k) 가 가역이라고 적는 것과 같은 사실이다. 출처 5.1(p.273)은 핵 Ker(A − λI)^k 를 사슬이 멈출 때까지 계산해 E_λ 를 얻으라고 적는다. 출처는 스펙트럼 이론에서 실행렬도 ℂⁿ 위의 연산자로 보고 복소 고윳값까지 찾는다는 약속을 따른다(4장 1.4, p.102). 이 항목은 실수만 쓴다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III.1 Self-Composition 의 Definition(generalized range space, generalized null space), src/jc/jc3.tex:252–264; III.1 연습문제, src/jc/jc3.tex:434–447; IV.2 Jordan Canonical Form 의 예 ex:SingJordBlock, src/jc/jc4.tex:1860–2005; cor:tMinLambdaNilpotent, src/jc/jc4.tex:1818–1829; Lemma le:tInvIfftMinLambdaInv, src/jc/jc4.tex:2994–3022"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. Definition(jc3.tex:252–264)은 n 차원 공간 위의 변환 t 의 일반화된 핵(generalized null space)을 N_∞(t) = N(t^n) 으로 정의하고, IV.2 는 이것을 t − λ_i 에 써서 N_∞(t − λ_i) 를 쓴다. 이 항목의 G_λ(T) 는 N_∞(T − λ i_V) 와 같은 정의이다. le:tInvIfftMinLambdaInv(jc4.tex:2994–3002)는 서로 다른 고윳값 λ_i, λ_j 에 대하여 N_∞(t − λ_i) 가 t − λ_j 에 불변이라고 진술하며, (2)는 그것을 모든 다항식 h 에 대해 진술한 것이다. cor:tMinLambdaNilpotent(jc4.tex:1818–1829)는 t − λ 가 멱영인 것은 정확히 t 의 고윳값이 λ 뿐일 때라고 진술한다. (5)의 (ii), (iii)은 G_λ(T) 위의 제한한 사상에서 그 한 방향과 같은 내용이다. (3)을 λ = 0 에 쓰면 G_0(T) = Ker T^n 이 {0} 인 것은 정확히 0 이 고윳값이 아닐 때, 곧 T 가 단사일 때인데, 이것은 연습문제(jc3.tex:434–447, t 가 nonsingular 이면 일반화된 핵이 자명하고 그 역도 성립하는지 묻는 것)와 같은 내용이다. 반례 'λ 배가 되지 않는 일반화된 고유벡터의 예'는 예 ex:SingJordBlock(jc4.tex:1860–2005, 고윳값이 3 하나뿐인 2 × 2 행렬 T 에서 T − 3I 의 거듭제곱의 핵을 계산해 첫 핵이 직선이고 둘째 핵이 공간 전체임을 보이는 것)과 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 고윳값, 고유벡터, $T - \lambda i_V$, 고유공간 $\operatorname{Ker}(T - \lambda i_V)$는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이고, 거듭제곱 $(T - \lambda i_V)^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이며, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]]의 것이다. $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, $T$-불변 부분공간과 제한한 사상 $S|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이며, $V$의 부분공간은 [[subspace|(P1)]]의 제한한 연산으로 벡터공간으로 본다. 영사상은 $o$로 쓰고, 어느 공간 위의 영사상인지는 문맥으로 밝힌다.

**일반화된 고유공간.** 실수 $\lambda$에 대하여
$$
G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)^n
$$
을 $\lambda$에 대한 $T$의 **일반화된 고유공간**(generalized eigenspace)이라 한다. $\lambda$가 $T$의 고윳값이 아니어도 정의한다. $T$가 문맥으로 정해져 있으면 $G_\lambda$로 줄여 쓴다. $v \in V$가 $\lambda$에 속하는 $T$의 **일반화된 고유벡터**(generalized eigenvector)인 것은 정확히 $v \in G_\lambda(T)$이고 $v \ne 0_V$일 때이다.

**깊이.** $\lambda$가 $T$의 고윳값이면 아래 (6)에 의해 자연수 $k$ 가운데 $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$인 것이 있고, [[well-ordering-principle|정렬 원리]]의 (2)와 (1)에 의해 그런 자연수 가운데 가장 작은 것이 하나로 정해진다. 이 자연수를 $T$에서 고윳값 $\lambda$의 **깊이**(depth)라 한다. 깊이에는 기호를 두지 않는다. 고윳값이 아닌 실수에는 깊이를 정의하지 않는다.

**행렬.** $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이면 $G_\lambda(A) = G_\lambda(T_A)$로 정하고($T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것), $A$의 일반화된 고유벡터와 고윳값 $\lambda$의 깊이도 $T_A$의 것으로 정한다.

다음이 성립한다. 아래에서 $\lambda$, $\mu$는 실수이고 $k$는 $0$ 이상인 정수이다.

1. (어떤 거듭제곱이 0 으로 보내는 벡터) $G_\lambda(T)$는 $V$의 부분공간이다. 모든 $k$에서 $\operatorname{Ker}(T - \lambda i_V)^k \subseteq G_\lambda(T)$이고, $k \ge n$이면 $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$이다. $v \in V$에 대하여, $v \in G_\lambda(T)$인 것은 정확히 $(T - \lambda i_V)^k v = 0_V$인 자연수 $k$가 있을 때이다. 특히 고유공간 $\operatorname{Ker}(T - \lambda i_V)$는 $G_\lambda(T)$에 포함된다.
2. (불변) $\mathbb{R}[X]$에서 $\bigl((X - \lambda)^n\bigr)(T) = (T - \lambda i_V)^n$이므로 $G_\lambda(T) = \operatorname{Ker}\bigl((X - \lambda)^n\bigr)(T)$이다. $G_\lambda(T)$는 $T$-불변이고, 모든 $h \in \mathbb{R}[X]$에서 $h(T)$-불변이다. 특히 모든 실수 $\mu$에서 $(T - \mu\, i_V)$-불변이다.
3. (고윳값) $G_\lambda(T) \ne \{0_V\}$인 것은 정확히 $\lambda$가 $T$의 고윳값일 때이다. 따라서 $\lambda$가 $T$의 고윳값이 아니면 $G_\lambda(T) = \{0_V\}$이다. 특히 $V = \{0_V\}$이면 모든 실수 $\lambda$에서 $G_\lambda(T) = \{0_V\} = V$이다.
4. (서로 다른 두 값)
   - (i) $h \in \mathbb{R}[X]$이고 $h(\mu) \ne 0$이면, (2)에 의해 $G_\mu(T)$는 $h(T)$-불변이고, $h(T)$를 $G_\mu(T)$로 제한한 사상 $h(T)|_{G_\mu(T)} : G_\mu(T) \to G_\mu(T)$는 [[isomorphism|동형사상]]이다. 여기서 $h(\mu)$는 [[evaluation-homomorphism|대입 준동형]]의 대입한 값이다.
   - (ii) $\lambda \ne \mu$이면 모든 $k$에서 $(T - \lambda i_V)^k$를 $G_\mu(T)$로 제한한 사상은 $G_\mu(T)$에서 $G_\mu(T)$로의 동형사상이다.
   - (iii) $\lambda \ne \mu$이면 $G_\lambda(T) \cap G_\mu(T) = \{0_V\}$이다.
5. (제한한 사상) $G = G_\lambda(T)$, $S = T|_G : G \to G$라 하고, $i_G$는 $G$ 위의 항등함수, $S - \lambda i_G$는 $L(G, G)$에서의 차이다.
   - (i) 모든 $k$에서 $(S - \lambda i_G)^k = (T - \lambda i_V)^k|_G$이다. 오른쪽은 (2)에 의해 정해지는 제한한 사상이다. 또 $\operatorname{Ker}(S - \lambda i_G)^k = \operatorname{Ker}(T - \lambda i_V)^k$이다.
   - (ii) $k \ge n$이면 $(S - \lambda i_G)^k$는 $G$ 위의 영사상이다. 따라서 $(S - \lambda i_G)^d$가 $G$ 위의 영사상인 자연수 $d$가 있다($d = n + 1$이 그런 수이다).
   - (iii) $G \ne \{0_V\}$이면 $S$의 고윳값은 정확히 $\lambda$ 하나이다. 곧 실수 $\mu$가 $S$의 고윳값인 것은 정확히 $\mu = \lambda$일 때이다.
6. (깊이) $\lambda$가 $T$의 고윳값이라 하자. 그러면 $n \ge 1$이고, 자연수 $k$ 가운데 $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$인 것이 있다($k = n$이 그런 수이다). $e$를 $T$에서 $\lambda$의 깊이라 하고, $G$, $S$는 (5)의 것이라 하자.
   - (i) $1 \le e \le \dim G_\lambda(T) \le n$이다.
   - (ii) $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$인 것은 정확히 $k \ge e$일 때이고, $(S - \lambda i_G)^k$가 $G$ 위의 영사상인 것도 정확히 $k \ge e$일 때이다.
   - (iii) $0 \le k < e$이면 $\operatorname{Ker}(T - \lambda i_V)^k \ne \operatorname{Ker}(T - \lambda i_V)^{k+1}$이고, $\operatorname{Ker}(T - \lambda i_V)^e = \operatorname{Ker}(T - \lambda i_V)^{e+1}$이다. 곧 $e$는 $\operatorname{Ker}(T - \lambda i_V)^k = \operatorname{Ker}(T - \lambda i_V)^{k+1}$인 $0$ 이상의 정수 $k$ 가운데 가장 작은 것이다.
   - (iv) $e = 1$인 것은 정확히 $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)$일 때이다.
7. (행렬) $n$이 자연수이고 $A$가 $n \times n$ 행렬이면
   $$
   \begin{aligned}
   &G_\lambda(A) \\
   &\quad = \{x \in \mathbb{R}^n : \\
   &\qquad (A - \lambda I_n)^n x = 0\}
   \end{aligned}
   $$
   이고, (1)–(6)은 $T$를 $T_A$로 바꾸어 $A$에 대하여 성립한다. 특히 $\lambda$가 $A$의 고윳값이 아니면 $G_\lambda(A) = \{0\}$이다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n$ and let $T \in L(V, V)$. Eigenvalues, eigenvectors, $T - \lambda i_V$ and eigenspaces $\operatorname{Ker}(T - \lambda i_V)$ are those of the entry on eigenvalues and eigenvectors, powers $(T - \lambda i_V)^k$ are those of the entry on powers of linear maps and matrices, and $\operatorname{Ker}$, $\operatorname{Ran}$ are the kernel and range. The evaluation $f(T)$ of $f \in \mathbb{R}[X]$ is that of the entry on polynomials of linear maps; $T$-invariant subspaces and restrictions $S|_E$ are as defined in the entry on invariant subspaces of self-adjoint maps, and subspaces of $V$ are regarded as vector spaces with the restricted operations of (P1). The zero map is written $o$, and the space on which it acts is made clear by context.

**Generalized eigenspace.** For a real number $\lambda$, the subspace
$$
G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)^n
$$
is called the **generalized eigenspace** of $T$ for $\lambda$. It is defined even when $\lambda$ is not an eigenvalue of $T$. When $T$ is clear from context we write $G_\lambda$. A vector $v \in V$ is a **generalized eigenvector** of $T$ belonging to $\lambda$ exactly when $v \in G_\lambda(T)$ and $v \ne 0_V$.

**Depth.** If $\lambda$ is an eigenvalue of $T$, then by (6) below there is a positive integer $k$ with $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$, and by items (2) and (1) of the well-ordering principle the least such positive integer is uniquely determined. This positive integer is called the **depth** of the eigenvalue $\lambda$ of $T$. No symbol is assigned to the depth. Depth is not defined for real numbers that are not eigenvalues.

**Matrices.** If $n$ is a positive integer and $A$ is an $n \times n$ matrix, we set $G_\lambda(A) = G_\lambda(T_A)$ (where $T_A$ is the map of item (2) of the entry on matrix–vector products), and generalized eigenvectors of $A$ and the depth of an eigenvalue $\lambda$ of $A$ are those of $T_A$.

The following hold. Below, $\lambda$ and $\mu$ are real numbers and $k$ is a nonnegative integer.

1. (Vectors killed by some power) $G_\lambda(T)$ is a subspace of $V$. For every $k$, $\operatorname{Ker}(T - \lambda i_V)^k \subseteq G_\lambda(T)$, and if $k \ge n$, then $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$. For $v \in V$, we have $v \in G_\lambda(T)$ exactly when there is a positive integer $k$ with $(T - \lambda i_V)^k v = 0_V$. In particular, the eigenspace $\operatorname{Ker}(T - \lambda i_V)$ is contained in $G_\lambda(T)$.
2. (Invariance) In $\mathbb{R}[X]$ we have $\bigl((X - \lambda)^n\bigr)(T) = (T - \lambda i_V)^n$, so $G_\lambda(T) = \operatorname{Ker}\bigl((X - \lambda)^n\bigr)(T)$. The subspace $G_\lambda(T)$ is $T$-invariant and $h(T)$-invariant for every $h \in \mathbb{R}[X]$; in particular it is $(T - \mu\, i_V)$-invariant for every real $\mu$.
3. (Eigenvalues) $G_\lambda(T) \ne \{0_V\}$ exactly when $\lambda$ is an eigenvalue of $T$. Hence if $\lambda$ is not an eigenvalue of $T$, then $G_\lambda(T) = \{0_V\}$. In particular, if $V = \{0_V\}$, then $G_\lambda(T) = \{0_V\} = V$ for every real $\lambda$.
4. (Two different values)
   - (i) If $h \in \mathbb{R}[X]$ and $h(\mu) \ne 0$, then $G_\mu(T)$ is $h(T)$-invariant by (2), and the restriction $h(T)|_{G_\mu(T)} : G_\mu(T) \to G_\mu(T)$ is an isomorphism. Here $h(\mu)$ is the value of the polynomial $h$ at $\mu$.
   - (ii) If $\lambda \ne \mu$, then for every $k$ the restriction of $(T - \lambda i_V)^k$ to $G_\mu(T)$ is an isomorphism from $G_\mu(T)$ to $G_\mu(T)$.
   - (iii) If $\lambda \ne \mu$, then $G_\lambda(T) \cap G_\mu(T) = \{0_V\}$.
5. (The restriction) Let $G = G_\lambda(T)$ and $S = T|_G : G \to G$; $i_G$ is the identity of $G$ and $S - \lambda i_G$ is the difference in $L(G, G)$.
   - (i) For every $k$, $(S - \lambda i_G)^k = (T - \lambda i_V)^k|_G$, where the right side is the restriction determined by (2). Moreover $\operatorname{Ker}(S - \lambda i_G)^k = \operatorname{Ker}(T - \lambda i_V)^k$.
   - (ii) If $k \ge n$, then $(S - \lambda i_G)^k$ is the zero map on $G$. Hence there is a positive integer $d$ such that $(S - \lambda i_G)^d$ is the zero map on $G$ ($d = n + 1$ is one).
   - (iii) If $G \ne \{0_V\}$, then $\lambda$ is the only eigenvalue of $S$; that is, a real number $\mu$ is an eigenvalue of $S$ exactly when $\mu = \lambda$.
6. (Depth) Suppose $\lambda$ is an eigenvalue of $T$. Then $n \ge 1$, and some positive integer $k$ satisfies $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$ ($k = n$ is one). Let $e$ be the depth of $\lambda$ in $T$, and let $G$, $S$ be as in (5).
   - (i) $1 \le e \le \dim G_\lambda(T) \le n$.
   - (ii) $\operatorname{Ker}(T - \lambda i_V)^k = G_\lambda(T)$ exactly when $k \ge e$, and $(S - \lambda i_G)^k$ is the zero map on $G$ exactly when $k \ge e$.
   - (iii) If $0 \le k < e$, then $\operatorname{Ker}(T - \lambda i_V)^k \ne \operatorname{Ker}(T - \lambda i_V)^{k+1}$, and $\operatorname{Ker}(T - \lambda i_V)^e = \operatorname{Ker}(T - \lambda i_V)^{e+1}$. That is, $e$ is the least nonnegative integer $k$ with $\operatorname{Ker}(T - \lambda i_V)^k = \operatorname{Ker}(T - \lambda i_V)^{k+1}$.
   - (iv) $e = 1$ exactly when $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)$.
7. (Matrices) If $n$ is a positive integer and $A$ is an $n \times n$ matrix, then
   $$
   \begin{aligned}
   &G_\lambda(A) \\
   &\quad = \{x \in \mathbb{R}^n : \\
   &\qquad (A - \lambda I_n)^n x = 0\}
   \end{aligned},
   $$
   and (1)–(6) hold for $A$ with $T$ replaced by $T_A$. In particular, if $\lambda$ is not an eigenvalue of $A$, then $G_\lambda(A) = \{0\}$.
:::

## 직관

고유벡터는 $T - \lambda i_V$를 한 번 걸면 $0_V$가 되는 영벡터가 아닌 벡터입니다. 일반화된 고유벡터는 한 번에 되지 않더라도 몇 번 걸면 $0_V$가 되는, 영벡터가 아닌 벡터입니다. $v$에서 시작해 $(T - \lambda i_V)$를 거듭 걸면 $v, (T - \lambda i_V)v, (T - \lambda i_V)^2 v, \dots$가 이어지다 어느 단계에서 $0_V$에 닿습니다. 늘어선 도미노를 첫째부터 밀면 몇 단계 뒤에 끝에 닿는 것과 비슷합니다. 비유에서 "도미노 한 칸"이 $T - \lambda i_V$를 한 번 거는 것이고, "끝에 닿는다"가 $0_V$가 되는 것입니다. 깊이는 $G_\lambda(T)$ 안의 모든 벡터가 끝에 닿는 데 충분한 가장 적은 단계 수입니다((6)의 (ii)).

몇 번이면 충분한지는 벡터마다 다를 수 있지만, 앞 항목 [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (5)에 의해 언제나 $n = \dim V$번이면 충분합니다. 그래서 "어떤 거듭제곱이 $0_V$로 보내는 벡터 전체"를 하나의 핵 $\operatorname{Ker}(T - \lambda i_V)^n$으로 정의할 수 있습니다((1)). 이 공간은 $T$와 교환되는 사상의 핵이므로 $T$가 그 안의 벡터를 밖으로 내보내지 않습니다((2)).

서로 다른 $\lambda$, $\mu$에 대해 $T - \lambda i_V$는 $G_\mu(T)$ 위에서 되돌릴 수 있습니다((4)). $G_\mu(T)$의 영벡터가 아닌 벡터를 "$\mu$ 쪽으로 무너지는 도미노"라 하면, $T - \lambda i_V$를 아무리 걸어도 그 벡터는 $0_V$가 되지 않습니다. 그래서 두 일반화된 고유공간은 $0_V$에서만 만나고, $T$를 $G_\lambda(T)$로 제한하면 $\lambda$ 말고는 고윳값이 없습니다((5)의 (iii)).

## 증명

:::idea
$G_\lambda(T)$는 $N = T - \lambda i_V$의 거듭제곱의 핵이므로 앞 항목의 사슬의 성질이 그대로 쓰인다. 서로 다른 두 값에 대해서는 $(X - \lambda)^k$와 $(X - \mu)^n$이 서로소이므로, 서로소인 인수와 핵의 분해에서 $G_\mu(T)$ 위의 동형사상이 나온다. 깊이는 핵의 사슬이 멈추는 지수이다.
:::

:::hint
$N = T - \lambda i_V$로 두면 $G_\lambda(T) = \operatorname{Ker} N^n$입니다. [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (1), (4), (5)를 $N$에 쓰세요.
:::

:::hint
(4)의 (i)은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)의 (iv)와 (3)으로 $h$와 $(X - \mu)^n$이 서로소임을 보인 뒤 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (2)의 (iv)를 씁니다. (6)의 (i)의 $e \le \dim G_\lambda(T)$는 앞 항목의 (3)을 $k = e - 1$에 씁니다.
:::

:::proof
$N = T - \lambda i_V$로 둔다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)에 의해 $N \in L(V, V)$이고, 정의에 의해 $G_\lambda(T) = \operatorname{Ker} N^n$이다. [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]을 "사슬"로 줄여 쓴다. 다항식에 대입하는 계산에는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (4)의 (i)(곧 $\bigl((X - c)^k\bigr)(R) = (R - c\, i)^k$, $R$는 어느 벡터공간 위의 선형사상이든 된다)을 쓰고, 이를 "대입하기의 (4)"라 부른다. 정수의 순서에 관한 (Z1)은 [[prime-number|소수]]의, (Z5)–(Z7)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이다.

**(1).** [[kernel-and-range|핵과 상]]의 (1)에 의해 $G_\lambda(T)$는 부분공간이다. 나머지는 사슬의 (5), (4)를 $N$에 쓴 것이다. 마지막 문장은 $k = 1$인 경우이다.

**(2).** 대입하기의 (4)에 의해 $\bigl((X - \lambda)^n\bigr)(T) = (T - \lambda i_V)^n$이고, 따라서 $G_\lambda(T) = \operatorname{Ker}\bigl((X - \lambda)^n\bigr)(T)$이다. [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (1)을 $f = (X - \lambda)^n$에 쓰면 $G_\lambda(T)$는 $T$-불변이고 모든 $h(T)$에 불변이다. $h = X - \mu$이면 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $h(T) = T - \mu\, i_V$이다.

**(3).** $\lambda$가 $T$의 고윳값이면 $\lambda$에 속하는 고유벡터 $v$가 있고, $v \in \operatorname{Ker}(T - \lambda i_V)$이며 $v \ne 0_V$이다(고윳값과 고유벡터의 (1)). (1)에 의해 $v \in G_\lambda(T)$이므로 $G_\lambda(T) \ne \{0_V\}$이다.

거꾸로 $G_\lambda(T) \ne \{0_V\}$이고 $\lambda$가 고윳값이 아니라 하자. 고윳값과 고유벡터의 (2)에 의해 $\operatorname{Ker} N = \{0_V\}$이고, 사슬의 (1)에 의해 $\operatorname{Ker} N^0 = \{0_V\}$이므로 $\operatorname{Ker} N^0 = \operatorname{Ker} N^1$이다. 사슬의 (2)에 의해 $0$ 이상인 모든 $j$에서 $\operatorname{Ker} N^j = \{0_V\}$이고, 특히 $G_\lambda(T) = \operatorname{Ker} N^n = \{0_V\}$이어서 가정과 어긋난다. 따라서 $\lambda$는 고윳값이다.

$V = \{0_V\}$이면 $V$의 부분공간은 $\{0_V\}$뿐이므로 $G_\lambda(T) = \{0_V\} = V$이다.

**(4).** (i) [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)의 (iv)에 의해 $h(\mu) \ne 0$이므로 $h$와 $X - \mu$는 서로소이고, 같은 항목의 (2)의 (i)에 의해 $X - \mu$와 $h$도 서로소이다. 같은 항목의 (3)의 둘째 문장을 $f = X - \mu$에 쓰면 $(X - \mu)^n$과 $h$는 서로소이다. 같은 항목의 (1)에 의해 $a(X - \mu)^n + bh = 1$인 $a, b \in \mathbb{R}[X]$가 있다. [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (2)의 (iv)를 $f = (X - \mu)^n$, $g = h$에 쓰면, $K = \operatorname{Ker}\bigl((X - \mu)^n\bigr)(T)$에 대하여 $h(T|_K) : K \to K$는 동형사상이다. (2)에 의해 $K = G_\mu(T)$이고, 핵의 분해의 (1)에 의해 $h(T|_K) = h(T)|_K$이다.

(ii) $\lambda \ne \mu$이면 서로소인 다항식과 베주 항등식의 (5)에 의해 $(X - \lambda)^k$와 $(X - \mu)^n$은 서로소이다. (i)의 둘째 문장부터를 $h = (X - \lambda)^k$로 그대로 하면 $h(T)|_{G_\mu(T)}$는 동형사상이고, 대입하기의 (4)에 의해 $h(T) = (T - \lambda i_V)^k$이다.

(iii) $v \in G_\lambda(T) \cap G_\mu(T)$라 하자. $(T - \lambda i_V)^n v = 0_V$이고, (ii)를 $k = n$에 쓰면 $(T - \lambda i_V)^n$을 $G_\mu(T)$로 제한한 사상은 동형사상이므로 [[injective-surjective-bijective|단사]]이다. 이 사상은 선형이므로 $0_V$를 $0_V$로 보내고([[linear-map|선형사상]]의 (T1)), $v \in G_\mu(T)$에서도 $0_V$에서도 값이 $0_V$이므로 $v = 0_V$이다. 거꾸로 $0_V$는 두 부분공간에 모두 속한다([[subspace|부분공간]]의 (S1)).

**(5).** (i) (2)에 의해 $G$는 $T$-불변이므로 $S$가 정해지고, $S$는 선형사상이다([[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (2)). $h = (X - \lambda)^k$로 두면 대입하기의 (4)를 $G$ 위의 사상 $S$와 $V$ 위의 사상 $T$에 각각 써서 $h(S) = (S - \lambda i_G)^k$, $h(T) = (T - \lambda i_V)^k$이고, 핵의 분해의 (1)을 $f = (X - \lambda)^n$에 쓰면 $h(S) = h(T)|_G$이다. 따라서 $(S - \lambda i_G)^k = (T - \lambda i_V)^k|_G$이다. 이 사상의 핵은 $G \cap \operatorname{Ker}(T - \lambda i_V)^k$이고, (1)에 의해 $\operatorname{Ker}(T - \lambda i_V)^k \subseteq G$이므로 그 핵은 $\operatorname{Ker}(T - \lambda i_V)^k$이다.

(ii) $k \ge n$이면 (1)에 의해 $\operatorname{Ker}(T - \lambda i_V)^k = G$이므로 (i)에 의해 $\operatorname{Ker}(S - \lambda i_G)^k = G$이고, $(S - \lambda i_G)^k$는 $G$의 모든 벡터를 $0_V$로 보낸다. $n + 1 \ge n$이고 $n + 1$은 자연수이다((Z1)).

(iii) $G \ne \{0_V\}$라 하자. (3)에 의해 $\lambda$는 $T$의 고윳값이므로 $\lambda$에 속하는 $T$의 고유벡터 $v$가 있고, (1)에 의해 $v \in G$이다. 자기수반사상의 고유벡터와 불변 부분공간의 (2)에 의해 $v$는 $\lambda$에 속하는 $S$의 고유벡터이고, $\lambda$는 $S$의 고윳값이다. 거꾸로 $\mu$가 $S$의 고윳값이고 $w \in G$가 $\mu$에 속하는 $S$의 고유벡터라 하자. 같은 항목의 (2)에 의해 $w$는 $\mu$에 속하는 $T$의 고유벡터이므로 $w \in \operatorname{Ker}(T - \mu\, i_V) \subseteq G_\mu(T)$이다((1)). $\mu \ne \lambda$였다면 $w \in G_\lambda(T) \cap G_\mu(T) = \{0_V\}$((4)의 (iii))이어서 $w \ne 0_V$와 어긋난다. 따라서 $\mu = \lambda$이다.

**(6).** $\lambda$가 $T$의 고윳값이라 하자. (3)에 의해 $G_\lambda(T) \ne \{0_V\}$이므로 $V \ne \{0_V\}$이고, [[dimension|유한차원과 차원]]의 (3)에 의해 $n \ne 0$, 곧 $n \ge 1$이다((Z5), (Z1)). $k = n$은 자연수이고 $\operatorname{Ker} N^n = G_\lambda(T)$이므로 깊이 $e$가 정해진다. 깊이의 정의에 의해 $e$는 자연수이고 $\operatorname{Ker} N^e = G_\lambda(T)$이며, $\operatorname{Ker} N^k = G_\lambda(T)$인 모든 자연수 $k$에서 $e \le k$이고, 특히 $e \le n$이다.

(ii) $k \ge e$라 하자. (Z5)에 의해 $k \le n$이거나 $k > n$이다. $k \le n$이면 사슬의 (1)에 의해 $G_\lambda(T) = \operatorname{Ker} N^e \subseteq \operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n = G_\lambda(T)$이므로 $\operatorname{Ker} N^k = G_\lambda(T)$이다. $k > n$이면 (1)에 의해 $\operatorname{Ker} N^k = G_\lambda(T)$이다. 거꾸로 $\operatorname{Ker} N^k = G_\lambda(T)$라 하자. $k = 0$이면 $\operatorname{Ker} N^0 = \{0_V\} \ne G_\lambda(T)$이므로(사슬의 (1)) $k \ne 0$이고, $k$는 자연수이므로 $e \le k$이다. 둘째 문장은 (5)의 (i)에 의해 $\operatorname{Ker}(S - \lambda i_G)^k = \operatorname{Ker} N^k$이고, $(S - \lambda i_G)^k$가 $G$ 위의 영사상인 것은 정확히 그 핵이 $G$일 때이므로 첫 문장에서 나온다.

(iii) 먼저 $\operatorname{Ker} N^{e-1} \ne \operatorname{Ker} N^e$임을 보인다. $e - 1 \ge 0$이다. 두 핵이 같았다면 사슬의 (2)에 의해 $n \ge e > e - 1$이므로 $\operatorname{Ker} N^n = \operatorname{Ker} N^{e-1}$, 곧 $\operatorname{Ker} N^{e-1} = G_\lambda(T)$이다. (ii)에 의해 $e - 1 \ge e$이어야 하는데, [[well-ordering-principle|정렬 원리]]의 진술의 (L3)에 의해 $e - 1 < e$이므로 같은 진술의 (L1)과 어긋난다. 따라서 두 핵은 다르다. 사슬의 (3)을 $k = e - 1$에 쓰면 $0 \le k < e$인 모든 $k$에서 $\operatorname{Ker} N^k \ne \operatorname{Ker} N^{k+1}$이다. 또 (ii)에 의해 $\operatorname{Ker} N^e = G_\lambda(T) = \operatorname{Ker} N^{e+1}$이다. 따라서 $\operatorname{Ker} N^k = \operatorname{Ker} N^{k+1}$인 $0$ 이상의 정수 가운데 $e$보다 작은 것은 없고 $e$는 그런 정수이다.

(i) $e \ge 1$은 $e$가 자연수이기 때문이다((Z1)). 사슬의 (3)을 $k = e - 1$에 쓰면 (iii)에서 보인 $\operatorname{Ker} N^{e-1} \ne \operatorname{Ker} N^e$에 의해 $\dim \operatorname{Ker} N^e \ge e$이고, $\operatorname{Ker} N^e = G_\lambda(T)$이다. [[dimension-of-subspace|부분공간의 차원]]의 (2)에 의해 $\dim G_\lambda(T) \le n$이다.

(iv) (ii)를 $k = 1$에 쓰면 $\operatorname{Ker} N = G_\lambda(T)$인 것은 정확히 $1 \ge e$일 때이고, (i)의 $e \ge 1$과 함께 정확히 $e = 1$일 때이다.

**(7).** [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $T_A - \lambda i_{\mathbb{R}^n} = T_{A - \lambda I_n}$이고, 사슬의 (6)을 $A - \lambda I_n$에 쓰면 $\operatorname{Ker}(T_{A - \lambda I_n})^n = \{x : (A - \lambda I_n)^n x = 0\}$이다. $\mathbb{R}^n$은 유한차원이고 차원이 $n$이며([[dimension|유한차원과 차원]]의 (4)), 나머지는 (1)–(6)을 $T_A$에 쓴 것이다. 마지막 문장은 (3)이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각행렬에서 고유공간과 같은 일반화된 고유공간]
$D = \operatorname{diag}(3, 3, -1)$이면 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (5)의 (i)에 의해 $D - 3I_3 = \operatorname{diag}(0, 0, -4)$이고, [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (8)에 의해 $(D - 3I_3)^3 = \operatorname{diag}(0, 0, (-4)^3)$이므로 $G_3(D) = \{x : -64x_3 = 0\} = \operatorname{span}(e_1, e_2)$입니다. $D - 3I_3$의 핵도 $\operatorname{span}(e_1, e_2)$이므로 $G_3(D)$는 고유공간과 같고, (6)의 (iv)에 의해 깊이는 $1$입니다. 같은 방법으로 $(D + I_3)^3 = \operatorname{diag}(64, 64, 0)$이므로 $G_{-1}(D) = \operatorname{span}(e_3)$이고 깊이는 $1$입니다. 대각행렬은 위삼각행렬이므로(기저·닮음·대각·삼각과 다항식 대입의 (6)의 (i)) [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 (2)에 의해 $D$의 고윳값은 대각성분 $3$, $-1$뿐이므로, (3)에 의해 그 밖의 실수 $\lambda$에서는 $G_\lambda(D) = \{0\}$입니다.
:::

:::counterexample[λ 배가 되지 않는 일반화된 고유벡터의 예]
일반화된 고유벡터에 $T$를 걸면 $\lambda$배가 된다고 생각하기 쉽지만, 그것은 고유벡터에서만 맞습니다.
$$
\begin{aligned}
B &= \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}, \\
B - 2I_2 &= \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}
\end{aligned}
$$
이면 $(B - 2I_2)^2$의 성분은 $(-1)(-1) + 1 \cdot (-1) = 0$, $(-1) \cdot 1 + 1 \cdot 1 = 0$이고 둘째 행도 같으므로 $(B - 2I_2)^2$은 영행렬입니다. 따라서 $G_2(B) = \mathbb{R}^2$이고 $e_1 = (1, 0)$은 $2$에 속하는 일반화된 고유벡터입니다. 그런데 $Be_1 = (1, -1)$이고 $2e_1 = (2, 0)$이므로 $Be_1 \ne 2e_1$입니다. 고유공간 $\{x : (B - 2I_2)x = 0\}$은 $-x_1 + x_2 = 0$, 곧 $\operatorname{span}((1, 1))$이어서 $G_2(B)$보다 작고, 깊이는 $2$입니다.
:::

## 확인 질문

:::check[dim V = 0 이면 G_λ(T) 와 깊이는 무엇인가?]
$V = \{0_V\}$이므로 (3)에 의해 모든 실수 $\lambda$에서 $G_\lambda(T) = \{0_V\} = V$입니다. $V = \{0_V\}$에는 영벡터가 아닌 벡터가 없으므로 $T$에는 고윳값이 없고, 따라서 깊이는 어느 실수에서도 정의되지 않습니다.
:::

:::check[dim V = n ≥ 1 이고 T = 5 i_V 이면 G_5(T), 깊이, 그리고 5 가 아닌 λ 의 G_λ(T) 는 무엇인가?]
$T - 5\, i_V$는 영사상이므로 그 핵이 $V$이고, (1)에 의해 $G_5(T) = V$입니다. $\operatorname{Ker}(T - 5\, i_V) = G_5(T)$이므로 (6)의 (iv)에 의해 깊이는 $1$입니다. $\lambda \ne 5$이면 $T - \lambda i_V = (5 - \lambda)i_V$이고 $5 - \lambda \ne 0$이므로 이 사상은 단사이고 $\lambda$는 고윳값이 아닙니다. (3)에 의해 $G_\lambda(T) = \{0_V\}$입니다.
:::
