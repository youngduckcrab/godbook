---
title: 최소다항식의 근과 고윳값
title_en: Roots of the Minimal Polynomial and Eigenvalues
aliases: [최소다항식의 근, 최소다항식과 고윳값, 최소다항식의 일차 인수, roots of the minimal polynomial, eigenvalues are roots of the minimal polynomial]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 유한차원 공간 위의 선형사상에서 실수가 고윳값인 것은 정확히 그 수가 최소다항식의 근일 때라는 것을 증명하고, 최소다항식에서 일차 인수를 떼어 낸 몫을 대입한 사상의 값이 고유벡터라는 것, 최소다항식과 특성다항식의 실근이 같다는 것, 특성다항식이 완전히 인수분해되면 최소다항식이 같은 일차식들의 1 이상이고 특성다항식의 지수 이하인 거듭제곱의 곱이라는 것을 얻는다.
requires: [function, vector-space, vector-space-basic-properties, linear-maps-form-a-vector-space, kernel-and-range, dimension, matrix, matrix-vector-product, eigenvalue-and-eigenvector, eigenvalue-examples, characteristic-polynomial, eigenvalue-iff-root, split-characteristic-polynomial, characteristic-polynomial-2x2, power-of-a-real-number, field, integral-domain, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, polynomial-of-linear-map, polynomial-of-map-and-matrices, polynomial-on-eigenvectors-and-invariant-subspaces, polynomial-of-linear-map-examples, characteristic-polynomial-as-polynomial, coprime-polynomials-and-bezout, minimal-polynomial-of-linear-map]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 Definition 뒤 문단, src/jc/jc4.tex:141–142; 예 ex:MinPolyForRotMat, src/jc/jc4.tex:179–261; 문단, src/jc/jc4.tex:333–342; Theorem th:CayHam, src/jc/jc4.tex:344–358; 문단, src/jc/jc4.tex:488–505; Lemma 와 증명, src/jc/jc4.tex:507–541; 예 ex:MinPolyUsingCH, src/jc/jc4.tex:545–611; IV.1 연습문제, src/jc/jc4.tex:616–651, 706–728, 1481–1545; IV.2 Jordan Canonical Form 의 th:JordanForm 의 증명, src/jc/jc4.tex:2307–2309; IV.2 연습문제, src/jc/jc4.tex:4320–4379; 5장 II.1 Definition and Examples, src/jc/jc2.tex:273–283"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처의 th:CayHam(jc4.tex:344–358)은 특성다항식이 k(x − λ_1)^{p_1}⋯(x − λ_z)^{p_z} 로 인수분해되면 최소다항식이 (x − λ_1)^{q_1}⋯(x − λ_z)^{q_z}, 1 ≤ q_i ≤ p_i 로 인수분해된다고 진술한다. 복소수에서는 특성다항식이 늘 이렇게 인수분해되고, 이 항목의 (4)는 실수에서 특성다항식이 완전히 인수분해된다는 가정을 붙인 같은 꼴이다. 출처는 그 정리를 케일리–해밀턴 정리라 부르고 세 보조정리로 증명한다. 그 앞 문단(jc4.tex:333–342)은 최소다항식의 모든 근이 고윳값이고 모든 고윳값이 최소다항식의 근이라는 것이 그 결과의 뜻이라고 적는다(이 항목의 (1)). 문단(jc4.tex:488–505)은 최소다항식이 특성다항식을 나누므로 최소다항식의 근은 특성다항식의 근이라고 적고, 보조정리(jc4.tex:507–541)는 고유벡터 v 에서 p(T)v = p(λ)v 이므로 m(λ) = 0 이라는 것으로 특성다항식의 일차 인수가 최소다항식의 일차 인수임을 보인다. 이 항목의 (1)의 한 방향은 그 보조정리와 같은 발상이고, 거꾸로 방향은 특성다항식을 거치지 않고 m_T = (X − λ)g 에서 g(T) ≠ o 인 것으로 고유벡터를 직접 만든다((2)). 그래서 (1)과 (2)는 영벡터 하나뿐인 공간에서도 성립하고 케일리–해밀턴 정리를 쓰지 않는다. IV.1 의 연습문제(jc4.tex:1481–1545)의 (c)는 최소다항식의 일차 인수 가운데 적어도 하나가 고윳값을 준다는 것을 합성이 단사가 아니라는 것으로 보이게 하고, 풀이는 trivial space 를 빼고 생각한다. IV.2 의 th:JordanForm 의 증명(jc4.tex:2307–2309)은 모든 변환이 최소다항식을 가지고 그것이 복소수에서 근을 가지므로 고윳값이 있다고 적는다. 예시 '중근이 없는 특성다항식에서 최소다항식을 읽는 예'는 IV.1 의 연습문제(jc4.tex:706–728)의 풀이가 특성다항식의 근이 서로 다르므로 특성다항식과 최소다항식이 같다고 적는 것과 같은 발상이다. 반례 '최소다항식과 특성다항식에서 일차식의 지수가 다른 예'의 I_2 의 최소다항식 X − 1 은 출처 Definition 뒤 문단(jc4.tex:141–142)이 단위행렬의 최소다항식이라고 적는 것이다. 반례 '완전히 인수분해되지 않으면 최소다항식이 일차식들의 곱이 아닐 수 있는 예'는 출처의 예 ex:MinPolyForRotMat(jc4.tex:179–261)이 π/3 회전의 최소다항식을 일차식들의 곱이 아닌 x^2 − x + 1 로 구하는 것과 같은 발상이다. 확인 질문 '$p_A = -(t - 2)^2(t + 1)$인 $3 \\times 3$ 행렬 $A$의 최소다항식이 될 수 있는 것은 무엇인가?'는 IV.1 의 연습문제(jc4.tex:616–651)가 특성다항식이 주어진 행렬의 가능한 최소다항식을 묻는 것과 같은 종류이고, 출처의 예 ex:MinPolyUsingCH(jc4.tex:545–611)도 같은 방법으로 후보를 좁힌다. 예시 '중근이 없는 특성다항식에서 최소다항식을 읽는 예'의 A 는 출처 II.1(jc2.tex:273–283)이 행렬 동치이지만 닮지 않은 예로 드는 S 와 같은 행렬이다. 반례 '완전히 인수분해되지 않으면 최소다항식이 일차식들의 곱이 아닐 수 있는 예'의 J 는 IV.2 의 연습문제(jc4.tex:4320–4379)가 조르당 꼴을 묻는 행렬과 같고, 그 풀이는 특성다항식 x^2 + 1 이 복소근 ±i 를 가진다고 적는다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 2절 Spectral Mapping Theorem 의 Remark, p.257; 4장 2.7.3 A non-diagonalizable matrix, p.113; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "Treil 은 최소다항식을 다루지 않는다(책 전체에서 minimal polynomial 0건). 출처 9장 2.2 의 Remark(p.257)는 Ax = λx(x ≠ 0)이면 p(A)x = p(λ)x 라고 적는데, 이 항목의 (1)의 한 방향은 이것을 p = m_T 에 쓴 것과 같다. 예시 '최소다항식에서 고유벡터를 찾는 예'의 N 은 출처 4장 2.7.3(p.113)의 행렬과 같고, 출처는 그 고유공간이 (1, 0)^T 로 생성된다고 적는다. 반례 '완전히 인수분해되지 않으면 최소다항식이 일차식들의 곱이 아닐 수 있는 예'의 J 는 출처 4장 1.4(p.102)가 실고윳값이 없는 예로 드는 회전 R_α 에서 α = π/2 인 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Judson Theorem 21.10 의 위치 대조, 순환 치환행렬·사영의 최소다항식, V = {0} 에서 m_T = 1). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])이라 하자. 최소다항식 $m_T$, $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 고윳값, 고유벡터, 고유공간 $\operatorname{Ker}(T - \lambda\, i_V)$는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 실수 $c$에 대하여 $f(c)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 대입한 값과 근이다. 특성다항식 $p_T$, $p_A$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]과 [[characteristic-polynomial|특성다항식]]의 것이고, 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이며, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$과 $0$ 이상인 정수의 열 $k_1, \dots, k_r$에 대한 곱 $(X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 것이다. $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]]의 것이다.

