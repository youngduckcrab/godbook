---
title: 서로소인 인수와 핵의 분해
title_en: Kernel Decomposition for Coprime Factors
aliases: [핵의 직합 분해, primary decomposition, kernel decomposition]
kind: theorem
field: linear-algebra
msc: ["15A04", "15A18"]
level: undergrad
summary: 선형사상 T 와 서로소인 두 다항식 f, g 에 대하여 f(T) 의 핵과 g(T) 의 핵은 T-불변이고 교집합이 영벡터뿐이며 그 합이 (fg)(T) 의 핵이고, f(T) 의 핵 위에서 g(T) 는 동형사상이다. 둘씩 서로소인 여러 다항식에 대해서도 핵들이 일차독립이고 그 합이 곱의 핵이며, 그 다항식들이 모두 나누는 다항식은 그 곱으로도 나누어떨어진다.
requires: [function, inverse-function, real-number-arithmetic, vector-space, vector-space-basic-properties, subspace, subspace-intersection-and-sum, linear-combination-and-span, standard-basis, linear-map, linear-maps-form-a-vector-space, kernel-and-range, isomorphism, independent-subspaces, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, matrix-product, eigenvalue-examples, mathematical-induction, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, coprime-polynomials-and-bezout, polynomial-of-linear-map, polynomial-of-map-and-matrices, polynomial-on-eigenvectors-and-invariant-subspaces]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.1 Invariant subspaces 의 본문과 Lemma 3.1, p.259; 9장 3.2 Generalized eigenspaces 의 Theorem 3.4, Lemma 3.6 과 그 증명, p.262; Lemma 3.7 과 Theorem 3.4 의 증명의 끝, pp.263–264; 4장 1.4 Complex vs real spaces, p.102; 4장 2절 연습문제 2.14, p.116"
    checked: original
    note: "출처 9장 3.1(p.259)은 A-불변 부분공간은 p(A) 에도 불변이라고 적고, Lemma 3.1 p(A|_E) = p(A)|_E 의 증명을 'The proof is trivial' 로 둔다. (1)은 그것을 핵 Ker f(T) 에 쓴 것이다. 출처 Theorem 3.4(p.262)는 스펙트럼 σ(A) 의 점 λ_1, …, λ_r 의 일반화된 고유공간들이 부분공간의 기저(basis of subspaces)를 이룬다고 진술한다. 그 증명은 특성다항식 p 에서 p_k = p/(z − λ_k)^{m_k} 를 만들고, 스펙트럼 사상 정리로 B = q(A)(q = p_1 + ⋯ + p_r)가 가역임을 보인 뒤 P_k = B^{-1}p_k(A) 의 성질(Lemma 3.7, p.263)로 v = P_1v + ⋯ + P_rv 와 그 표현의 유일성을 얻는다. Lemma 3.7 의 a) P_1 + ⋯ + P_r = I 는 항등사상을 A 의 다항식이 들어간 조각들로 쪼개는 것으로, (2)의 (ii)에서 i_V = (af)(T) + (bg)(T) 로 쪼개는 것과 같은 발상이다. 이 항목은 스펙트럼 사상 정리 대신 베주 항등식(coprime-polynomials-and-bezout 의 (1))을 쓰고, 서로소인 다항식 일반에 대하여 진술한다. 출처 Lemma 3.6 의 (3.3)(A − λ_kI)^{m_k}|_{E_k} = 0 과 그 둘째 증명(p.262)이 쓰는 'p_k(A)|_{E_k} = p_k(A_k) 는 가역이다'는, f_j = (X − λ_j)^{m_j} 로 둘 때 (3)의 (ii)의 두 결론과 같은 꼴이다. 출처 4장 연습문제 2.14(p.116)는 두 부분공간이 일차독립인 것은 정확히 V_1 ∩ V_2 = {0} 일 때임을 보이라 하는데, (2)의 (i)의 둘째 문장은 그 사실(independent-subspaces 의 (4))을 쓴 것이다. 반례 '곱에 대입한 것이 영행렬이 아닌 예'의 J 는 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다. 출처는 스칼라를 실수 또는 복소수로 두고, 이 항목은 실수만 쓴다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 Lemma le:tInvIfftMinLambdaInv, src/jc/jc4.tex:2994–3022; IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1546–1568"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. le:tInvIfftMinLambdaInv(jc4.tex:2994–3003)는 서로 다른 고윳값 λ_i, λ_j 에 대하여 일반화된 핵 N_∞(t − λ_i) 와 일반화된 상 R_∞(t − λ_i) 가 t − λ_j 에 불변이라고 진술한다. (1)은 그것을 핵 Ker f(T) 와 모든 h(T) 에 대해 진술한 것이고, 이 항목은 실수에서 진술한다. 반례 '서로소가 아닌 두 인수의 예'의 N 은 IV.1 의 연습문제(jc4.tex:1546–1568, 최소다항식의 차수가 n 이면 대각화 가능한지 묻는 것)의 풀이가 드는 행렬 N 과 같은 행렬이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(베주로 나눈 두 조각이 각 핵에 드는지, 서로소 가정이 빠지면 거짓인 경우, E = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. $V$는 유한차원이 아니어도 된다. 영사상 $o$와 항등함수 $i_V$, 다항식환 $\mathbb{R}[X]$와 상수 다항식과 읽는 약속은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]와 [[polynomial-ring|다항식환]]의 것이고, $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 다항식이 서로소라는 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 것이고, $\mathbb{R}[X]$의 원소의 열의 곱 $f_1 \cdots f_r$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $\operatorname{Ker}$는 [[kernel-and-range|핵과 상]]의 것이고, $T$-불변 부분공간과 제한한 사상 $S|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다(그 정의는 $L(V, V)$의 모든 원소 $S$에 쓴다). 두 부분공간의 합은 [[subspace-intersection-and-sum|부분공간의 교집합과 합]]의 것이고, 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 것이며, 동형사상과 역함수는 [[isomorphism|동형사상]]의 것이다. 아래에서 $f$, $g$, $h$는 $\mathbb{R}[X]$의 원소이다.

