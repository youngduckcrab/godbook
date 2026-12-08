---
title: 동치인 행렬
title_en: Equivalent Matrices
aliases: [행렬의 동치, 행렬 동치, equivalent matrices, matrix equivalence]
kind: definition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 같은 크기의 두 행렬 A, B 가 동치라는 것을 가역행렬 P, Q 로 B = PAQ 인 것으로 정의하고, 이것이 동치관계라는 것, 기본 행·열 연산으로 얻은 행렬은 동치라는 것, 전치와 환 준동형으로 옮기기, 정역 위에서 행렬식이 가역원 배만큼만 바뀐다는 것, 1 × 1 행렬의 동치는 연관원이라는 것, 닮음과 행 동치는 동치의 특수한 경우라는 것을 보인다.
requires: [relation, equivalence-relation, field, integral-domain, ring-homomorphism, divisibility-in-integral-domains, matrix-over-a-ring, matrix-product-over-a-ring, elementary-matrix-over-a-ring, invertible-matrix-over-a-domain, matrix-in-bases-over-a-field, row-equivalence, determinant-over-a-commutative-ring]
sources:
  - ref: hefferon-linear-algebra
    loc: "Similarity 절 첫 문단, src/jc/jc2.tex:7–9; 같은 절의 문단 'Matrix similarity is a special case of matrix equivalence', src/jc/jc2.tex:263–284; 같은 절 Definition and Examples 소절의 연습문제 두 개와 그 답, src/jc/jc2.tex:1022–1040, 1100–1127"
    checked: original
    note: "출처는 이 절 첫머리에서 앞 장의 정의를 되새겨, 정칙인 P, Q 로 Ĥ = PHQ 이면 H 와 Ĥ 가 matrix equivalent 라고 적는다(jc2.tex:7–9). 출처의 스칼라는 체(실수 또는 복소수)이고, 이 항목은 단위원을 갖는 가환환 위에서 가역행렬로 정의한다. 263–284 줄은 닮음이 행렬 동치의 특수한 경우이므로 닮은 두 행렬은 동치라고 적고((8)), 단위행렬의 동치류는 같은 크기의 정칙행렬 전체이지만 닮음류는 단위행렬 하나뿐이므로 I 와 (1 2; 0 3) 은 동치이지만 닮지 않았다고 적는다. 반례 '동치이지만 닮지 않은 두 실행렬' 은 같은 발상(단위행렬과 닮은 행렬은 단위행렬뿐)을 I_2 와 2I_2 에 쓴 것이다. 같은 소절의 연습문제 답(jc2.tex:1022–1040)은 계수가 0 인 n × n 행렬의 동치류가 영행렬 하나뿐이라고 적는데, 확인 질문 'ℝ 위의 2 × 2 행렬 가운데 영행렬과 동치인 것은 무엇인가?' 와 같은 결론이다. 같은 소절의 연습문제(jc2.tex:1100–1127)는 1 × 1 행렬의 동치류를 {(0)} 과 {(k) : k ≠ 0} 의 둘로 적는다. 예시 '정수 위의 1 × 1 행렬의 동치류' 는 같은 대상(1 × 1 행렬의 동치류)을 정수 위에서 다룬다."
  - ref: macdonald-modern-algebra
    loc: "Matrices and Change of Basis 절의 Change of Basis 소절, Similar Matrices(def-similar-matrices)와 그 뒤 문단·remark, source/main.ptx:16183–16207; Finitely Presented Modules 절의 Matrices, Modules, and Isomorphisms(thm-matrices-modules-and-isomorphisms), source/main.ptx:16601–16728; 그 뒤 remark, source/main.ptx:16736–16741; Qualifying Exams 부록의 June 2012 절, Problem 6 (*), source/main.ptx:31432–31466"
    checked: original
    note: "출처는 가역행렬 P 로 B = PAP⁻¹ 인 두 정사각행렬을 similar 라 정의하고(16183–16196), 두 행렬을 PAQ 꼴로 잇는 관계를 정의하는 블록은 없다(검색어 'equivalent', 'PAQ', 'P A Q', 'equivalent if', 'called equivalent' 로 원문 전체를 찾았다). thm-matrices-modules-and-isomorphisms(16601 부터)는 행렬에 기본 행·열 연산을 하면 제시하는 가군이 바뀌지 않는다는 것을 연산의 목록으로 진술하고, 증명에서 B = EA, B = AE 꼴을 쓴다(16654, 16666). 그 뒤 remark(16736–16741)는 'equivalent matrices' 라는 말을 정의 없이 써서, 동치인 두 행렬 A, B 의 여핵이 동형이라고 적는다. 이 항목은 그 관계를 가역행렬 P, Q 로 정의해 '동치인 행렬' 이라 부르고 (1)–(9)를 증명한다. Qualifying Exams 부록의 June 2012 절 'Problem 6 (*)'(31432–31466)은 GL_r(ℝ) × GL_s(ℝ) 가 r × s 실행렬 전체에 (A, B)·M = AMB⁻¹ 로 작용한다고 두고 그 궤도의 개수를 묻는다. 그 궤도는 ℝ 위의 동치류이다. 풀이 자리에는 'Coming Soon!' 만 적혀 있다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인(존재 증명 통독)"
