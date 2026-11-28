---
title: 선형사상의 최소다항식
title_en: Minimal Polynomial of a Linear Map
aliases: [최소다항식, 행렬의 최소다항식, 소멸 아이디얼, 최소 다항식, minimal polynomial of a linear map, minimal polynomial of a matrix, annihilating ideal]
kind: theorem
field: linear-algebra
msc: ["15A18", "15A24"]
level: undergrad
summary: 선형사상 T 에 대입하면 영사상이 되는 실수 계수 다항식 전체가 다항식환의 아이디얼이라는 것을 보이고, 유한차원 공간에서 그 아이디얼의 하나뿐인 모닉 생성원을 T 의 최소다항식으로 정의한다. 케일리–해밀턴 정리로 존재를 보이고, 대입하면 영사상이 되는 다항식은 정확히 최소다항식의 배수라는 것, 최소다항식이 특성다항식에 대응하는 다항식을 나누어 차수가 차원 이하라는 것, 영벡터 하나뿐인 공간에서는 1 이라는 것, 행렬·기저에 관한 행렬·닮은 행렬의 최소다항식, 불변 부분공간으로 제한한 사상과 불변 부분공간들의 합에서의 최소다항식을 증명한다.
requires: [function, inverse-function, vector-space, vector-space-basic-properties, subspace, finite-sum-of-vectors, linear-map, linear-maps-form-a-vector-space, basis, dimension, dimension-of-subspace, matrix, matrix-vector-product, matrix-product-properties, invertible-matrix, matrix-in-bases, change-of-basis-and-similarity, independent-subspaces, invariant-subspaces-of-self-adjoint-map, characteristic-polynomial, eigenvalue-iff-root, eigenvalue-examples, characteristic-polynomial-2x2, power-of-a-real-number, field, ideal, polynomial-ring, degree-of-a-polynomial, principal-ideal-domain, algebraic-element-and-minimal-polynomial, power-of-linear-map, polynomial-of-linear-map, polynomial-of-map-and-matrices, polynomial-on-eigenvectors-and-invariant-subspaces, characteristic-polynomial-as-polynomial, cayley-hamilton-theorem, coprime-polynomials-and-bezout]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 첫 문단, src/jc/jc4.tex:54–70; 문단, src/jc/jc4.tex:82–85; Definition(최소다항식)과 그 뒤 문단, src/jc/jc4.tex:127–142; Lemma(존재와 유일성)와 증명, src/jc/jc4.tex:144–177; Lemma le:tSatisImpMinPolyDivides 와 증명, src/jc/jc4.tex:470–486; 그 뒤 문단, src/jc/jc4.tex:488–491; IV.1 연습문제, src/jc/jc4.tex:729–1101, 1133–1164, 1260–1272, 1327–1337, 1358–1372, 1546–1568, 1569–1625; IV.2 Jordan Canonical Form 의 예 ex:FirstJordForm 과 SecJordanForm, src/jc/jc4.tex:3024–3256"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수 계수의 다항식과 실수 위의 벡터공간에서 진술한다. 출처의 Definition(jc4.tex:127–134)은 최소다항식을 '대입하면 영사상(영행렬)이 되는, 최고차계수가 1 이고 차수가 가장 작은 영이 아닌 다항식'으로 정한다. 이 항목은 대입하면 영사상이 되는 다항식 전체의 아이디얼 I_T 의 모닉 생성원으로 정의하고, 출처의 정의와 같은 꼴을 (3)의 (iii), (iv)로 증명한다. 출처의 존재 증명(jc4.tex:149–157)은 첫 문단(jc4.tex:54–70)의 '정사각행렬 전체의 공간의 차원은 n^2 이므로 I, T, …, T^{n^2} 가 일차종속'에 기대어 차수가 가장 작은 것을 잡는다. 이 항목은 그 차원을 쓰지 않고 케일리–해밀턴 정리로 I_T 가 영이 아닌 원소를 가짐을 보인 뒤 주 아이디얼 정역의 모닉 생성원으로 존재와 유일성을 한꺼번에 얻는다. 출처의 유일성 증명(jc4.tex:159–176)은 같은 차수인 두 최소다항식의 차를 쓴다. 출처의 le:tSatisImpMinPolyDivides(jc4.tex:470–486)는 f(T) 가 영행렬이면 최소다항식이 f 를 나눈다는 것을 나눗셈 정리로 증명한다(이 항목의 (3)의 (ii)의 한 방향). 그 뒤 문단(jc4.tex:488–491)은 앞의 두 보조정리를 합치면 최소다항식이 특성다항식을 나눈다고 적는다(이 항목의 (4)). 출처는 Definition 바로 뒤(jc4.tex:136–140)에서 최고차계수에 대한 조건 때문에 최소다항식은 상수일 수 없고 차수가 1 이상이라고 적는다. 이 항목의 (2)의 (i)은 영벡터 하나뿐인 공간에서 항등함수와 영사상이 같아 최소다항식이 1 이라는 것이고, 출처 IV.1 의 연습문제(jc4.tex:1358–1372)의 풀이는 항등과 영이 같은 것은 trivial vector space 에서뿐이라고 적고 nontrivial case 에서 차수가 1 이상이라고 적는다. 출처의 문단(jc4.tex:82–85)은 T = Rep_{B,B}(t) 이면 f(T) = Rep_{B,B}(f(t)) 라고 적는다(이 항목의 (5)의 (ii)의 근거가 되는 사실). IV.1 의 연습문제(jc4.tex:1327–1337)는 최소다항식의 차수가 n 이하이고 n 이 될 수 있음을 보이게 하고(이 항목의 (4)), 연습문제(jc4.tex:1569–1625)의 (b)는 닮은 행렬의 최소다항식이 같음을 보이게 한다(이 항목의 (5)의 (iii)). '소멸 아이디얼'이라는 이름과 I_T, m_T 라는 기호는 출처에 나오지 않는다(받은 src/jc 의 파일 전체에서 annihilat 0건, ideal 은 '이상적인'의 뜻 1건(eigengeom.tex:10), m_T·m_t·I_T 꼴 0건. 출처는 최소다항식을 m(x) 로 쓴다). 반례 '특성다항식이 같아도 최소다항식이 다른 예'의 N 은 IV.1 의 연습문제(jc4.tex:1546–1568)의 풀이가 최소다항식의 차수가 n 이어도 대각화 가능이 아닌 예로 드는 행렬(행이 (0, 1), (0, 0) 인 2 × 2 행렬)과 같은 꼴(대각성분이 같고 그 오른쪽 위가 1 인 2 × 2 행렬)이고, 예시 '특성다항식에서 최소다항식을 찾는 예'는 IV.1 의 연습문제(jc4.tex:1133–1164)가 조르당 블록 꼴(대각성분이 λ 이고 그 바로 아래가 1)의 행렬의 최소다항식을 묻는 것과 같은 발상이다. 예시 '불변 부분공간으로 제한한 사상의 최소다항식을 구한 예'의 B 는 IV.1 의 연습문제(jc4.tex:729–1101)의 (a)의 행렬(대각성분 3, 3, 4 이고 (2, 1) 성분이 1, 최소다항식 (x − 3)^2(x − 4))과 같은 꼴(같은 대각성분 둘의 2 × 2 블록과 다른 대각성분 하나)이고 최소다항식의 결론도 같은 발상이다. 반례 '특성다항식이 같아도 최소다항식이 다른 예'는 IV.1 의 연습문제(jc4.tex:729–1101)의 (d), (e)가 특성다항식이 (x − 2)^2(x − 6) 으로 같은 두 행렬의 최소다항식을 (x − 2)^2(x − 6) 과 (x − 2)(x − 6) 으로 구하는 것과 같은 발상이다. IV.2 의 두 예 ex:FirstJordForm, SecJordanForm(jc4.tex:3024–3256)은 같은 두 행렬의 조르당 꼴이 다르다는 것을 보이고, 둘째 예는 최소다항식이 (x − 2)(x − 6) 이라고 적는다(jc4.tex:3205). 같은 반례의 m_{I_2} = X − 1 은 출처의 Definition 뒤 문단(jc4.tex:141–142)이 단위행렬의 최소다항식을 x − 1 이라고 적는 것과 같다. 확인 질문 '영벡터 하나뿐인 공간 $V = \\{0_V\\}$ 위의 사상 $T$의 최소다항식은 무엇인가?'는 IV.1 의 연습문제(jc4.tex:1358–1372)의 풀이가 trivial vector space 의 경우를 적는 것과 닿아 있고, 확인 질문 '유한차원 공간 위의 사상 $T$의 최소다항식이 $X^2$이면 $T$는 영사상일 수 있는가?'는 IV.1 의 연습문제(jc4.tex:1260–1272)가 최소다항식이 x^2 인 3 × 3 행렬을 찾게 하는 것과 같은 대상을 다룬다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 1절 Cayley–Hamilton Theorem, Theorem 1.1, p.253; 4장 2.7.3 A non-diagonalizable matrix, pp.113–114"
    checked: original
    note: "Treil 은 9장 Theorem 1.1(p.253)에서 케일리–해밀턴 정리를 진술하고 최소다항식을 다루지 않는다(책 전체에서 minimal polynomial 0건, minimal 14건은 최소 계산량, 최소 노름 해, 가장 작은 고윳값 같은 다른 뜻, annihilat 8건은 쌍대공간의 annihilator 와 그 밖의 다른 뜻이다). 이 항목은 그 정리를 이 사이트의 케일리–해밀턴 정리 항목으로 인용해 최소다항식의 존재를 보인다. 예시 '특성다항식에서 최소다항식을 찾는 예'와 반례 '특성다항식이 같아도 최소다항식이 다른 예'의 N 은 출처 4장 2.7.3(pp.113–114)의 행렬 A 와 같은 행렬이고, 출처는 그 특성다항식 (1 − λ)^2 을 계산한 뒤 A 가 대각화 가능하다면 어떤 기저에서 대각행렬 diag(1, 1) 이 되어야 한다는 것으로 대각화 가능이 아님을 설명한다. 반례 '특성다항식이 같아도 최소다항식이 다른 예'의 결론(I_2 와 N 이 닮지 않았다)은 출처의 그 설명과 같은 결론이다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Theorem 21.10 과 그 증명, 그 뒤의 minimal polynomial 정의, p.263"
    checked: original
    note: "Judson 의 Theorem 21.10(p.263)과 그 뒤 문단의 minimal polynomial 은 체의 확대 E 의 원소 α 가 F 위에서 대수적일 때의 것이고, 증명은 대입 준동형의 핵이 F[x] 의 주 아이디얼이라는 것으로 생성원을 얻는다. 이 항목의 최소다항식은 같은 낱말을 선형사상과 행렬에 쓴 것이고, 대입하면 0 이 되는 다항식 전체의 아이디얼의 모닉 생성원을 잡는다는 점에서 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Judson Theorem 21.10 의 위치 대조, 순환 치환행렬·사영의 최소다항식, V = {0} 에서 m_T = 1). 독립 검토 없음."