1. (근과 고윳값) 실수 $\lambda$가 $T$의 고윳값인 것은 정확히 $\lambda$가 $m_T$의 근일 때, 곧 $m_T(\lambda) = 0$일 때이다. 특히 $V = \{0_V\}$이면 $m_T = 1$은 근이 없고 $T$에는 고윳값이 없다.
2. (일차 인수를 뗀 몫) 실수 $\lambda$가 $m_T$의 근이면 $\mathbb{R}[X]$에서 $m_T = (X - \lambda)g$인 $g$가 정확히 하나 있다. 이 $g$에 대하여 $g(T) \ne o$이고 $\operatorname{Ran} g(T) \subseteq \operatorname{Ker}(T - \lambda\, i_V)$이다. 따라서 $g(T)w \ne 0_V$인 $w \in V$가 있고, 그런 $w$마다 $g(T)w$는 $\lambda$에 속하는 $T$의 고유벡터이다.
3. (특성다항식과 같은 근) $\dim V = n \ge 1$이면, 실수 $\lambda$에 대하여 다음 세 조건은 서로 동치이다: $\lambda$가 $m_T$의 근이다, $\lambda$가 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$의 근이다, $p_T(\lambda) = 0$이다.
4. (완전히 인수분해될 때) $\dim V = n \ge 1$이고 $r$, $\mu$, $m$이 $p_T$의 완전 인수분해라 하자. 그러면 $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이고, 모든 $j \in \{1, \dots, r\}$에서 $1 \le k_j \le m_j$인 정수의 열 $k_1, \dots, k_r$이 있어
   $$
   m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}
   $$
   이다. 이런 열 $k$는 하나뿐이다.
5. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이면, (1)–(4)는 $T$를 $A$로, $V$를 $\mathbb{R}^n$으로, $o$를 영행렬 $O$로, $i_V$를 단위행렬 $I_n$으로 바꾸어도 성립한다. 곧 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $m_A(\lambda) = 0$일 때이고, $m_A = (X - \lambda)g$이면 $g(A) \ne O$이며 모든 $x \in \mathbb{R}^n$에서 $A\,g(A)x = \lambda\, g(A)x$이다. $m_A$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$, $p_A$의 실근은 같고, $p_A$의 완전 인수분해 $r$, $\mu$, $m$에 대하여 $m_A = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$, $1 \le k_j \le m_j$인 열 $k$가 하나 있다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $T \in L(V, V)$ (the entry on spaces of linear maps). The minimal polynomials $m_T$, $m_A$ are those of the entry on minimal polynomials of linear maps, and eigenvalues, eigenvectors and the eigenspace $\operatorname{Ker}(T - \lambda\, i_V)$ are those of the entry on eigenvalues and eigenvectors. The evaluation $f(T)$ of $f \in \mathbb{R}[X]$ is that of the entry on polynomials of linear maps and matrices, and for a real number $c$, $f(c)$ and roots are the value and roots of the entry on evaluation homomorphisms. The characteristic polynomials $p_T$, $p_A$ are those of the entries on eigenvalues as roots and on characteristic polynomials, the corresponding polynomial $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$ is that of the entry on the characteristic polynomial as a polynomial, and splitting and complete factorizations are those of the entry on split characteristic polynomials. For a sequence $\mu_1, \dots, \mu_r$ of distinct real numbers and a sequence $k_1, \dots, k_r$ of integers $\ge 0$, the product $(X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$ is that of (6) of the entry on coprime polynomials and Bézout's identity. $\operatorname{Ran}$ is that of the entry on kernel and range.

1. (Roots and eigenvalues) A real number $\lambda$ is an eigenvalue of $T$ exactly when $\lambda$ is a root of $m_T$, that is, when $m_T(\lambda) = 0$. In particular, if $V = \{0_V\}$, then $m_T = 1$ has no roots and $T$ has no eigenvalues.
2. (The quotient after removing a linear factor) If a real number $\lambda$ is a root of $m_T$, then there is exactly one $g$ with $m_T = (X - \lambda)g$ in $\mathbb{R}[X]$. For this $g$ we have $g(T) \ne o$ and $\operatorname{Ran} g(T) \subseteq \operatorname{Ker}(T - \lambda\, i_V)$. Hence there is $w \in V$ with $g(T)w \ne 0_V$, and for each such $w$, $g(T)w$ is an eigenvector of $T$ belonging to $\lambda$.
3. (Same roots as the characteristic polynomial) If $\dim V = n \ge 1$, then for a real number $\lambda$ the following three conditions are equivalent: $\lambda$ is a root of $m_T$; $\lambda$ is a root of $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$; $p_T(\lambda) = 0$.
4. (When it splits) Let $\dim V = n \ge 1$ and let $r$, $\mu$, $m$ be a complete factorization of $p_T$. Then the eigenvalues of $T$ are exactly $\mu_1, \dots, \mu_r$, and there is a sequence of integers $k_1, \dots, k_r$ with $1 \le k_j \le m_j$ for every $j \in \{1, \dots, r\}$ such that
   $$
   m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}.
   $$
   Such a sequence $k$ is unique.