added: 2026-12-08
---

:::statement
$R$가 [[matrix-over-a-ring|환 위의 행렬]]의 뜻에서 단위원을 갖는 가환환이라 하자. $M_{m \times n}(R)$, 성분, 영행렬 $O$, 성분마다 옮긴 행렬 $\varphi(A)$는 그 항목의 것이고, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 기본행렬과 기본행렬의 곱은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]], 가역, 역행렬, $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 아래에서 $m$, $n$은 자연수이다.

$A, B \in M_{m \times n}(R)$가 **($R$ 위에서) 동치인 행렬**(equivalent matrices)인 것은 정확히 $B = PAQ$인 $P \in GL_m(R)$와 $Q \in GL_n(R)$가 있을 때이다. 이때 "$A$와 $B$는 동치이다"라고도 한다. 곧 동치는 이 조건을 만족하는 순서쌍 $(A, B)$ 전체로 이루어진 $M_{m \times n}(R)$ 위의 [[relation|관계]]이다.

다음이 성립한다. 아래에서 $A, B, C \in M_{m \times n}(R)$이다.

1. (동치관계) 동치는 $M_{m \times n}(R)$ 위의 [[equivalence-relation|동치관계]]이다.
2. (영행렬) $A$와 $B$가 동치이면, $A = O$인 것은 정확히 $B = O$일 때이다.
3. (기본 연산) $E \in M_{m \times m}(R)$와 $E' \in M_{n \times n}(R)$가 기본행렬의 곱이면 $A$와 $EAE'$은 동치이다. 특히 $A$에 기본 행 연산이나 기본 열 연산을 한 행렬은 $A$와 동치이다.
4. (전치) $A$와 $B$가 동치이면 $A^T$와 $B^T$는 $M_{n \times m}(R)$에서 동치이다.
5. (환 준동형으로 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $A$와 $B$가 $R$ 위에서 동치이면 $\varphi(A)$와 $\varphi(B)$는 $S$ 위에서 동치이다.
6. (행렬식) $D$가 [[integral-domain|정역]]이고 $A, B \in M_{n \times n}(D)$가 $D$ 위에서 동치이면, $\det B = u \det A$인 $u \in D^{\times}$가 있다. 따라서 $\det A = 0$인 것은 정확히 $\det B = 0$일 때이고, $D = \mathbb{Z}$이면 $\det B = \det A$이거나 $\det B = -\det A$이다.
7. ($1 \times 1$ 행렬) $a, b \in R$이면 $\begin{pmatrix} a \end{pmatrix}$와 $\begin{pmatrix} b \end{pmatrix}$가 동치인 것은 정확히 $a$와 $b$가 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 뜻에서 연관원일 때이다.
8. (닮음) $F$가 [[field|체]]이고 $A, B \in M_{n \times n}(F)$가 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 뜻에서 닮았으면 $A$와 $B$는 동치이다.
9. (행 동치) $R = \mathbb{R}$이고 $A$와 $B$가 [[row-equivalence|행 동치]]이면 $A$와 $B$는 동치이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on matrices over a ring. $M_{m \times n}(R)$, entries, the zero matrix $O$, and the entrywise image $\varphi(A)$ are as in that entry; the product of matrices and the transpose $A^T$ are as in the entry on products and transposes of matrices over a ring, elementary matrices and products of elementary matrices as in the entry on elementary matrices over a ring, invertibility, inverse matrices, and $GL_n(R)$ as in the entry on invertible matrices over an integral domain, and the determinant $\det$ as in the entry on determinants over a commutative ring. Below, $m$ and $n$ are natural numbers.

$A, B \in M_{m \times n}(R)$ are **equivalent matrices (over $R$)** exactly when there are $P \in GL_m(R)$ and $Q \in GL_n(R)$ with $B = PAQ$. We also say that $A$ and $B$ are equivalent. That is, equivalence is the relation on $M_{m \times n}(R)$ consisting of all ordered pairs $(A, B)$ satisfying this condition.

The following hold. Below, $A, B, C \in M_{m \times n}(R)$.

1. (Equivalence relation) Equivalence is an equivalence relation on $M_{m \times n}(R)$.
2. (Zero matrix) If $A$ and $B$ are equivalent, then $A = O$ exactly when $B = O$.
3. (Elementary operations) If $E \in M_{m \times m}(R)$ and $E' \in M_{n \times n}(R)$ are products of elementary matrices, then $A$ and $EAE'$ are equivalent. In particular, a matrix obtained from $A$ by an elementary row operation or an elementary column operation is equivalent to $A$.
4. (Transposes) If $A$ and $B$ are equivalent, then $A^T$ and $B^T$ are equivalent in $M_{n \times m}(R)$.
5. (Transfer by ring homomorphisms) Let $S$ be a commutative ring with identity and $\varphi : R \to S$ a ring homomorphism with $\varphi(1) = 1$. If $A$ and $B$ are equivalent over $R$, then $\varphi(A)$ and $\varphi(B)$ are equivalent over $S$.
6. (Determinants) If $D$ is an integral domain and $A, B \in M_{n \times n}(D)$ are equivalent over $D$, then there is $u \in D^{\times}$ with $\det B = u \det A$. Hence $\det A = 0$ exactly when $\det B = 0$, and if $D = \mathbb{Z}$, then $\det B = \det A$ or $\det B = -\det A$.
7. ($1 \times 1$ matrices) For $a, b \in R$, the matrices $\begin{pmatrix} a \end{pmatrix}$ and $\begin{pmatrix} b \end{pmatrix}$ are equivalent exactly when $a$ and $b$ are associates in the sense of the entry on divisibility in integral domains.
8. (Similarity) If $F$ is a field and $A, B \in M_{n \times n}(F)$ are similar in the sense of the entry on matrices in bases over a field, then $A$ and $B$ are equivalent.
9. (Row equivalence) If $R = \mathbb{R}$ and $A$ and $B$ are row equivalent, then $A$ and $B$ are equivalent.
:::

## 직관

행 동치는 왼쪽에만 기본행렬을 곱해 얻는 관계였고, 닮음은 정사각행렬을 $Q^{-1}$과 $Q$로 앞뒤에서 감싸는 관계였습니다. 동치인 행렬은 그보다 넓습니다. 왼쪽과 오른쪽에 서로 관계없는 가역행렬을 곱해도 됩니다. 행과 열을 모두, 그것도 따로따로 바꿀 수 있으므로 동치류는 크고, 그 안에서 아주 단순한 대표를 찾을 수 있으리라 기대할 수 있습니다.

그래도 지켜지는 것이 있습니다. 영행렬은 영행렬과만 동치이고((2)), 정역 위에서 행렬식은 가역원 배만큼만 바뀝니다((6)). $1 \times 1$ 행렬에서는 이것이 전부여서, 동치는 연관원이라는 것과 같습니다((7)). 그래서 정수 위에서 $\begin{pmatrix} 2 \end{pmatrix}$와 $\begin{pmatrix} -2 \end{pmatrix}$는 동치이지만 $\begin{pmatrix} 2 \end{pmatrix}$와 $\begin{pmatrix} 4 \end{pmatrix}$는 동치가 아닙니다. 실수 위에서는 $0$이 아닌 두 수가 늘 연관원이므로 $\begin{pmatrix} 2 \end{pmatrix}$와 $\begin{pmatrix} 4 \end{pmatrix}$가 동치입니다. 같은 두 행렬이라도 어느 환 위에서 보느냐에 따라 동치인지가 달라집니다.

## 성질의 증명

:::proof
행렬의 곱의 결합법칙, 단위행렬과 영행렬과의 곱, 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4), (5)로 계산하고, 역행렬은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (1)로 다룬다.