added: 2026-11-28
---

:::statement
이 항목의 **최소다항식**은 선형사상과 정사각행렬의 것이다. 강의 "다항식환과 체"의 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 최소다항식은 체의 원소의 것으로, 이 항목의 것과 다른 대상이다. 그래서 이 항목의 것을 **선형사상의 최소다항식**(행렬이면 **행렬의 최소다항식**)이라고도 부른다.

$V$가 [[vector-space|벡터공간]]이고 $T \in L(V, V)$라 하자. $L(V, V)$와 영사상 $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]]이다. 다항식환 $\mathbb{R}[X]$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 아이디얼과 주 아이디얼 $g\mathbb{R}[X]$는 [[ideal|아이디얼]]의 것이다. $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 특성다항식 $p_T$, $p_A$는 [[characteristic-polynomial|특성다항식]]과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 그에 대응하는 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이고, 부분공간의 열의 합은 [[independent-subspaces|일차독립인 부분공간들]]의 것이다. $n \times n$ [[matrix|행렬]]의 영행렬은 $O$, 단위행렬은 $I_n$이고, $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2), $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]], 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이다.

**소멸 아이디얼.** $T$에 대입하면 영사상이 되는 다항식 전체의 집합
$$
I_T = \{f \in \mathbb{R}[X] : f(T) = o\}
$$
를 $T$의 **소멸 아이디얼**(annihilating ideal)이라 한다. $n$이 자연수이고 $A$가 $n \times n$ 행렬이면 $I_A = \{f \in \mathbb{R}[X] : f(A) = O\}$를 $A$의 소멸 아이디얼이라 한다.