5. (Matrices) If $n$ is a natural number and $A$ is an $n \times n$ matrix, then (1)–(4) hold with $T$ replaced by $A$, $V$ by $\mathbb{R}^n$, $o$ by the zero matrix $O$ and $i_V$ by the identity matrix $I_n$. That is, a real number $\lambda$ is an eigenvalue of $A$ exactly when $m_A(\lambda) = 0$; if $m_A = (X - \lambda)g$, then $g(A) \ne O$ and $A\,g(A)x = \lambda\, g(A)x$ for every $x \in \mathbb{R}^n$. The real roots of $m_A$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ and $p_A$ are the same, and for a complete factorization $r$, $\mu$, $m$ of $p_A$ there is exactly one sequence $k$ with $m_A = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$ and $1 \le k_j \le m_j$.
:::

## 직관

고유벡터 $v$ 위에서 $T$는 수 $\lambda$배와 같으므로, 다항식을 대입한 사상도 $v$ 위에서는 수 $f(\lambda)$배입니다. 그래서 $m_T(T) = o$이면 $m_T(\lambda)v = 0_V$이고 $\lambda$는 $m_T$의 근입니다. 거꾸로 $\lambda$가 $m_T$의 근이면 $m_T$에서 일차 인수 $X - \lambda$를 떼어 낸 몫 $g$는 $m_T$보다 차수가 작아서 대입해도 영사상이 아닙니다. 그러면 $g(T)$가 $0_V$로 보내지 않는 벡터 $w$가 있고, $v = g(T)w$에 $T - \lambda\, i_V$를 더 적용하면 $m_T(T)w = 0_V$가 되므로 $v$가 고유벡터입니다((2)).

최소다항식은 특성다항식에 대응하는 다항식을 나누므로 근이 그보다 많을 수 없고, 위의 논법이 고윳값마다 근을 하나씩 되찾아 주므로 근이 더 적을 수도 없습니다. 곧 실근의 모임은 같습니다((3)). 다만 같은 근이 몇 번 겹치는지는 다를 수 있습니다. 특성다항식이 일차식들의 곱으로 완전히 쪼개지면 최소다항식은 같은 일차식들을 지수를 같게 두거나 줄여 곱한 것이고, 줄이더라도 지수가 $0$이 되지는 않습니다((4)).

비유하자면 최소다항식은 특성다항식의 "요약본"입니다. 요약본에도 각 고윳값의 일차식이 적어도 한 번씩은 남고, 원본에 없는 실근이 새로 들어오지는 않습니다. 비유의 "남는다"는 (1)의 "고윳값이면 근"인 방향이고, "새로 들어오지 않는다"는 "근이면 고윳값"인 방향입니다.

## 증명

:::idea
근이면 고윳값인 방향은 $m_T = (X - \lambda)g$로 쓰고, $g$가 $m_T$보다 차수가 작아 대입해도 영사상이 아니라는 것으로 $g(T)$의 상에서 고유벡터를 찾는다. 고윳값이면 근인 방향은 고유벡터 위에서 $m_T(T)v = m_T(\lambda)v$이다. 완전히 인수분해되면 $m_T$가 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$를 나누는 모닉 다항식이므로 베주 항목의 (6)의 꼴이고, (1)이 지수가 $0$이 아님을 준다.
:::

:::hint
$\deg g = \deg m_T - 1$이므로 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (3)의 (iii)에 의해 $g(T) \ne o$이다.
:::

:::hint
(4)에서 $\mu_j$가 $m_T$의 근이라는 것과 베주 항목의 (6)의 (iii)을 함께 쓰면 $k_j \ge 1$이다.
:::