**(1)의 증명.** (반사성) $A = I_m A I_n$이고 그 항목의 (1)의 (ii)에 의해 $I_m \in GL_m(R)$, $I_n \in GL_n(R)$이다. (대칭성) $B = PAQ$이면 결합법칙에 의해 $P^{-1}BQ^{-1} = (P^{-1}P)A(QQ^{-1}) = A$이고 $P^{-1} \in GL_m(R)$, $Q^{-1} \in GL_n(R)$이다. (추이성) $B = PAQ$, $C = P'BQ'$이면 $C = (P'P)A(QQ')$이고 $P'P \in GL_m(R)$, $QQ' \in GL_n(R)$이다.

**(2)의 증명.** $B = PAQ$이고 $A = O$이면 $B = POQ = O$이다. (1)의 대칭성에 의해 거꾸로도 같다.

**(3)의 증명.** 정역 위의 가역행렬과 GLₙ의 (2)에 의해 $E \in GL_m(R)$, $E' \in GL_n(R)$이다. [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (9)의 (i)에 의해 $I_m$, $I_n$과 기본행렬은 모두 기본행렬의 곱이므로 $GA = GAI_n$과 $AG = I_mAG$에 첫 문장을 쓰면 된다.

**(4)의 증명.** 환 위의 행렬의 곱과 전치의 (5)의 (iii)에 의해 $B^T = (PAQ)^T = Q^TA^TP^T$이고, 정역 위의 가역행렬과 GLₙ의 (1)의 (ii)에 의해 $Q^T \in GL_n(R)$, $P^T \in GL_m(R)$이다.