**최소다항식.** $V$가 [[dimension|유한차원]]이면 아래 (2)의 (iii)에 의해 $I_T = m\mathbb{R}[X]$인 모닉 다항식 $m \in \mathbb{R}[X]$가 정확히 하나 있다. 이 $m$을 $T$의 **최소다항식**(minimal polynomial)이라 하고 $m_T$로 쓴다. $n \times n$ 행렬 $A$에 대해서도 (2)의 (iv)에 의해 $I_A = m\mathbb{R}[X]$인 모닉 다항식 $m$이 정확히 하나 있고, 이것을 $A$의 최소다항식이라 하며 $m_A$로 쓴다. 유한차원이 아닌 공간 위의 사상에는 최소다항식을 정의하지 않는다.

다음이 성립한다. 아래에서 $f$, $g$는 $\mathbb{R}[X]$의 원소이다.

1. (소멸 아이디얼) $I_T$는 $\mathbb{R}[X]$의 아이디얼이다. $n \times n$ 행렬 $A$에 대하여 $I_A = I_{T_A}$이고, 따라서 $I_A$도 $\mathbb{R}[X]$의 아이디얼이다.
2. (존재와 유일성)
   - (i) $V = \{0_V\}$이면 $I_T = \mathbb{R}[X]$이고 $m_T = 1$이다.
   - (ii) $V$가 유한차원이고 $\dim V = n \ge 1$이면 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$는 $I_T$에 속하는 영이 아닌 다항식이고, $1 \notin I_T$이다.
   - (iii) $V$가 유한차원이면 $I_T \ne \{0\}$이고, $I_T = m\mathbb{R}[X]$인 모닉 다항식 $m$이 정확히 하나 있다. $V \ne \{0_V\}$이면 $\deg m_T \ge 1$이다.
   - (iv) $n$이 자연수이고 $A$가 $n \times n$ 행렬이면 $I_A = m\mathbb{R}[X]$인 모닉 다항식 $m$이 정확히 하나 있고, $m_A = m_{T_A}$이며 $\deg m_A \ge 1$이다.
3. (최소다항식의 성질) $V$가 유한차원이라 하자.
   - (i) $m_T(T) = o$이다.
   - (ii) $f(T) = o$인 것은 정확히 $\mathbb{R}[X]$에서 $m_T \mid f$일 때이다.
   - (iii) $f(T) = o$이고 $f \ne 0$이면 $\deg m_T \le \deg f$이다.
   - (iv) 모닉 다항식 $g$가 $g(T) = o$이고 $\deg g = \deg m_T$이면 $g = m_T$이다. 곧 $m_T$는 대입하면 영사상이 되는 모닉 다항식 가운데 차수가 가장 작은 것이고, 그런 것은 $m_T$뿐이다.
   - (v) $m_T = 1$인 것은 정확히 $V = \{0_V\}$일 때이다.
4. (특성다항식과 차수) $V$가 유한차원이고 $\dim V = n \ge 1$이면 $\mathbb{R}[X]$에서 $m_T \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$이고 $1 \le \deg m_T \le n$이다. 또 $\deg m_T = n$인 것은 정확히 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n m_T$일 때이다. $n \times n$ 행렬 $A$에 대해서도 $m_A \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이고 $1 \le \deg m_A \le n$이며, $\deg m_A = n$인 것은 정확히 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = (-1)^n m_A$일 때이다.
5. (행렬) $n$이 자연수이고 $A$가 $n \times n$ 행렬이라 하자.
   - (i) $m_A(A) = O$이다. $f(A) = O$인 것은 정확히 $m_A \mid f$일 때이고, $f(A) = O$이고 $f \ne 0$이면 $\deg m_A \le \deg f$이다. 모닉 다항식 $g$가 $g(A) = O$이고 $\deg g = \deg m_A$이면 $g = m_A$이다.
   - (ii) $V$가 유한차원이고 $\dim V = n$이며 $\mathcal{B}$가 $V$의 [[basis|기저]]이면 $I_{[T]_{\mathcal{B}}} = I_T$이고 $m_{[T]_{\mathcal{B}}} = m_T$이다.
   - (iii) $Q$가 [[invertible-matrix|가역]] $n \times n$ 행렬이면 $m_{Q^{-1}AQ} = m_A$이다. 따라서 $A$와 $B$가 닮은 $n \times n$ 행렬이면 $m_A = m_B$이다.
6. (불변 부분공간과 합) $V$가 유한차원이라 하자.
   - (i) $E$가 $T$-불변 부분공간이면 $E$는 유한차원이고 $\mathbb{R}[X]$에서 $m_{T|_E} \mid m_T$이다.
   - (ii) $p$가 자연수이고 $V_1, \dots, V_p$가 모두 $T$-불변인 부분공간의 열이며 $V_1 + \cdots + V_p = V$라 하자. 그러면 $f(T) = o$인 것은 정확히 모든 $k \in \{1, \dots, p\}$에서 $f(T|_{V_k}) = o$일 때이다. 따라서 $m_T \mid f$인 것은 정확히 모든 $k$에서 $m_{T|_{V_k}} \mid f$일 때이다. 여기서 부분공간들 $V_1, \dots, V_p$가 일차독립이라는 가정은 쓰지 않는다.