:::proof
**쓰는 사실.** "최소다항식의 (n)"은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "베주의 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (n), "차수의 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 (n)이다. 베주 항목은 체 $F$ 위에서 진술되어 있고 [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$은 체이므로 $F = \mathbb{R}$로 쓴다. 대입 준동형의 (2)에 의해 실수 $c$에서 $(fg)(c) = f(c)g(c)$이고, 상수 다항식 $a$에 대하여 $a(c) = a$이다(대입 준동형의 (1)). 이것을 (가)라 부른다.

**1의 증명.** $\lambda$가 $T$의 고윳값이라 하자. 최소다항식의 (3)의 (i)에 의해 $m_T(T) = o$이므로 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (2)에 의해 $m_T(\lambda) = 0$이다. 거꾸로 $m_T(\lambda) = 0$이면 아래 (2)에 의해 $\lambda$에 속하는 $T$의 고유벡터가 있으므로 $\lambda$는 고윳값이다. (2)의 증명은 이 방향을 쓰지 않는다. $V = \{0_V\}$이면 최소다항식의 (2)의 (i)에 의해 $m_T = 1$이고 (가)에 의해 모든 실수 $c$에서 $1(c) = 1 \ne 0$이므로 근이 없으며, 앞의 동치에 의해 고윳값도 없다.

**2의 증명.** [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)에 의해 $m_T = (X - \lambda)g + m_T(\lambda)$인 $g$가 정확히 하나 있고, $m_T(\lambda) = 0$이므로 $m_T = (X - \lambda)g$이다. $m_T = (X - \lambda)g'$인 $g'$이 또 있으면 $g'$도 그 항목의 (1)의 등식을 만족하므로 $g' = g$이다. $m_T$는 모닉이어서 영다항식이 아니므로 $g \ne 0$이고, $X - \lambda$는 차수가 $1$인 모닉 다항식이므로(차수의 (2)) 차수의 (5)에 의해 $\deg m_T = 1 + \deg g$, 곧 $\deg g < \deg m_T$이다. 최소다항식의 (3)의 (iii)에 의해 $g(T) \ne o$이다(그렇지 않으면 $\deg m_T \le \deg g$). 두 함수 $g(T)$와 $o$는 같지 않으므로 $g(T)w \ne o(w) = 0_V$인 $w \in V$가 있다([[function|함수]]).

$w \in V$이면 대입의 (2)와 (3)의 (ii)에 의해
$$
\begin{aligned}
&(T - \lambda\, i_V)\bigl(g(T)w\bigr) \\
&\quad = \bigl((X - \lambda)(T) \circ g(T)\bigr)(w) \\
&\quad = \bigl((X - \lambda)g\bigr)(T)\, w \\
&\quad = m_T(T)\, w = o(w) = 0_V
\end{aligned}
$$
이다. 따라서 $g(T)w \in \operatorname{Ker}(T - \lambda\, i_V)$이고, 곧 $\operatorname{Ran} g(T) \subseteq \operatorname{Ker}(T - \lambda\, i_V)$이다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)에 의해 이것은 $T(g(T)w) = \lambda\, g(T)w$라는 뜻이고, $g(T)w \ne 0_V$이면 고유벡터의 정의에 의해 $g(T)w$는 $\lambda$에 속하는 $T$의 고유벡터이다.