1. (핵은 불변) $K = \operatorname{Ker} f(T)$는 $V$의 부분공간이고 $T$-불변이며, 모든 $h$에서 $h(T)$-불변이다. 또 모든 $h$에서 $h(T|_K) = h(T)|_K$이고, 특히 $f(T|_K)$는 $K$ 위의 영사상이다.
2. (서로소인 두 인수) $f$와 $g$가 서로소이고 $a, b \in \mathbb{R}[X]$가 $af + bg = 1$을 만족한다고 하자. (서로소인 $f$, $g$에는 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (1)에 의해 이런 $a$, $b$가 있다.)
   - (i) $\operatorname{Ker} f(T) \cap \operatorname{Ker} g(T) = \{0_V\}$이다. 곧 부분공간들 $\operatorname{Ker} f(T)$, $\operatorname{Ker} g(T)$는 일차독립이다.
   - (ii) $\operatorname{Ker}(fg)(T) = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$이다. 자세히는, $v \in \operatorname{Ker}(fg)(T)$이면 $(bg)(T)v \in \operatorname{Ker} f(T)$이고 $(af)(T)v \in \operatorname{Ker} g(T)$이며 $v = (bg)(T)v + (af)(T)v$이다.
   - (iii) $(fg)(T) = o$인 것은 정확히 $V = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$일 때이다.
   - (iv) $K = \operatorname{Ker} f(T)$라 하면 $g(T|_K) : K \to K$는 동형사상이고 그 역함수는 $b(T|_K)$이다. 특히 $v \in K$이고 $g(T)v = 0_V$이면 $v = 0_V$이다.