:::

:::english
The **minimal polynomial** of this entry is that of linear maps and square matrices. The minimal polynomial of the entry on algebraic elements and minimal polynomials in the course "Polynomial Rings and Fields" is that of an element of a field, and it is a different object from the one here. For this reason the one here is also called the **minimal polynomial of a linear map** (the **minimal polynomial of a matrix** for matrices).

Let $V$ be a vector space and $T \in L(V, V)$. $L(V, V)$ and the zero map $o$ are those of the entry on spaces of linear maps, and $i_V$ is the identity function on $V$. The polynomial ring $\mathbb{R}[X]$, constant polynomials and the reading convention, the indeterminate $X$ and divisibility $g \mid f$ are those of the entry on polynomial rings; degree $\deg$, leading coefficient and monic are those of the entry on the degree of a polynomial; ideals and principal ideals $g\mathbb{R}[X]$ are those of the entry on ideals. The evaluations $f(T)$, $f(A)$ of $f \in \mathbb{R}[X]$ are those of the entry on polynomials of linear maps and matrices. The characteristic polynomials $p_T$, $p_A$ are those of the entries on characteristic polynomials and on eigenvalues as roots, and the corresponding polynomials $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ are those of the entry on the characteristic polynomial as a polynomial. $T$-invariant subspaces and the restriction $T|_E$ are those of the definition in the entry on eigenvectors and invariant subspaces of self-adjoint maps, and sums of sequences of subspaces are those of the entry on independent subspaces. For $n \times n$ matrices the zero matrix is $O$ and the identity matrix is $I_n$; $T_A$ is that of (2) of the entry on the matrix–vector product, $[T]_{\mathcal{B}}$ is that of the entry on matrices of linear maps with respect to bases, and similarity is that of the entry on change of basis and similar matrices.

**Annihilating ideal.** The set of all polynomials that give the zero map when $T$ is substituted,
$$
I_T = \{f \in \mathbb{R}[X] : f(T) = o\},
$$
is called the **annihilating ideal** of $T$. If $n$ is a natural number and $A$ is an $n \times n$ matrix, $I_A = \{f \in \mathbb{R}[X] : f(A) = O\}$ is called the annihilating ideal of $A$.

**Minimal polynomial.** If $V$ is finite-dimensional, then by (2)(iii) below there is exactly one monic polynomial $m \in \mathbb{R}[X]$ with $I_T = m\mathbb{R}[X]$. This $m$ is called the **minimal polynomial** of $T$ and is written $m_T$. For an $n \times n$ matrix $A$, by (2)(iv) there is also exactly one monic polynomial $m$ with $I_A = m\mathbb{R}[X]$; it is called the minimal polynomial of $A$ and is written $m_A$. The minimal polynomial is not defined for maps on spaces that are not finite-dimensional.

The following hold. Below, $f$ and $g$ are elements of $\mathbb{R}[X]$.

1. (Annihilating ideal) $I_T$ is an ideal of $\mathbb{R}[X]$. For an $n \times n$ matrix $A$ we have $I_A = I_{T_A}$, so $I_A$ is also an ideal of $\mathbb{R}[X]$.
2. (Existence and uniqueness)
   - (i) If $V = \{0_V\}$, then $I_T = \mathbb{R}[X]$ and $m_T = 1$.
   - (ii) If $V$ is finite-dimensional with $\dim V = n \ge 1$, then $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$ is a nonzero polynomial belonging to $I_T$, and $1 \notin I_T$.
   - (iii) If $V$ is finite-dimensional, then $I_T \ne \{0\}$ and there is exactly one monic polynomial $m$ with $I_T = m\mathbb{R}[X]$. If $V \ne \{0_V\}$, then $\deg m_T \ge 1$.
   - (iv) If $n$ is a natural number and $A$ is an $n \times n$ matrix, then there is exactly one monic polynomial $m$ with $I_A = m\mathbb{R}[X]$; moreover $m_A = m_{T_A}$ and $\deg m_A \ge 1$.
3. (Properties of the minimal polynomial) Let $V$ be finite-dimensional.
   - (i) $m_T(T) = o$.
   - (ii) $f(T) = o$ exactly when $m_T \mid f$ in $\mathbb{R}[X]$.
   - (iii) If $f(T) = o$ and $f \ne 0$, then $\deg m_T \le \deg f$.
   - (iv) If a monic polynomial $g$ satisfies $g(T) = o$ and $\deg g = \deg m_T$, then $g = m_T$. That is, $m_T$ is the monic polynomial of least degree that gives the zero map when $T$ is substituted, and it is the only such polynomial.
   - (v) $m_T = 1$ exactly when $V = \{0_V\}$.
4. (Characteristic polynomial and degree) If $V$ is finite-dimensional with $\dim V = n \ge 1$, then $m_T \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$ in $\mathbb{R}[X]$ and $1 \le \deg m_T \le n$. Moreover $\deg m_T = n$ exactly when $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n m_T$. For an $n \times n$ matrix $A$ we also have $m_A \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ and $1 \le \deg m_A \le n$, and $\deg m_A = n$ exactly when $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = (-1)^n m_A$.
5. (Matrices) Let $n$ be a natural number and $A$ an $n \times n$ matrix.
   - (i) $m_A(A) = O$. We have $f(A) = O$ exactly when $m_A \mid f$, and if $f(A) = O$ and $f \ne 0$, then $\deg m_A \le \deg f$. If a monic polynomial $g$ satisfies $g(A) = O$ and $\deg g = \deg m_A$, then $g = m_A$.
   - (ii) If $V$ is finite-dimensional with $\dim V = n$ and $\mathcal{B}$ is a basis of $V$, then $I_{[T]_{\mathcal{B}}} = I_T$ and $m_{[T]_{\mathcal{B}}} = m_T$.
   - (iii) If $Q$ is an invertible $n \times n$ matrix, then $m_{Q^{-1}AQ} = m_A$. Hence if $A$ and $B$ are similar $n \times n$ matrices, then $m_A = m_B$.