**(5)의 증명.** 환 위의 행렬의 곱과 전치의 (6)에 의해 $\varphi(B) = \varphi(P)\varphi(A)\varphi(Q)$이고, 정역 위의 가역행렬과 GLₙ의 (3)에 의해 $\varphi(P) \in GL_m(S)$, $\varphi(Q) \in GL_n(S)$이다.

**(6)의 증명.** $B = PAQ$이면 정역 위의 가역행렬과 GLₙ의 (4)를 두 번 써서 $\det B = \det P \cdot \det A \cdot \det Q$이고, 그 항목의 (6)에 의해 $\det P$, $\det Q \in D^{\times}$이다. [[field|가역원과 체]]의 (1)에 의해 $u = \det P \cdot \det Q \in D^{\times}$이고 $\det B = u \det A$이다. $\det A = 0$이면 $\det B = 0$이고, 거꾸로 $\det B = 0$이면 $\det A = u^{-1}\det B = 0$이다. $D = \mathbb{Z}$이면 가역원과 체의 (2)의 (i)에 의해 $u$는 $1$이거나 $-1$이다.

**(7)의 증명.** 먼저 $c \in R$에 대하여 $\begin{pmatrix} c \end{pmatrix} \in GL_1(R)$인 것은 정확히 $c \in R^{\times}$일 때이다. 두 $1 \times 1$ 행렬의 곱의 성분은 성분의 곱이므로 $\begin{pmatrix} c \end{pmatrix}\begin{pmatrix} d \end{pmatrix} = \begin{pmatrix} d \end{pmatrix}\begin{pmatrix} c \end{pmatrix} = I_1$인 것은 정확히 $cd = 1$일 때이기 때문이다. 이제 $\begin{pmatrix} b \end{pmatrix} = \begin{pmatrix} p \end{pmatrix}\begin{pmatrix} a \end{pmatrix}\begin{pmatrix} q \end{pmatrix}$이고 $p, q \in R^{\times}$이면 $b = (pq)a$이고 가역원과 체의 (1)에 의해 $pq \in R^{\times}$이므로, $b$와 $a$는 연관원이고 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $a$와 $b$도 연관원이다. 거꾸로 $a$와 $b$가 연관원이면 그 항목의 (2)에 의해 $b = ua$인 $u \in R^{\times}$가 있고 $\begin{pmatrix} b \end{pmatrix} = \begin{pmatrix} u \end{pmatrix}\begin{pmatrix} a \end{pmatrix}\begin{pmatrix} 1 \end{pmatrix}$이다.