**3의 증명.** (1)에 의해 $\lambda$가 $m_T$의 근인 것은 정확히 $\lambda$가 $T$의 고윳값일 때이다. [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (4)(그 항목의 (3)의 (ii)를 $T$에 쓴 것)에 의해 이것은 정확히 $\lambda$가 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$의 근일 때이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (6)에 의해 정확히 $p_T(\lambda) = 0$일 때이다.

**4의 증명.** $u = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이라 하자. 다항식으로 옮긴 특성다항식의 (4)(그 항목의 (3)의 (iv)를 $T$에 쓴 것)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n u$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $(-1)^n \ne 0$이다.

먼저 고윳값을 보자. (가)에 의해 실수 $c$에서 $\bigl((-1)^n u\bigr)(c) = (-1)^n u(c)$이고, [[integral-domain|영인자와 정역]]의 정역인 $\mathbb{R}$(가역원과 체의 (3), (4))에서 이것이 $0$인 것은 정확히 $u(c) = 0$일 때이다. 베주의 (6)의 (iii)에 의해 $u(c) = 0$인 것은 정확히 $c = \mu_j$이고 $m_j \ge 1$인 $j$가 있을 때인데, 완전 인수분해의 $m_j$는 모두 자연수이므로 이것은 정확히 $c$가 $\mu_1, \dots, \mu_r$ 가운데 하나일 때이다. (3)에 의해 $T$의 고윳값은 정확히 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$의 근이므로, $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이다.

최소다항식의 (4)에 의해 $m_T$는 $(-1)^n u$를 나누는 모닉 다항식이다. 베주의 (6)의 (i)을 $c = (-1)^n$, 서로 다른 열 $\mu$, 지수 $m$에 쓰면 모든 $j$에서 $0 \le k_j \le m_j$인 정수의 열 $k$가 있어 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이다. 각 $\mu_j$는 위에서 본 대로 $T$의 고윳값이므로 (1)에 의해 $m_T$의 근이고, 베주의 (6)의 (iii)에 의해 $\mu_j = \mu_i$이고 $k_i \ge 1$인 $i$가 있다. $\mu$는 서로 다른 열이므로 $i = j$이고, 따라서 $k_j \ge 1$이다. 같은 꼴의 열 $k'$이 또 있으면 베주의 (6)의 (ii)에 의해 모든 $j$에서 $k'_j = k_j$이다.

**5의 증명.** 최소다항식의 (2)의 (iv)에 의해 $m_A = m_{T_A}$이고, [[dimension|유한차원과 차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고 $\dim \mathbb{R}^n = n \ge 1$이다. 고윳값과 고유벡터의 정의에 의해 $A$의 고윳값은 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 $T_A$의 고윳값이고, 고윳값과 특성다항식의 근의 (7)에 의해 $p_{T_A} = p_A$이므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T_A}) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이며, $p_A$의 완전 인수분해는 $p_{T_A}$의 완전 인수분해이다. 따라서 (1), (3), (4)를 $T_A$에 쓰면 행렬에 대한 문장이 나온다. $m_A = (X - \lambda)g$이면 (2)를 $T_A$에 써서 $g(T_A) \ne o$이고 모든 $x$에서 $T_A(g(T_A)x) = \lambda\, g(T_A)x$이다. [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $g(T_A) = T_{g(A)}$이므로 $g(T_A)x = g(A)x$이고, 행렬과 벡터의 곱의 (5)에 의해 $T_{g(A)} \ne o = T_O$에서 $g(A) \ne O$이다(모든 $x$에서 [[vector-space-basic-properties|(B3)]]과 행렬과 벡터의 곱의 (4)에 의해 $Ox = (0O)x = 0(Ox) = 0$이므로 $T_O = o$). 따라서 $A\,g(A)x = \lambda\, g(A)x$이다.
:::

## 예시와 반례

:::example[중근이 없는 특성다항식에서 최소다항식을 읽는 예]
$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$이면 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (4)에 의해 $1 + 3 = \operatorname{tr} A$이고 $1 \cdot 3 = \det A$이므로 $p_A = (t - 1)(t - 3)$이고, $p_A = (-1)^2 (t - 1)^1 (t - 3)^1$이므로 $r = 2$, $\mu = (1, 3)$, $m = (1, 1)$이 $p_A$의 완전 인수분해입니다. (5)의 (4)에 의해 $1 \le k_j \le 1$이므로 계산하지 않고도 $m_A = (X - 1)(X - 3) = X^2 - 4X + 3$입니다. 실제로 $A - I_2 = \begin{pmatrix} 0 & 2 \\ 0 & 2 \end{pmatrix}$, $A - 3I_2 = \begin{pmatrix} -2 & 2 \\ 0 & 0 \end{pmatrix}$이고 그 곱은 $\begin{pmatrix} 0 \cdot (-2) + 2 \cdot 0 & 0 \cdot 2 + 2 \cdot 0 \\ 0 & 0 \end{pmatrix} = O$입니다. 완전 인수분해의 지수 $m_j$가 모두 $1$이면 최소다항식은 그 일차식들의 곱입니다.
:::

:::example[최소다항식에서 고유벡터를 찾는 예]
$N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 $\det N = 1$, $\operatorname{tr} N = 2$이므로([[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)) [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_N) = 1 - 2X + X^2 = (X - 1)^2$입니다. [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (4)에 의해 $m_N$은 이것을 나누는 차수 $1$ 이상의 모닉 다항식이므로 베주 항목의 (6)의 (i)에 의해 $X - 1$이거나 $(X - 1)^2$이고, $(X - 1)(N) = N - I_2 \ne O$이므로 $m_N = (X - 1)^2$입니다. $\lambda = 1$에서 $m_N = (X - 1)g$, $g = X - 1$이고 $g(N) = N - I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$입니다. $w = e_2$이면 $g(N)w = e_1 \ne 0$이고, (2)에 의해 $e_1$은 $1$에 속하는 $N$의 고유벡터입니다. 실제로 $Ne_1 = e_1$입니다. $w = e_1$이면 $g(N)e_1 = 0$이어서 고유벡터를 주지 않습니다. (2)는 $g(T)w \ne 0_V$인 $w$가 있다는 것만 말합니다.
:::

:::counterexample[최소다항식과 특성다항식에서 일차식의 지수가 다른 예]
$I_2$는 $(X - 1)(I_2) = I_2 - I_2 = O$이고 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (2)의 (iv)에 의해 $\deg m_{I_2} \ge 1$이므로, 그 항목의 (5)의 (i)에 의해 $m_{I_2} = X - 1$입니다. 한편 $\det I_2 = 1$, $\operatorname{tr} I_2 = 2$이므로([[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)) [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{I_2}) = (X - 1)^2$입니다. 두 다항식의 실근은 $1$로 같지만 $X - 1$의 지수는 $1$과 $2$로 다릅니다. (3)은 근의 모임이 같다는 것만 말하고, (4)의 $k_j$는 $m_j$보다 작을 수 있습니다.
:::

:::counterexample[완전히 인수분해되지 않으면 최소다항식이 일차식들의 곱이 아닐 수 있는 예]
[[polynomial-of-linear-map-examples|다항식 대입의 예]]의 (1)의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)에 의해 고윳값이 없으므로, (5)의 (1)에 의해 $m_J$는 실근이 없습니다. 그런데 $m_J = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이고 어떤 $k_j \ge 1$이면 베주 항목의 (6)의 (iii)에 의해 $\mu_j$가 근이 되고, 모든 $k_j = 0$이면 각 항 $(X - \mu_j)^0$은 $1$이고([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)), 모든 항이 $1$인 길이 $r$인 열의 곱은 그 항목의 거듭제곱의 정의와 (6)의 (v)에 의해 $1^r = 1$이므로, $m_J = 1$이 되어 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (2)의 (iv)의 $\deg m_J \ge 1$과 어긋납니다. 따라서 $m_J$는 일차식들의 거듭제곱의 곱으로 쓰이지 않습니다. 이때 $p_J$는 완전히 인수분해되지 않으므로 (4)의 가정이 성립하지 않습니다([[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해, 완전히 인수분해된다면 $\mu_1$이 고윳값이 됩니다).
:::

## 확인 질문

:::check[유한차원 공간 위의 사상 $T$의 최소다항식이 $X(X - 2)^2$이면 $T$의 고윳값은 무엇인가?]
$0$과 $2$입니다. (1)에 의해 $T$의 고윳값은 정확히 $m_T$의 근이고, $X(X - 2)^2 = (X - 0)^1(X - 2)^2$이므로 베주 항목의 (6)의 (iii)에 의해 그 근은 정확히 $0$과 $2$입니다. 특히 (1)에 의해 $0$이 고윳값이므로 $T$는 단사가 아닙니다([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (6)).
:::

:::check[$p_A = -(t - 2)^2(t + 1)$인 $3 \times 3$ 행렬 $A$의 최소다항식이 될 수 있는 것은 무엇인가?]
$(X - 2)(X + 1)$과 $(X - 2)^2(X + 1)$ 둘뿐입니다. $p_A = (-1)^3 (t - 2)^2 (t - (-1))^1$이므로 $r = 2$, $\mu = (2, -1)$, $m = (2, 1)$이 완전 인수분해이고, (5)의 (4)에 의해 $m_A = (X - 2)^{k_1}(X + 1)^{k_2}$, $1 \le k_1 \le 2$, $k_2 = 1$입니다. 둘 가운데 어느 것인지는 $A$를 대입해 보아야 정해집니다.
:::