6. (Invariant subspaces and sums) Let $V$ be finite-dimensional.
   - (i) If $E$ is a $T$-invariant subspace, then $E$ is finite-dimensional and $m_{T|_E} \mid m_T$ in $\mathbb{R}[X]$.
   - (ii) Let $p$ be a natural number and $V_1, \dots, V_p$ a sequence of subspaces, all $T$-invariant, with $V_1 + \cdots + V_p = V$. Then $f(T) = o$ exactly when $f(T|_{V_k}) = o$ for every $k \in \{1, \dots, p\}$. Hence $m_T \mid f$ exactly when $m_{T|_{V_k}} \mid f$ for every $k$. The assumption that the subspaces $V_1, \dots, V_p$ are independent is not used here.
:::

## 직관

선형사상 $T$에 다항식을 대입하는 것은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]에서 정했습니다. 대입해서 영사상이 되는 다항식들은 서로 더하거나 빼도, 아무 다항식을 곱해도 다시 대입해서 영사상이 됩니다. 이런 모임이 아이디얼이고, 실수 계수 다항식환의 영이 아닌 아이디얼은 [[principal-ideal-domain|주 아이디얼 정역]]에 의해 모닉 다항식 하나의 배수 전체입니다. 유한차원 공간에서는 이 아이디얼이 영이 아니고, 그 하나가 최소다항식 $m_T$입니다. 그래서 "대입하면 영사상이 된다"는 성질은 "$m_T$로 나누어떨어진다"는 성질과 같고((3)의 (ii)), $m_T$는 그런 모닉 다항식 가운데 차수가 가장 작습니다((3)의 (iii), (iv)).

자물쇠 하나를 여는 열쇠들에 비유할 수 있습니다. 대입하면 영사상이 되는 다항식이 "맞는 열쇠"이고, 맞는 열쇠는 모두 가장 작은 열쇠 $m_T$에 무언가를 덧붙여(곱해) 만든 것입니다. 비유의 "덧붙이기"는 $\mathbb{R}[X]$에서 $m_T$의 배수를 만드는 것이고, "가장 작은"은 차수가 가장 작다는 뜻입니다. 이런 가장 작은 열쇠가 있으려면 맞는 열쇠가 하나라도 있어야 하는데, 영벡터만의 공간이 아닌 유한차원 공간에서는 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]가 특성다항식에 대응하는 다항식이 맞는 열쇠임을 보장합니다((2)의 (ii)). 그래서 $m_T$는 특성다항식에 대응하는 다항식을 나누고, 그 차수는 차원 $n$ 이하입니다((4)).

영벡터 하나뿐인 공간에서는 항등함수 $i_V$와 영사상 $o$가 같으므로 상수 다항식 $1$을 대입해도 영사상이 됩니다. 그래서 그 공간 위의 사상의 최소다항식은 $1$이고, 차수가 $1$ 이상이라는 것은 $V$가 영벡터만의 공간이 아닐 때만 성립합니다((2), (3)의 (v)). 불변 부분공간 $E$ 위에서 $m_T$를 $T|_E$에 대입하면 $m_T(T)$를 $E$로 제한한 것, 곧 영사상이므로 $m_{T|_E}$는 $m_T$를 나눕니다((6)의 (i)). 공간이 불변 부분공간들의 합이면, 각 조각에서 영사상이 되는 것과 전체에서 영사상이 되는 것이 같습니다((6)의 (ii)).

## 증명

:::idea
$I_T$가 아이디얼이라는 것은 대입이 합과 곱을 보존한다는 것에서 나온다. 유한차원이면 케일리–해밀턴 정리로 $I_T \ne \{0\}$이고, $\mathbb{R}[X]$가 주 아이디얼 정역이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)이 하나뿐인 모닉 생성원과 그 성질을 한꺼번에 준다. 행렬, 기저에 관한 행렬, 닮은 행렬은 소멸 아이디얼이 같다는 것을 보이면 생성원이 같다.
:::

:::hint
$r \in \mathbb{R}[X]$이고 $f \in I_T$이면 $(rf)(T) = r(T) \circ f(T) = r(T) \circ o$이다. 선형사상은 영벡터를 영벡터로 보낸다.
:::

:::hint
(6)의 (ii)에서 거꾸로 방향은, $V$의 원소를 $v_1 + \cdots + v_p$($v_k \in V_k$)로 쓰고 $f(T)$의 선형성으로 조각마다 계산한다.
:::

:::proof
**쓰는 사실.** "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "모닉 생성원"은 [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i), "차수의 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 (n)이다. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$은 체이므로 주 아이디얼 정역의 (2)에 의해 $\mathbb{R}[X]$는 주 아이디얼 정역이고, 모닉 생성원을 $F = \mathbb{R}$에 쓸 수 있다. 두 함수는 정의역의 모든 점에서 값이 같을 때 같다([[function|함수]]). 이것들을 (가)라 부른다.

$\mathbb{R}[X]$의 $0$과 $1$은 상수 다항식 $\kappa(0)$, $\kappa(1)$이고([[polynomial-ring|다항식환]]의 읽는 약속), 상수항이 각각 $0$, $1$이므로 서로 다르다. 따라서 $1 \in I$인 아이디얼 $I$는 $\{0\}$이 아니다. 이것을 (나)라 부른다.