3. (둘씩 서로소인 여러 인수) $r$이 자연수이고 $f_1, \dots, f_r$이 $\mathbb{R}[X]$의 원소의 열로서 $i \ne j$인 모든 $i, j \in \{1, \dots, r\}$에서 $f_i$와 $f_j$가 서로소라 하자. $j$번째 값이 $K_j = \operatorname{Ker} f_j(T)$인 길이 $r$인 부분공간의 열 $K_1, \dots, K_r$을 생각한다.
   - (i) 부분공간들 $K_1, \dots, K_r$은 일차독립이고 $K_1 + \cdots + K_r = \operatorname{Ker}(f_1 \cdots f_r)(T)$이다.
   - (ii) 모든 $j$에서 $K_j$는 $T$-불변이고 $f_j(T|_{K_j})$는 $K_j$ 위의 영사상이다. $i \ne j$이면 $f_i(T|_{K_j}) : K_j \to K_j$는 동형사상이다.
   - (iii) $(f_1 \cdots f_r)(T) = o$인 것은 정확히 $V = K_1 + \cdots + K_r$일 때이다.
   - (iv) (곱의 나누어떨어짐, $T$와 무관) $h \in \mathbb{R}[X]$이고 모든 $j$에서 $f_j \mid h$이면 $f_1 \cdots f_r \mid h$이다. 또 $f_1 \cdots f_{r-1}$과 $f_r$은 서로소이다($r \ge 2$일 때).
4. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다. [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $f(T_A) = T_{f(A)}$이므로 $\operatorname{Ker} f(T_A) = \{x \in \mathbb{R}^n : f(A)x = 0\}$이다. 따라서 (1)–(3)을 $V = \mathbb{R}^n$, $T = T_A$에 쓰면, 예컨대 $f$와 $g$가 서로소이고 $(fg)(A)$가 영행렬이면 $\mathbb{R}^n$은 $\{x : f(A)x = 0\}$과 $\{x : g(A)x = 0\}$의 합이고 이 두 부분공간의 교집합은 $\{0\}$이다.
:::

:::english
Let $V$ be a vector space and $T \in L(V, V)$. The space $V$ need not be finite-dimensional. The zero map $o$, the identity $i_V$, the polynomial ring $\mathbb{R}[X]$ and its reading convention for constant polynomials are those of the entries on polynomials of linear maps and on polynomial rings, and $f(T)$, $f(A)$ denote the evaluation of $f \in \mathbb{R}[X]$ at $T$ and at $A$. Coprimality of polynomials is that of the entry on coprime polynomials and Bézout's identity, and products $f_1 \cdots f_r$ of sequences in $\mathbb{R}[X]$ are those of the entry on finite products in a commutative ring. $\operatorname{Ker}$ is the kernel; $T$-invariant subspaces and restrictions $S|_E$ are as defined in the entry on invariant subspaces of self-adjoint maps (that definition is used for every $S \in L(V, V)$). Sums of two subspaces, sums and linear independence of sequences of subspaces, isomorphisms and inverse functions are those of the corresponding entries. Below, $f$, $g$, $h$ are elements of $\mathbb{R}[X]$.

1. (Kernels are invariant) $K = \operatorname{Ker} f(T)$ is a subspace of $V$, it is $T$-invariant, and it is $h(T)$-invariant for every $h$. Moreover $h(T|_K) = h(T)|_K$ for every $h$; in particular $f(T|_K)$ is the zero map on $K$.
2. (Two coprime factors) Suppose $f$ and $g$ are coprime and $a, b \in \mathbb{R}[X]$ satisfy $af + bg = 1$. (For coprime $f$, $g$ such $a$, $b$ exist by item (1) of the entry on Bézout's identity.)
   - (i) $\operatorname{Ker} f(T) \cap \operatorname{Ker} g(T) = \{0_V\}$; that is, the subspaces $\operatorname{Ker} f(T)$, $\operatorname{Ker} g(T)$ are linearly independent.
   - (ii) $\operatorname{Ker}(fg)(T) = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$. More precisely, if $v \in \operatorname{Ker}(fg)(T)$ then $(bg)(T)v \in \operatorname{Ker} f(T)$, $(af)(T)v \in \operatorname{Ker} g(T)$, and $v = (bg)(T)v + (af)(T)v$.
   - (iii) $(fg)(T) = o$ exactly when $V = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$.
   - (iv) With $K = \operatorname{Ker} f(T)$, the map $g(T|_K) : K \to K$ is an isomorphism whose inverse is $b(T|_K)$. In particular, if $v \in K$ and $g(T)v = 0_V$, then $v = 0_V$.
3. (Several pairwise coprime factors) Let $r$ be a positive integer and let $f_1, \dots, f_r$ be a sequence in $\mathbb{R}[X]$ such that $f_i$ and $f_j$ are coprime for all $i \ne j$ in $\{1, \dots, r\}$. Consider the sequence of subspaces $K_1, \dots, K_r$ of length $r$ whose $j$th value is $K_j = \operatorname{Ker} f_j(T)$.
   - (i) The subspaces $K_1, \dots, K_r$ are linearly independent and $K_1 + \cdots + K_r = \operatorname{Ker}(f_1 \cdots f_r)(T)$.
   - (ii) For every $j$, $K_j$ is $T$-invariant and $f_j(T|_{K_j})$ is the zero map on $K_j$. If $i \ne j$, then $f_i(T|_{K_j}) : K_j \to K_j$ is an isomorphism.
   - (iii) $(f_1 \cdots f_r)(T) = o$ exactly when $V = K_1 + \cdots + K_r$.
   - (iv) (Divisibility of the product; independent of $T$) If $h \in \mathbb{R}[X]$ and $f_j \mid h$ for every $j$, then $f_1 \cdots f_r \mid h$. Moreover, if $r \ge 2$, then $f_1 \cdots f_{r-1}$ and $f_r$ are coprime.
4. (Matrices) Let $n$ be a positive integer and $A$ an $n \times n$ matrix, and let $T_A$ be the map of item (2) of the entry on matrix–vector products. By item (2) of the entry on bases, similarity and polynomial evaluation, $f(T_A) = T_{f(A)}$, so $\operatorname{Ker} f(T_A) = \{x \in \mathbb{R}^n : f(A)x = 0\}$. Hence (1)–(3) apply with $V = \mathbb{R}^n$ and $T = T_A$; for example, if $f$ and $g$ are coprime and $(fg)(A)$ is the zero matrix, then $\mathbb{R}^n$ is the sum of $\{x : f(A)x = 0\}$ and $\{x : g(A)x = 0\}$, and these two subspaces meet only in $\{0\}$.
:::

## 직관

$f$와 $g$가 서로소이면 베주 항등식 $af + bg = 1$이 있고, 여기에 $T$를 대입하면 항등사상이 두 조각으로 쪼개집니다.
$$
i_V = (af)(T) + (bg)(T)
$$
벡터 $v$를 이 두 조각으로 보내 $v = (bg)(T)v + (af)(T)v$로 나누면, $(fg)(T)v = 0_V$일 때 앞 조각에 $f(T)$를 걸면 $b(T)\bigl((fg)(T)v\bigr) = 0_V$가 되고 뒤 조각에 $g(T)$를 걸면 $a(T)\bigl((fg)(T)v\bigr) = 0_V$가 됩니다. 그래서 앞 조각은 $f(T)$의 핵에, 뒤 조각은 $g(T)$의 핵에 들어갑니다((2)의 (ii)). 두 핵에 함께 든 벡터는 두 조각이 모두 $0_V$이므로 $0_V$뿐입니다((2)의 (i)).

섞인 두 가지 물감을 두 가지 용매로 녹여 내는 것에 비유할 수 있습니다. 용매 $(bg)(T)$는 $f(T)$가 지우는 성분만 남기고, 용매 $(af)(T)$는 $g(T)$가 지우는 성분만 남기며, 두 용매를 합치면 아무것도 녹이지 않는 물($i_V$)이 됩니다. 비유의 "두 용매를 합치면 물"이 베주 항등식이고, "각 용매가 한 성분만 남긴다"가 (2)의 (ii)입니다. 다만 각 용매가 한 성분만 남긴다는 것은 $(fg)(T)$가 $0_V$로 보내는 벡터에서만 맞습니다. $f$와 $g$가 서로소이면 두 핵의 합은 언제나 $\operatorname{Ker}(fg)(T)$이므로, 그 합이 $V$ 전체인 것은 정확히 $(fg)(T)$가 영사상일 때입니다((2)의 (iii)).

$f(T)$의 핵 위에서 $g(T)$를 되돌리는 사상도 같은 식에서 나옵니다. $f(T)v = 0_V$이면 $v = b(T)\bigl(g(T)v\bigr)$이므로 $b(T)$가 그 핵 위에서 $g(T)$의 역함수 노릇을 합니다((2)의 (iv)). 인수가 여럿이면 하나씩 떼어 내며 같은 일을 되풀이합니다((3)). 이 분해에서 $V$가 유한차원이라는 것은 쓰지 않습니다.

## 증명

:::idea
베주 항등식 $af + bg = 1$에 $T$를 대입하면 $i_V = (af)(T) + (bg)(T)$이다. 다항식에 대입한 것이 곱을 보존하고 서로 교환되므로, 각 조각이 어느 핵에 들어가는지와 두 핵의 교집합이 $\{0_V\}$라는 것이 이 식에서 바로 나온다. 여러 인수는 인수의 개수에 대한 귀납으로 다룬다.
:::

:::hint
$v \in \operatorname{Ker}(fg)(T)$에 대하여 $f(T)\bigl((bg)(T)v\bigr) = (b\,(fg))(T)v$임을 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (3)의 (ii)와 $\mathbb{R}[X]$의 곱의 교환법칙으로 보이세요.
:::

:::hint
(3)은 $r$에 대한 귀납법입니다. $f_1 \cdots f_{r-1}$과 $f_r$이 서로소라는 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (3)에서 나오고, 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 (5)로 확인합니다.
:::

:::proof
아래에서 다항식에 대입하는 계산에는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 다음 번호를 쓰고, 아래에서 "대입하기의 (n)"으로 가리킨다. (2): 상수 다항식 $1$에 대하여 $1(T) = i_V$. (3)의 (i): $(p + q)(T) = p(T) + q(T)$. (3)의 (ii): $(pq)(T) = p(T) \circ q(T) = q(T) \circ p(T)$. $\mathbb{R}[X]$는 가환환이므로([[polynomial-ring|다항식환]]) 곱의 순서를 바꿀 수 있다. 선형사상은 영벡터를 영벡터로 보낸다([[linear-map|선형사상]]의 (T1)).

**(1).** [[kernel-and-range|핵과 상]]의 (1)에 의해 $K$는 $V$의 부분공간이다. [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (4)의 "특히" 이하에 의해 $K = \operatorname{Ker} f(T)$는 $T$-불변이고 모든 $h(T)$에 불변이다. 같은 항목의 대입하기의 (3)의 (ii)에 의해 $h(T|_K) = h(T)|_K$이다. $v \in K$이면 $f(T|_K)v = f(T)v = 0_V$이므로 $f(T|_K)$는 $K$의 모든 원소를 $0_V$로 보내고, 곧 $K$ 위의 영사상이다.

**(2).** $1 = af + bg$에 $T$를 대입하면 대입하기의 (2)와 (3)의 (i)에 의해 $i_V = (af)(T) + (bg)(T)$이다. 따라서 모든 $v \in V$에서
$$
v = (af)(T)v + (bg)(T)v
$$
이다. 이 등식을 (가)라 부른다.

(i) $v \in \operatorname{Ker} f(T) \cap \operatorname{Ker} g(T)$라 하자. 대입하기의 (3)의 (ii)에 의해 $(af)(T)v = a(T)\bigl(f(T)v\bigr) = a(T)0_V = 0_V$이고, 같은 방법으로 $(bg)(T)v = b(T)\bigl(g(T)v\bigr) = 0_V$이다. (가)에 의해 $v = 0_V + 0_V = 0_V$이다. 거꾸로 $0_V$는 두 부분공간에 모두 속하므로([[subspace|부분공간]]의 (S1)) 교집합은 $\{0_V\}$이다. 두 핵을 차례로 값으로 갖는 길이 $2$인 부분공간의 열에 대하여, [[independent-subspaces|일차독립인 부분공간들]]의 (4)에 의해 교집합이 $\{0_V\}$인 것은 정확히 두 부분공간이 일차독립일 때이다.

(ii) $v \in \operatorname{Ker}(fg)(T)$라 하고 $u = (bg)(T)v$, $w = (af)(T)v$로 두자. $\mathbb{R}[X]$에서 $f(bg) = b(fg)$이므로 대입하기의 (3)의 (ii)에 의해
$$
\begin{aligned}
f(T)u &= \bigl(f(bg)\bigr)(T)v \\
&= \bigl(b(fg)\bigr)(T)v \\
&= b(T)\bigl((fg)(T)v\bigr) \\
&= b(T)0_V = 0_V
\end{aligned}
$$
이다. 곧 $u \in \operatorname{Ker} f(T)$이다. 같은 방법으로 $g(af) = a(fg)$이므로 $g(T)w = a(T)\bigl((fg)(T)v\bigr) = 0_V$이고 $w \in \operatorname{Ker} g(T)$이다. (가)에 의해 $v = w + u = u + w$이다. 따라서 $v \in \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$이다.

거꾸로 대입하기의 (3)의 (ii)에 의해 $(fg)(T) = g(T) \circ f(T)$이므로 $f(T)v = 0_V$이면 $(fg)(T)v = g(T)0_V = 0_V$이고, 곧 $\operatorname{Ker} f(T) \subseteq \operatorname{Ker}(fg)(T)$이다. 대입하기의 (3)의 (ii)에 의해 $(fg)(T) = f(T) \circ g(T)$이므로 같은 방법으로 $\operatorname{Ker} g(T) \subseteq \operatorname{Ker}(fg)(T)$이다. $\operatorname{Ker}(fg)(T)$는 부분공간이므로([[kernel-and-range|핵과 상]]의 (1)) [[subspace-intersection-and-sum|부분공간의 교집합과 합]]의 (3)에 의해 $\operatorname{Ker} f(T) + \operatorname{Ker} g(T) \subseteq \operatorname{Ker}(fg)(T)$이다. 두 포함에서 등식이 나온다.

(iii) $(fg)(T) = o$인 것은 정확히 모든 $v \in V$에서 $(fg)(T)v = 0_V$일 때, 곧 $\operatorname{Ker}(fg)(T) = V$일 때이다. (ii)에 의해 $\operatorname{Ker}(fg)(T) = \operatorname{Ker} f(T) + \operatorname{Ker} g(T)$이므로 결론이 나온다.

(iv) (1)에 의해 $K$는 $T$-불변이고, $g(T|_K) = g(T)|_K$, $b(T|_K) = b(T)|_K$이며 둘 다 $K$에서 $K$로의 선형사상이다([[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (2)). $v \in K$라 하자. 대입하기의 (3)의 (ii)에 의해 $b(T)\bigl(g(T)v\bigr) = (bg)(T)v$이고, (가)와 $(af)(T)v = a(T)\bigl(f(T)v\bigr) = a(T)0_V = 0_V$에 의해 $(bg)(T)v = v$이다. 또 $\mathbb{R}[X]$에서 $gb = bg$이므로 $g(T)\bigl(b(T)v\bigr) = (gb)(T)v = (bg)(T)v = v$이다. 따라서
$$
\begin{aligned}
b(T|_K) \circ g(T|_K) &= i_K, \\
g(T|_K) \circ b(T|_K) &= i_K
\end{aligned}
$$
이고, [[isomorphism|동형사상]]의 (3)에 의해 $g(T|_K)$는 동형사상이며 그 역함수는 $b(T|_K)$이다. 특히 $v \in K$이고 $g(T)v = 0_V$이면 $v = b(T)\bigl(g(T)v\bigr) = b(T)0_V = 0_V$이다.

**(3).** $r$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. 명제는 "둘씩 서로소인 길이 $r$인 모든 열 $f_1, \dots, f_r$에 대하여 (i)이 성립한다"이다.

$r = 1$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (1)에 의해 $f_1 \cdots f_r = f_1$이고, [[independent-subspaces|일차독립인 부분공간들]]의 (1), (2)에 의해 $K_1 + \cdots + K_r = K_1$이며 길이 $1$인 부분공간의 열은 일차독립이다. 따라서 (i)이 성립한다.

$r \ge 2$이고 길이 $r - 1$에서 (i)이 성립한다고 하자. $f' = f_1 \cdots f_{r-1}$, $W' = K_1 + \cdots + K_{r-1}$로 두자. 처음 $r - 1$개의 열도 둘씩 서로소이므로 귀납 가정에 의해 부분공간들 $K_1, \dots, K_{r-1}$은 일차독립이고 $W' = \operatorname{Ker} f'(T)$이다. $j \le r - 1$이면 $f_j$와 $f_r$이 서로소이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (3)에 의해 $f'$과 $f_r$은 서로소이다. (2)의 (i), (ii)를 $f'$, $f_r$에 쓰면 $W' \cap K_r = \operatorname{Ker} f'(T) \cap \operatorname{Ker} f_r(T) = \{0_V\}$이고 $W' + K_r = \operatorname{Ker}(f' f_r)(T)$이다. 일차독립인 부분공간들의 (5)에 의해 $K_1, \dots, K_r$은 일차독립이고, 같은 항목의 (1)에 의해 $K_1 + \cdots + K_r = W' + K_r$이다. 가환환의 유한 곱과 거듭제곱의 (2)에 의해 $f' f_r = f_1 \cdots f_r$이므로 $K_1 + \cdots + K_r = \operatorname{Ker}(f_1 \cdots f_r)(T)$이다. 따라서 길이 $r$에서 (i)이 성립한다.

(ii) 앞 문장은 (1)을 $f = f_j$에 쓴 것이다. $i \ne j$이면 $f_j$와 $f_i$가 서로소이므로, (2)의 (iv)를 $f = f_j$, $g = f_i$에 쓰면 $f_i(T|_{K_j})$는 $K_j$에서 $K_j$로의 동형사상이다.

(iii) $(f_1 \cdots f_r)(T) = o$인 것은 정확히 그 핵이 $V$일 때이므로 (i)에서 결론이 나온다.

(iv) 둘째 문장은 (i)의 귀납 단계에서 보였다(베주 항등식의 (3)). 첫 문장은 $r$에 대한 수학적 귀납법으로 보인다. $r = 1$이면 $f_1 \cdots f_r = f_1$이고 가정 $f_1 \mid h$가 결론이다. $r \ge 2$이고 길이 $r - 1$에서 성립한다고 하자. 처음 $r - 1$개의 열도 둘씩 서로소이고 그 항이 모두 $h$를 나누므로 귀납 가정에 의해 $f' = f_1 \cdots f_{r-1}$은 $h$를 나눈다. $f'$과 $f_r$은 서로소이고 $f_r \mid h$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (4)의 (ii)에 의해 $f' f_r \mid h$이고, 가환환의 유한 곱과 거듭제곱의 (2)에 의해 $f' f_r = f_1 \cdots f_r$이다.

**(4).** [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $f(T_A) = T_{f(A)}$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 모든 $x \in \mathbb{R}^n$에서 $T_{f(A)}x = f(A)x$이므로 $\operatorname{Ker} f(T_A) = \{x \in \mathbb{R}^n : f(A)x = 0\}$이다. $(fg)(A)$가 영행렬이면 같은 이유로 $(fg)(T_A) = T_{(fg)(A)}$는 영사상이고, (2)의 (i), (iii)에서 마지막 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ² 를 두 고유공간으로 나누는 식]
$$
A = \begin{pmatrix} 1 & 3 \\ 0 & -2 \end{pmatrix}
$$
와 $f = X - 1$, $g = X + 2$를 생각합시다. $\mathbb{R}[X]$에서
$$
-\tfrac{1}{3}(X - 1) + \tfrac{1}{3}(X + 2) = 1
$$
이므로 $a = -\tfrac{1}{3}$, $b = \tfrac{1}{3}$(상수 다항식)으로 $af + bg = 1$이고, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (1)에 의해 $f$와 $g$는 서로소입니다. [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)에 의해 $f(A) = A - I_2$, $g(A) = A + 2I_2$이고
$$
\begin{aligned}
(fg)(A) &= (A - I_2)(A + 2I_2) \\
&= \begin{pmatrix} 0 & 3 \\ 0 & -3 \end{pmatrix}\begin{pmatrix} 3 & 3 \\ 0 & 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $v = (x, y)$에 대하여 (2)의 (ii)의 두 조각은
$$
\begin{aligned}
(bg)(A)v &= \tfrac{1}{3}(A + 2I_2)v \\
&= (x + y,\ 0), \\
(af)(A)v &= -\tfrac{1}{3}(A - I_2)v \\
&= (-y,\ y)
\end{aligned}
$$
이고, 더하면 $(x, y)$입니다. $(A - I_2)(x + y, 0) = (0, 0)$이고 $(A + 2I_2)(-y, y) = (-3y + 3y, 0) = (0, 0)$이므로 앞 조각은 $\{x : (A - I_2)x = 0\} = \operatorname{span}(e_1)$에, 뒤 조각은 $\{x : (A + 2I_2)x = 0\} = \operatorname{span}((-1, 1))$에 들어 있습니다. (4)에 의해 $\mathbb{R}^2$는 이 두 직선의 합이고 두 직선은 원점에서만 만납니다.
:::

:::counterexample[서로소가 아닌 두 인수의 예]
$N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$과 $f = g = X$를 생각합시다. $X$는 모닉이고 $f$와 $g$를 둘 다 나누며 $X \ne 1$이므로 $f$와 $g$는 서로소가 아닙니다. $f(N) = N$이고 $Nx = (x_2, 0)$이므로 $\{x : Nx = 0\} = \operatorname{span}(e_1)$입니다. 한편 $(fg)(N) = NN$은 영행렬이므로 $(fg)(N)$이 $0$으로 보내는 벡터 전체는 $\mathbb{R}^2$입니다. 그런데 $\operatorname{span}(e_1) + \operatorname{span}(e_1) = \operatorname{span}(e_1) \ne \mathbb{R}^2$이고, 두 핵의 교집합도 $\{0\}$이 아닙니다. 이 $N$은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (3)의 꼴의 행렬입니다.
:::

:::counterexample[곱에 대입한 것이 영행렬이 아닌 예]
[[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$과 $f = X - 1$, $g = X + 1$을 생각합시다. $-\tfrac{1}{2}(X - 1) + \tfrac{1}{2}(X + 1) = 1$이므로 $f$와 $g$는 서로소입니다. $1$과 $-1$은 $J$의 [[eigenvalue-and-eigenvector|고윳값]]이 아니므로 $\{x : (J - I_2)x = 0\}$과 $\{x : (J + I_2)x = 0\}$은 둘 다 $\{0\}$이고(고윳값과 고유벡터의 (1)), 그 합도 $\{0\}$입니다. 이것은 (2)의 (ii)와 맞습니다. $\mathbb{R}[X]$에서 $fg = X^2 - 1$이고 $JJ = -I_2$이므로 $(fg)(J) = JJ - I_2 = -2I_2$이고, 이것이 $0$으로 보내는 벡터는 $0$뿐이기 때문입니다. $(fg)(J)$가 영행렬이 아니고, (2)의 (iii)대로 $\mathbb{R}^2$는 두 핵의 합이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 f 가 0 이 아닌 상수 다항식 c 이면 두 조각은 무엇인가?]
$c \ne 0$이면 $c^{-1} f + 0 \cdot g = 1$이므로 $a = c^{-1}$, $b = 0$으로 둘 수 있습니다. $f(T) = c\, i_V$이므로 $\operatorname{Ker} f(T) = \{0_V\}$이고, $(fg)(T) = c\, g(T)$이므로 $\operatorname{Ker}(fg)(T) = \operatorname{Ker} g(T)$입니다. 두 조각은 $(bg)(T)v = 0_V$와 $(af)(T)v = c^{-1} c\, v = v$이고, (2)의 (ii)는 $\operatorname{Ker} g(T) = \{0_V\} + \operatorname{Ker} g(T)$라는 당연한 등식이 됩니다.
:::

:::check[T = 2 i_V 이고 f = X − 2, g = X − 5 이면 (2)의 (ii)의 두 조각은 무엇인가?]
$\tfrac{1}{3}(X - 2) - \tfrac{1}{3}(X - 5) = 1$이므로 $a = \tfrac{1}{3}$, $b = -\tfrac{1}{3}$입니다. $f(T) = T - 2\, i_V = o$이므로 $\operatorname{Ker} f(T) = V$이고, $g(T) = -3\, i_V$이므로 $\operatorname{Ker} g(T) = \{0_V\}$입니다. 두 조각은 $(bg)(T)v = -\tfrac{1}{3}(-3v) = v$와 $(af)(T)v = \tfrac{1}{3} f(T)v = 0_V$이고, $v$는 모두 $f(T)$의 핵 쪽으로 갑니다.
:::