**(8)의 증명.** 닮음의 정의에 의해 $A = Q^{-1}BQ$인 가역 $Q \in M_{n \times n}(F)$가 있다. 정역 위의 가역행렬과 GLₙ의 (7)에 의해 $Q$와 $Q^{-1}$은 $GL_n(F)$의 원소이고 그 항목의 뜻의 역행렬도 $Q^{-1}$이다. 따라서 $A$는 $B$와 동치이고, (1)의 대칭성에 의해 $B$는 $A$와 동치이다.

**(9)의 증명.** 행 동치의 정의에 의해 $B = EA$인 기본행렬의 곱 $E$가 있다. 환 위의 기본행렬과 기본 행·열 연산의 (8)에 의해 $E$는 $\mathbb{R}$ 위의 기본행렬의 곱이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 두 곱 $EA$는 같다. $B = EAI_n$에 (3)을 쓰면 된다.
:::

## 예시와 반례

:::example[성분이 모두 1인 정수 행렬]
$\mathbb{Z}$ 위에서 $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$은 $\operatorname{diag}(1, 0)$과 동치이다. [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (1)에 의해 $R_{2,1}(-1)A$는 둘째 행에서 첫째 행을 뺀 $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$이고, 그 항목의 (3)에 의해 여기에 오른쪽으로 $R_{1,2}(-1)$을 곱하면 둘째 열에서 첫째 열을 뺀 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이 된다. (3)에 의해 $A$와 $\operatorname{diag}(1, 0)$은 동치이다. (6)과 맞게 두 행렬의 행렬식은 모두 $0$이다.
:::

:::example[정수 위의 1 × 1 행렬의 동치류]
(7)과 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 $\mathbb{Z}$ 위에서 $\begin{pmatrix} a \end{pmatrix}$와 $\begin{pmatrix} b \end{pmatrix}$가 동치인 것은 정확히 $b = a$이거나 $b = -a$일 때이다. 그래서 $\begin{pmatrix} 2 \end{pmatrix}$의 동치류는 $\begin{pmatrix} 2 \end{pmatrix}$와 $\begin{pmatrix} -2 \end{pmatrix}$ 둘뿐이고, $\begin{pmatrix} 0 \end{pmatrix}$의 동치류는 $\begin{pmatrix} 0 \end{pmatrix}$ 하나뿐이다.
:::

:::counterexample[동치이지만 닮지 않은 두 실행렬]
$\mathbb{R}$ 위에서 $I_2$와 $2I_2$는 동치이다. $2I_2 = (2I_2)\,I_2\,I_2$이고 $2I_2$에 $\tfrac{1}{2}I_2$를 어느 쪽에서 곱해도 $I_2$이므로 $2I_2 \in GL_2(\mathbb{R})$이다. 그러나 둘은 닮지 않았다. 가역 $Q$에 대하여 $Q^{-1}I_2Q = Q^{-1}Q = I_2 \ne 2I_2$이고, $I_2$와 닮은 행렬은 이 꼴뿐이기 때문이다. 따라서 (8)의 역은 성립하지 않는다. 같은 두 행렬을 $\mathbb{Z}$ 위에서 보면 $\det I_2 = 1$, $\det(2I_2) = 4$이므로 (6)에 의해 동치도 아니다.
:::

## 확인 질문

:::check[ℤ 위에서 diag(2, 3)과 diag(3, 2)는 동치인가?]
동치입니다. [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (1)과 (3)에 의해 $P_{1,2}\operatorname{diag}(2, 3)P_{1,2}$는 두 행을 맞바꾼 $\begin{pmatrix} 0 & 3 \\ 2 & 0 \end{pmatrix}$의 두 열을 다시 맞바꾼 $\operatorname{diag}(3, 2)$이고, (3)에 의해 둘은 동치입니다. 대각성분의 순서는 동치를 가르지 않습니다.
:::

:::check[ℝ 위의 2 × 2 행렬 가운데 영행렬과 동치인 것은 무엇인가?]
(2)에 의해 영행렬뿐입니다. 영행렬에 어떤 가역행렬을 곱해도 영행렬이기 때문입니다.
:::