**1의 증명.** [[ideal|아이디얼]]의 (1)의 판정법을 쓴다. 대입의 (2)에 의해 $0(T) = \kappa(0)(T) = o$이므로 $0 \in I_T$이고 $I_T \ne \emptyset$이다. $f, g \in I_T$이면 대입의 (3)의 (i)에 의해 $(f - g)(T) = f(T) - g(T) = o - o = o$이다(벡터공간 $L(V, V)$에서 [[vector-space-basic-properties|(B12)]]). $r \in \mathbb{R}[X]$이고 $f \in I_T$이면 대입의 (3)의 (ii)에 의해 $(rf)(T) = r(T) \circ f(T) = r(T) \circ o$이고 $(fr)(T) = f(T) \circ r(T) = o \circ r(T)$이다. 모든 $v \in V$에서 $(r(T) \circ o)(v) = r(T)(0_V) = 0_V$이고([[linear-map|선형사상]]의 (T1)), $(o \circ r(T))(v) = 0_V$이므로 (가)에 의해 두 합성은 $o$이다. 따라서 $rf, fr \in I_T$이고 $I_T$는 아이디얼이다.

행렬에서, $T_O = o$이다. 모든 $x \in \mathbb{R}^n$에서 (B3)을 벡터공간 $M_{n \times n}$에 써서 $O = 0O$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)와 (B3)에 의해 $Ox = (0O)x = 0(Ox) = 0$이기 때문이다. [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $f(T_A) = T_{f(A)}$이므로, $f(A) = O$인 것은 정확히 $T_{f(A)} = T_O$, 곧 $f(T_A) = o$일 때이다(행렬과 벡터의 곱의 (5)). 따라서 $I_A = I_{T_A}$이다.

**2의 증명.** (i) $V = \{0_V\}$이면 대입의 (5)의 (iii)에 의해 모든 $f$에서 $f(T) = o$이므로 $I_T = \mathbb{R}[X]$이다. [[dimension|유한차원과 차원]]의 (3)에 의해 $V$는 유한차원이다. $1 \in I_T$이므로 (나)에 의해 $I_T \ne \{0\}$이고, 모닉 생성원에 의해 $I_T = m\mathbb{R}[X]$인 모닉 $m$이 정확히 하나 있으며 $I_T = \mathbb{R}[X]$이므로 $m = 1$이다. 곧 $m_T = 1$이다.

(ii) [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (3)에 의해 $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)\bigr)(T) = o$이므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) \in I_T$이고, [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (4)에 의해 이것은 영다항식이 아니다. 유한차원과 차원의 (3)과 (2)에 의해 $\dim V = n \ge 1$이면 $V \ne \{0_V\}$이므로 $v \ne 0_V$인 $v \in V$가 있다. 대입의 (2)에 의해 $1(T) = i_V$이고 $i_V(v) = v \ne 0_V = o(v)$이므로 $1(T) \ne o$, 곧 $1 \notin I_T$이다.

(iii) $V = \{0_V\}$이면 (i)에서 보였다. $V \ne \{0_V\}$이면 유한차원과 차원의 (3)에 의해 $\dim V \ge 1$이고, (ii)에 의해 $I_T$에는 영이 아닌 원소가 있다. 모닉 생성원에 의해 $I_T = m\mathbb{R}[X]$인 모닉 $m$이 정확히 하나 있고 $m \in I_T$이다. $\deg m = 0$이라 하면 차수의 (2)에 의해 $m$은 $0$이 아닌 상수 $c$의 상수 다항식이고 최고차계수가 $c$이므로 모닉에서 $c = 1$, 곧 $m = 1 \in I_T$가 되어 (ii)와 어긋난다. 따라서 $\deg m_T \ge 1$이다.

(iv) [[dimension|유한차원과 차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고 $\dim \mathbb{R}^n = n \ge 1$이다. (1)에 의해 $I_A = I_{T_A}$이므로, $I_A = m\mathbb{R}[X]$인 것은 정확히 $I_{T_A} = m\mathbb{R}[X]$일 때이다. (iii)을 $T_A$에 쓰면 그런 모닉 $m$은 정확히 하나 있고 $m_{T_A}$이며 차수가 $1$ 이상이다. 따라서 $m_A = m_{T_A}$이고 $\deg m_A \ge 1$이다.

**3의 증명.** $V$가 유한차원이므로 (2)의 (iii)에 의해 $I_T \ne \{0\}$이고 $I_T = m_T\mathbb{R}[X]$이다. 모닉 생성원에 의해 (i) $m_T \in I_T$, 곧 $m_T(T) = o$이고, (ii) $f \in I_T$인 것은 정확히 $m_T \mid f$일 때이며, (iii) $I_T$의 영이 아닌 원소 $f$에서 $\deg m_T \le \deg f$이다.

(iv) $g(T) = o$이므로 (ii)에 의해 $g = m_T q$인 $q \in \mathbb{R}[X]$가 있다. 모닉인 $g$는 영다항식이 아니므로(차수의 정의) $q \ne 0$이다. $m_T$가 모닉이므로 차수의 (5)에 의해 $\deg g = \deg m_T + \deg q$이고 $g$의 최고차계수는 $q$의 최고차계수이다. $\deg g = \deg m_T$이므로 $\deg q = 0$이고, 차수의 (2)에 의해 $q$는 $0$이 아닌 상수 $c$의 상수 다항식이며 그 최고차계수는 $c$이다. $g$가 모닉이므로 $c = 1$이고 $g = m_T \cdot 1 = m_T$이다.

(v) 모닉 생성원의 마지막 문장에 의해 $m_T = 1$인 것은 정확히 $I_T = \mathbb{R}[X]$일 때이고, [[ideal|아이디얼]]의 (4)에 의해 이것은 정확히 $1 \in I_T$, 곧 $1(T) = i_V = o$일 때이다(대입의 (2)). $V = \{0_V\}$이면 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (4)의 (iv)에 의해 $o = i_V$이다. 거꾸로 $i_V = o$이면 모든 $v \in V$에서 $v = i_V(v) = o(v) = 0_V$이므로 $V = \{0_V\}$이다.

**4의 증명.** (2)의 (ii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) \in I_T$이므로 (3)의 (ii)에 의해 $m_T \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$이다. 다항식으로 옮긴 특성다항식의 (4)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$는 영다항식이 아니고 차수가 $n$, 최고차계수가 $(-1)^n$이므로, (3)의 (iii)에 의해 $\deg m_T \le n$이다. $V \ne \{0_V\}$이므로 (2)의 (iii)에 의해 $\deg m_T \ge 1$이다.

$\deg m_T = n$이라 하자. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = m_T q$인 $q$가 있고, 왼쪽이 영다항식이 아니므로 $q \ne 0$이다. $m_T$가 모닉이므로 차수의 (5)에 의해 $n = \deg m_T + \deg q$이고 왼쪽의 최고차계수 $(-1)^n$은 $q$의 최고차계수와 같다. 따라서 $\deg q = 0$이고, 차수의 (2)에 의해 $q$는 $0$이 아닌 상수 $c$의 상수 다항식이며 $c = (-1)^n$이다. 따라서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n m_T$이다. 거꾸로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n m_T$이면, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $(-1)^n \ne 0$이고 [[field|가역원과 체]]의 (2)의 (ii)에 의해 $\mathbb{R}^{\times}$의 원소이므로 차수의 (5)에 의해 $n = \deg\bigl((-1)^n m_T\bigr) = \deg m_T$이다.

행렬에서는 (2)의 (iv)에 의해 $m_A = m_{T_A}$이고, 다항식으로 옮긴 특성다항식의 (4)의 마지막 문장에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T_A}) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이므로, 위의 결과를 $\dim \mathbb{R}^n = n$인 $T_A$에 쓰면 된다.

**5의 증명.** (i) (1)과 (2)의 (iv)에 의해 $I_A = I_{T_A}$이고 $m_A = m_{T_A}$이다. $f(A) = O$인 것은 정확히 $f \in I_A = I_{T_A}$일 때이므로, (3)을 $T_A$에 쓰면 네 문장이 나온다.

(ii) $S \in L(V, V)$에 대하여 $[S]_{\mathcal{B}} = O$인 것은 정확히 $S = o$일 때임을 보이자. [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (3)에 의해 모든 $v \in V$에서 $[Sv]_{\mathcal{B}} = [S]_{\mathcal{B}}[v]_{\mathcal{B}}$이다. $[S]_{\mathcal{B}} = O$이면 (1)의 증명에서처럼 오른쪽은 $0$이므로 그 항목의 (1)에 의해 $Sv = 0_V$이고, (가)에 의해 $S = o$이다. 거꾸로 모든 $v$에서 $[ov]_{\mathcal{B}} = [0_V]_{\mathcal{B}} = 0 = O[v]_{\mathcal{B}}$이므로(그 항목의 (1)) 그 항목의 (3)의 거꾸로에 의해 $[o]_{\mathcal{B}} = O$이다. 이제 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (3)에 의해 $[f(T)]_{\mathcal{B}} = f([T]_{\mathcal{B}})$이므로, $f([T]_{\mathcal{B}}) = O$인 것은 정확히 $f(T) = o$일 때이다. 곧 $I_{[T]_{\mathcal{B}}} = I_T$이고, 두 아이디얼의 하나뿐인 모닉 생성원은 같다. 곧 $m_{[T]_{\mathcal{B}}} = m_T$이다.

(iii) 기저·닮음·대각·삼각과 다항식 대입의 (4)에 의해 $f(Q^{-1}AQ) = Q^{-1}f(A)Q$이다. $n \times n$ 행렬 $M$에 대하여 $Q^{-1}MQ = O$이면, [[matrix-product-properties|행렬의 곱의 성질]]의 (1), (4)와 역행렬의 등식 $QQ^{-1} = Q^{-1}Q = I_n$([[invertible-matrix|가역행렬]]의 (1))에 의해 $M = Q(Q^{-1}MQ)Q^{-1} = QOQ^{-1}$이고, 행렬의 곱의 성질의 (3)과 $O = 0O$에 의해 $QO = Q(0O) = 0(QO) = O$, $OQ^{-1} = (0O)Q^{-1} = 0(OQ^{-1}) = O$이므로 $M = O$이다. 거꾸로 $M = O$이면 같은 계산으로 $Q^{-1}MQ = O$이다. 따라서 $f(Q^{-1}AQ) = O$인 것은 정확히 $f(A) = O$일 때이고, $I_{Q^{-1}AQ} = I_A$이므로 $m_{Q^{-1}AQ} = m_A$이다. $A$와 $B$가 닮았으면 기저 변환과 닮은 행렬의 정의에 의해 $A = Q^{-1}BQ$인 가역 $Q$가 있으므로 $m_A = m_{Q^{-1}BQ} = m_B$이다.

**6의 증명.** (i) [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E$는 유한차원이고, [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (2)에 의해 $T|_E \in L(E, E)$이므로 $m_{T|_E}$가 정해진다. [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (ii)에 의해 $m_T(T|_E) = m_T(T)|_E = o|_E$이다. $E$의 영벡터는 $0_V$이므로([[subspace|부분공간]]의 (S1), (P1)과 (B1)의 유일성) $o|_E$는 $E$ 위의 영사상이다. 따라서 $m_T \in I_{T|_E}$이고, (3)의 (ii)를 $E$와 $T|_E$에 쓰면 $m_{T|_E} \mid m_T$이다.

(ii) 각 $V_k$는 $T$-불변이므로 (i)과 같이 $T|_{V_k} \in L(V_k, V_k)$이고 $V_k$는 유한차원이다. $f(T) = o$이면 고유벡터·불변 부분공간과 다항식의 (3)의 (ii)에 의해 $f(T|_{V_k}) = f(T)|_{V_k} = o|_{V_k}$는 $V_k$ 위의 영사상이다. 거꾸로 모든 $k$에서 $f(T|_{V_k})$가 영사상이라 하고 $v \in V$라 하자. $V = V_1 + \cdots + V_p$이므로 [[independent-subspaces|일차독립인 부분공간들]]의 합의 정의에 의해 모든 $k$에서 $v_k \in V_k$이고 $v = v_1 + \cdots + v_p$인 길이 $p$인 열이 있다. $f(T)$는 선형사상이므로 [[linear-map|선형사상]]의 (T4)에 의해 $f(T)v = f(T)v_1 + \cdots + f(T)v_p$이고, 각 항은 $f(T)v_k = f(T|_{V_k})v_k = 0_V$이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 $f(T)v = 0_V$이고, (가)에 의해 $f(T) = o$이다. 마지막 문장은 (3)의 (ii)를 $T$와 각 $T|_{V_k}$에 쓴 것이다. 이 증명은 표현이 하나뿐이라는 것을 쓰지 않는다.
:::

## 예시와 반례

:::example[특성다항식에서 최소다항식을 찾는 예]
[[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (2)의 $N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$을 봅시다. [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_N) = \det N - (\operatorname{tr} N)X + X^2$이고, [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\det N = 1 \cdot 1 - 1 \cdot 0 = 1$, $\operatorname{tr} N = 1 + 1 = 2$이므로 이것은 $1 - 2X + X^2 = (X - 1)^2$입니다. (4)에 의해 $m_N$은 이것을 나누는 모닉 다항식이고, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $m_N$은 $1$, $X - 1$, $(X - 1)^2$ 가운데 하나입니다. (2)의 (iv)에 의해 $\deg m_N \ge 1$이므로 $1$이 아니고, $(X - 1)(N) = N - I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \ne O$이므로 $X - 1$도 아닙니다. 따라서 $m_N = (X - 1)^2$이고, $\deg m_N = 2$이므로 (4)의 마지막 문장대로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_N) = (-1)^2 m_N$입니다.
:::

:::example[불변 부분공간으로 제한한 사상의 최소다항식을 구한 예]
$T : \mathbb{R}^3 \to \mathbb{R}^3$를 $T(x_1, x_2, x_3) = (x_1 + x_2, x_2, 3x_3)$, 곧 $T = T_B$, $B = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$이라 합시다. $V_1 = \{(s, t, 0) : s, t \in \mathbb{R}\}$와 $V_2 = \{(0, 0, u) : u \in \mathbb{R}\}$는 $T$-불변이고 $V_1 + V_2 = \mathbb{R}^3$입니다. $Te_1 = e_1$, $Te_2 = e_1 + e_2$이므로 $V_1$의 기저 $e_1, e_2$에서 $T|_{V_1}$의 행렬은 앞 예시의 $N$이고, (5)의 (ii)에 의해 $m_{T|_{V_1}} = m_N = (X - 1)^2$입니다. $T|_{V_2}$는 $3$배 사상이므로 $X - 3$을 대입하면 영사상이고, $V_2 \ne \{0\}$이므로 (2)의 (iii)과 (3)의 (iii), (iv)에 의해 $m_{T|_{V_2}} = X - 3$입니다. (6)의 (ii)에 의해 $m_T$가 나누는 다항식은 정확히 $(X - 1)^2$과 $X - 3$이 둘 다 나누는 다항식입니다. $f = (X - 1)^2(X - 3)$은 그런 다항식이므로 $m_T \mid f$입니다. 거꾸로 $m_T \mid m_T$이므로 $(X - 1)^2$과 $X - 3$이 둘 다 $m_T$를 나누고, 이 둘은 서로소이므로([[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)) 그 항목의 (4)의 (ii)에 의해 $f \mid m_T$입니다. 두 모닉 다항식이 서로 나누므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $\deg m_T \le \deg f \le \deg m_T$이고, $m_T \mid f$이므로 (3)의 (ii)에 의해 $f(T) = o$입니다. 따라서 (3)의 (iv)에 의해 $m_T = f = (X - 1)^2(X - 3)$입니다. 직접 계산해도 $f(B) = (B - I_3)^2(B - 3I_3) = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 4 \end{pmatrix}\begin{pmatrix} -2 & 1 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 0 \end{pmatrix} = O$입니다. $V_1$로 제한한 사상의 최소다항식 $(X - 1)^2$이 $m_T$를 나누는 것은 (6)의 (i)과 맞습니다.
:::

:::counterexample[특성다항식이 같아도 최소다항식이 다른 예]
$I_2$와 앞 예시의 $N$은 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (2)에서 든 대로 특성다항식이 같고, 앞 예시의 계산과 같이 $\det I_2 = 1$, $\operatorname{tr} I_2 = 2$이므로 둘 다 대응하는 다항식이 $(X - 1)^2$입니다. 그러나 $(X - 1)(I_2) = I_2 - I_2 = O$이고 (2)의 (iv)에 의해 $\deg m_{I_2} \ge 1$이므로, (5)의 (i)에 의해 $\deg m_{I_2} \le 1$이고 $m_{I_2} = X - 1$입니다. 한편 $m_N = (X - 1)^2$입니다. 이 두 행렬에서는 특성다항식으로 최소다항식이 정해지지 않고, 최소다항식이 다르므로 (5)의 (iii)에 의해 $I_2$와 $N$은 닮지 않았습니다.
:::

## 확인 질문

:::check[영벡터 하나뿐인 공간 $V = \{0_V\}$ 위의 사상 $T$의 최소다항식은 무엇인가?]
$m_T = 1$입니다. (2)의 (i)에 의해 이 공간에서는 모든 다항식을 대입해도 영사상이므로 $I_T = \mathbb{R}[X]$이고, 그 모닉 생성원은 $1$입니다. 이 공간에는 특성다항식이 정의되지 않으므로 (4)는 이 경우를 말하지 않습니다.
:::

:::check[유한차원 공간 위의 사상 $T$의 최소다항식이 $X^2$이면 $T$는 영사상일 수 있는가?]
그럴 수 없습니다. $T = o$이면 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $X(T) = T = o$이므로 $X \in I_T$이고, (3)의 (ii)에 의해 $m_T = X^2$가 $X$를 나누어야 합니다. 그러면 (3)의 (iii)에 의해 $2 = \deg m_T \le \deg X = 1$이 되어 모순입니다.
:::
