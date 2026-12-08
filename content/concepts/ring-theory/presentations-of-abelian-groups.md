---
title: 정수 행렬이 제시하는 아벨군
title_en: Abelian Groups Presented by Integer Matrices
aliases: [아벨군의 제시, 정수 행렬의 여핵, 여핵의 원소의 개수와 행렬식, presentations of abelian groups, cokernel of an integer matrix, order of the cokernel and the determinant]
kind: theorem
field: ring-theory
msc: ["20K25", "15B36"]
level: undergrad
summary: 정수 행렬 A 의 여핵 ℤᵐ/⟨A 의 열⟩ 은 유한생성 아벨군이고, 영이 아닌 대각성분이 양수인 스미스 표준형에서 1 이 아닌 대각성분이 불변 인자, 영인 대각 자리의 수 m − t 가 자유 계수이다. 그래서 여핵이 유한군인 것은 정확히 t = m 일 때이고, 행이 열보다 많으면 무한군이다. 정사각 정수 행렬의 여핵이 유한군인 것은 정확히 det A ≠ 0 일 때이고, 그때 원소의 개수는 |det A| 이다.
requires: [cokernel-of-a-diagonal-matrix, cokernel-of-a-matrix, determinant-function-over-a-commutative-ring, equivalent-matrices, euclidean-domain, finite-products-in-a-commutative-ring, finite-set, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, generated-submodule, group-isomorphism, invertible-matrix-over-a-domain, matrix-over-a-ring, module-homomorphism, modules-vector-spaces-and-abelian-groups, quotient-module, smith-normal-form, structure-theorem-invariant-factor-form]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2023 절의 Section II: Rings, Modules, and Linear Algebra 소절: Problem 6, source/main.ptx:23520–23551"
    checked: original
    note: "출처의 문제는 n × n 정수 행렬 A 가 제시하는 아벨군 M = ℤⁿ/N(N 은 v ↦ Av 의 상)이 무한군인 것은 정확히 det(A) = 0 일 때임을 보이라고 한다(23523–23525). 이 항목의 (3)의 앞 절반이다. 출처의 풀이는 스미스 표준형으로 M 을 ℤ/s_{1,1} ⊕ ⋯ ⊕ ℤ/s_{n,n} 과 동형으로 쓰고, 대각성분이 모두 0 이 아니면 그 원소의 개수가 s_{1,1}⋯s_{n,n} 이라고 적으며(23537–23542), 행·열 연산이 행렬식을 부호를 빼고 지킨다('preserved (up to sign)', 23543)는 것으로 det(S) = 0 과 det(A) = 0 을 잇는다(23543–23546). 원소의 개수가 |det A| 와 같다는 결론은 풀이에 적혀 있지 않다. 출처의 유리 표준형 부분의 예 'Once More to Back to $\\Mat_{2\\times 2}(\\Q)$'(ex-once-more-to-back-to-mat_2times-2q)와 'Finding IFs and RCF'(exe-finding-ifs-and-rcf)는 다항식 행렬 xI − A 의 스미스 표준형의 대각성분의 곱이 det(xI − A) 라는 것을 계산에 쓴다(18088, 18118). (3)의 증명이 정수 행렬에서 쓰는 d′_1 ⋯ d′_n = |det A| 와 같은 관계이다."
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 Module Presentations 소절: '$\\Z$-Module Presentation'(exe-z-module-presentation), source/main.ptx:16467–16595; Classifications 절의 Invariant Factors 소절: 'Module Presented in Smith Normal Form'(lem-snf-pres), 17374–17381; Smith Normal Form 절의 Stating and Finding the Smith Normal Form of a Matrix 소절: 'Finding SNF'(ex-finding-snf), 17135–17145"
    checked: original
    note: "출처의 예는 4 × 3 정수 행렬이 제시하는 ℤ-가군을 행 연산과 생성원의 바꿈으로 ℤ ⊕ ℤ/2 와 동형이라고 결론짓는다(16583). 행이 열보다 많은 행렬이므로 (2)의 경우이고, 자유 계수 1 과 불변 인자 2 는 (1)로 읽은 것과 같다. 출처의 중간 계산에는 원문과 다시 계산한 값이 어긋나는 곳이 있다. 둘째 관계식의 '−14 m_2 − 16 m_2' 의 첫 항은 m_1 의 계수여야 하고(16507), 두 번째 화살표 뒤 행렬의 셋째·넷째 행은 행 연산을 계산하면 (1, 0, 11), (0, 1, 2) 인데 출처는 (1, 0, 13), (0, 1, 0) 으로 적는다(16520. 이 두 행은 바로 뒤에서 버려져 결론에는 영향이 없다). 'subtract twice row 1 from row 2' 라는 설명(16560)대로라면 행렬은 E_{2,1}(−2) 이고 결과는 [−24; 2] 인데, 출처는 그것을 E_{1,2}(−2)B 로 적는다(16555. E_{1,2}(−2)B 를 계산하면 [68; −46] 이다). 'subtracting 12 row 2 from row 1' 은 [−24; 2] 에서 −24 − 24 = −48 을 주므로, 결과 [0; 2] 를 얻는 연산은 첫 행에 둘째 행의 12 배를 더하는 E_{1,2}(12) 이다(16561–16566. 행렬 표기 E_{1,2}(12)C = [0; 2] 는 맞다). (1)은 Lemma 'Module Presented in Smith Normal Form'(17374–17381)이 m ≥ n 이고 대각 밖이 0 인 m × n 행렬이 제시하는 가군을 R^{m−n} ⊕ R/(a_{11}) ⊕ ⋯ ⊕ R/(a_{nn}) 으로 읽는 것을 R = ℤ 에 쓴 것과 같다. 예시 '원소가 27개인 여핵'에서 행·열 연산으로 스미스 표준형을 구해 여핵을 읽는 것은 예 'Finding SNF'(17135–17145)가 3 × 4 정수 행렬의 스미스 표준형에서 제시된 가군이 ℤ/6 과 동형이라고 결론짓는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$m$, $n$이 자연수이고 $A \in M_{m \times n}(\mathbb{Z})$라 하자. 행렬과 $\mathbb{Z}^m$, $k$번째 열 $\mathbf{a}_k$는 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이고, 여핵 $\operatorname{Coker} A = \mathbb{Z}^m / K_A$와 $K_A = \operatorname{span}_{\mathbb{Z}}(\mathbf{a}_1, \dots, \mathbf{a}_n)$, 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. [[quotient-module|몫가군]]의 (7)의 (ii)와 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (iii)에 의해 $\operatorname{Coker} A$는 덧셈군 $\mathbb{Z}^m$을 그 부분군 $\langle \{\mathbf{a}_1, \dots, \mathbf{a}_n\} \rangle$으로 나눈 몫군이다. 스미스 표준형과 그 영이 아닌 대각성분은 [[smith-normal-form|스미스 표준형의 존재]]의 것이다. 유한생성 아벨군, $\mathcal{Z}(d; r)$, 불변 인자의 열과 자유 계수는 [[finitely-generated-abelian-group|유한생성 아벨군]]과 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 것이고, 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 행렬식 $\det$는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 것이다.

1. (스미스 표준형에서 읽기) $S$가 $A$의 스미스 표준형이고 그 영이 아닌 대각성분 $d'_1, \dots, d'_t$가 모두 양수라 하자(이런 $S$는 스미스 표준형의 존재의 (5)에 의해 있다). 그러면 $0 \le p \le t$인 정수 $p$로서 $d'_1 = \cdots = d'_p = 1$이고 $d'_{p+1}, \dots, d'_t$가 모두 $2$ 이상인 것이 정확히 하나 있다. $s = t - p$, $r = m - t$, $1 \le i \le s$에서 $d_i = d'_{p+i}$로 두면 다음이 성립한다.
   - (i) $\operatorname{Coker} A$는 유한생성 아벨군이고, 군으로 $\operatorname{Coker} A \cong \mathcal{Z}(d; r)$이다. 곧 $\operatorname{Coker} A$는 $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$와 $r$개의 $\mathbb{Z}$의 직곱과 동형이다.
   - (ii) $d_1, \dots, d_s$는 $\operatorname{Coker} A$의 불변 인자의 열(모든 항이 $2$ 이상인 것)이고, $r = m - t$는 $\operatorname{Coker} A$의 자유 계수이다.
   - (iii) $\operatorname{Coker} A$가 유한군인 것은 정확히 $t = m$일 때이고, 그때 $|\operatorname{Coker} A| = d_1 \cdots d_s = d'_1 \cdots d'_m$이다.
2. (행이 열보다 많은 행렬) $m > n$이면 $\operatorname{Coker} A$는 유한군이 아니고, 그 자유 계수는 $m - n$ 이상이다.
3. (정사각 행렬) $m = n$이라 하자. $\operatorname{Coker} A$가 유한군인 것은 정확히 $\det A \ne 0$일 때이고, 그때 $|\operatorname{Coker} A| = |\det A|$이다.
4. (생성원과 관계로 주어진 군) $(G, +)$가 아벨군이고, $G$의 원소의 열 $y_1, \dots, y_m$이 $\langle \{y_1, \dots, y_m\} \rangle = G$와
   $$
   \Bigl\{c \in \mathbb{Z}^m : \sum_{j=1}^{m} c_j y_j = 0\Bigr\} = K_A
   $$
   를 만족한다고 하자. 그러면 군으로 $G \cong \operatorname{Coker} A$이다. 따라서 (1)–(3)이 $G$에 대해서도 성립한다(유한군인지, 원소의 개수, 불변 인자의 열, 자유 계수).
:::

:::english
Let $m$, $n$ be natural numbers and $A \in M_{m \times n}(\mathbb{Z})$. Matrices, $\mathbb{Z}^m$ and the $k$-th column $\mathbf{a}_k$ are as in the entry on matrices over a commutative ring, and the cokernel $\operatorname{Coker} A = \mathbb{Z}^m / K_A$ with $K_A = \operatorname{span}_{\mathbb{Z}}(\mathbf{a}_1, \dots, \mathbf{a}_n)$ and presentations are as in the entry on the cokernel of a matrix. By (7)(ii) of the entry on quotient modules and (5)(iii) of the entry on generated submodules, $\operatorname{Coker} A$ is the quotient of the additive group $\mathbb{Z}^m$ by its subgroup $\langle \{\mathbf{a}_1, \dots, \mathbf{a}_n\} \rangle$. The Smith normal form and its nonzero diagonal entries are those of the entry on the existence of the Smith normal form. Finitely generated abelian groups, $\mathcal{Z}(d; r)$, the sequence of invariant factors and the free rank are those of the entries on finitely generated abelian groups and on the fundamental theorem of finitely generated abelian groups; isomorphism and $\cong$ are those of the entry on isomorphisms of groups. The determinant $\det$ is that of the entry on the determinant over a commutative ring.

1. (Reading off the Smith normal form) Let $S$ be a Smith normal form of $A$ whose nonzero diagonal entries $d'_1, \dots, d'_t$ are all positive (such an $S$ exists by (5) of the entry on the existence of the Smith normal form). Then there is exactly one integer $p$ with $0 \le p \le t$ such that $d'_1 = \cdots = d'_p = 1$ and $d'_{p+1}, \dots, d'_t$ are all $\ge 2$. Put $s = t - p$, $r = m - t$ and $d_i = d'_{p+i}$ for $1 \le i \le s$. Then:
   - (i) $\operatorname{Coker} A$ is a finitely generated abelian group and $\operatorname{Coker} A \cong \mathcal{Z}(d; r)$ as groups; that is, $\operatorname{Coker} A$ is isomorphic to the direct product of $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$ and $r$ copies of $\mathbb{Z}$.
   - (ii) $d_1, \dots, d_s$ is the sequence of invariant factors of $\operatorname{Coker} A$ (the one with all terms $\ge 2$), and $r = m - t$ is the free rank of $\operatorname{Coker} A$.
   - (iii) $\operatorname{Coker} A$ is finite exactly when $t = m$, and then $|\operatorname{Coker} A| = d_1 \cdots d_s = d'_1 \cdots d'_m$.
2. (More rows than columns) If $m > n$, then $\operatorname{Coker} A$ is not finite, and its free rank is at least $m - n$.
3. (Square matrices) Let $m = n$. Then $\operatorname{Coker} A$ is finite exactly when $\det A \ne 0$, and in that case $|\operatorname{Coker} A| = |\det A|$.
4. (Groups given by generators and relations) Let $(G, +)$ be an abelian group and let a sequence $y_1, \dots, y_m$ of elements of $G$ satisfy $\langle \{y_1, \dots, y_m\} \rangle = G$ and
   $$
   \Bigl\{c \in \mathbb{Z}^m : \sum_{j=1}^{m} c_j y_j = 0\Bigr\} = K_A.
   $$
   Then $G \cong \operatorname{Coker} A$ as groups. Hence (1)–(3) hold for $G$ as well (finiteness, the number of elements, the sequence of invariant factors and the free rank).
:::

## 직관

정수 행렬 $A$는 "생성원 $m$개와, 열마다 하나씩인 관계 $n$개"를 적은 표입니다. $k$번째 열 $(a_{1,k}, \dots, a_{m,k})$은 관계 $a_{1,k}y_1 + \cdots + a_{m,k}y_m = 0$을 뜻합니다. (4)가 말하는 것은 그런 관계 말고는 아무 관계도 없는 군이 바로 $\operatorname{Coker} A$라는 것입니다.

스미스 표준형은 생성원과 관계를 잘 바꿔 관계를 "$d'_i$ 곱하면 $0$" 꼴로 서로 떼어 놓은 것입니다. $d'_i = 1$인 관계는 그 생성원을 $0$으로 만들어 지워 버리고, $d'_i \ge 2$인 관계는 $\mathbb{Z}_{d'_i}$ 하나를 남기며, 관계가 하나도 걸리지 않은 생성원 $m - t$개는 $\mathbb{Z}$로 남습니다. 관계가 생성원보다 적으면($n < m$) 관계가 걸리지 않는 생성원이 반드시 남으므로 무한군입니다.

정사각 행렬에서는 관계를 바꾸는 행·열 연산이 행렬식을 부호까지만 바꾸므로, 대각성분의 곱인 원소의 개수가 $|\det A|$와 같습니다. 다만 행렬식이 같아도 여핵이 동형이 아닐 수 있습니다(아래 반례).

## 증명

:::proof
**(1)의 증명.** $\mathbb{Z}$-가군 $\operatorname{Coker} A$는 항등사상으로 자기 자신과 동형이므로, $A$는 $\operatorname{Coker} A$의 제시이다. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $\mathbb{Z}$는 유클리드 정역이다. [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)에 의해 $0 \le p \le t$인 정수 $p$로서 $d'_1, \dots, d'_p$는 가역원이고 $d'_{p+1}, \dots, d'_t$는 가역원이 아닌 것이 정확히 하나 있고, $S$의 영이 아닌 대각성분이 모두 양수이므로 같은 (4)에 의해 앞의 것들은 모두 $1$, 뒤의 것들은 모두 $2$ 이상이다. 양수 가운데 $\mathbb{Z}$의 가역원은 $1$뿐이므로, $d'_1 = \cdots = d'_p = 1$이고 $d'_{p+1}, \dots, d'_t \ge 2$인 $p$는 이 $p$ 하나뿐이다.

[[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 (1)을 $M = \operatorname{Coker} A$에 쓰면, 이 $p$와 $s = t - p$, $r = m - t$, $d_i = d'_{p+i}$에 대하여 $d_1, \dots, d_s$와 $r$는 구조 정리의 조건을 만족하고 $\mathbb{Z}$-가군으로 $\operatorname{Coker} A \cong \mathcal{Z}(d; r)$이다. [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 이것은 군의 동형이다.

(i) [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (1)에 의해 $e_1 + K_A, \dots, e_m + K_A$는 $\mathbb{Z}$-가군 $\operatorname{Coker} A$를 생성하므로, [[finitely-generated-abelian-group|유한생성 아벨군]]의 (1)의 (ii)에 의해 $\operatorname{Coker} A$는 유한생성 아벨군이다. 군의 동형은 위에서 얻었고, 직곱으로 읽는 것은 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (1)이다.

(ii) 구조 정리의 조건에 의해 $1 \le i < s$이면 $d_i \mid d_{i+1}$이고, 위에서 본 것처럼 모든 $d_i$는 $2$ 이상이다. 그래서 $s$, $r$, $d_1, \dots, d_s$는 유한생성 아벨군의 기본정리의 (3)의 (i), (ii)를 만족하고, 같은 (3)에 의해 $d_1, \dots, d_s$는 모든 항이 $2$ 이상인 $\operatorname{Coker} A$의 불변 인자의 열이며 $r$는 자유 계수이다.

(iii) 유한생성 아벨군의 기본정리의 (5)에 의해 $\operatorname{Coker} A$가 유한군인 것은 정확히 $r = 0$, 곧 $t = m$일 때이고, 그때 $|\operatorname{Coker} A| = d_1 \cdots d_s$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (3)에 의해 $d'_1 \cdots d'_m = (d'_1 \cdots d'_p)(d'_{p+1} \cdots d'_m)$이고, 앞의 곱은 모든 항이 $1$인 길이 $p$인 열의 곱이므로 같은 항목의 (6)의 (v)에 의해 $1^p = 1$이다. $t = m$이면 $d'_{p+1}, \dots, d'_m$은 $d_1, \dots, d_s$이므로 $d'_1 \cdots d'_m = d_1 \cdots d_s$이다.

**(2)의 증명.** 스미스 표준형의 정의에 의해 $t \le n$이므로 (1)의 $r = m - t \ge m - n \ge 1$이다. (1)의 (ii)에 의해 자유 계수는 $m - n$ 이상이고, (1)의 (iii)에 의해 $t \ne m$이므로 $\operatorname{Coker} A$는 유한군이 아니다.

**(3)의 증명.** $S$를 (1)의 것이라 하자. $S$는 $A$와 동치이므로 [[equivalent-matrices|동치인 행렬]]의 (6)에 의해 $\det S = \det A$이거나 $\det S = -\det A$이다. $S$는 대각성분이 차례로 $s_{1,1}, \dots, s_{n,n}$인 대각행렬이고, 스미스 표준형의 정의에 의해 $i \le t$이면 $s_{i,i} = d'_i$, $t < i \le n$이면 $s_{i,i} = 0$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det S = s_{1,1} \cdots s_{n,n}$이다.

$t = n$이면 $\det S = d'_1 \cdots d'_n$은 양수의 곱이므로 양수이다(가환환의 유한 곱의 (2)로 $n$에 대한 귀납). 그래서 $\det A = \pm \det S \ne 0$이고 $|\det A| = \det S = d'_1 \cdots d'_n$이다. (1)의 (iii)에 의해 $\operatorname{Coker} A$는 유한군이고 $|\operatorname{Coker} A| = d'_1 \cdots d'_n = |\det A|$이다.

$t < n$이면 $s_{n,n} = 0$이므로 가환환의 유한 곱의 (7)에 의해 $\det S = 0$이고, 따라서 $\det A = 0$이다. (1)의 (iii)에 의해 $t \ne n = m$이므로 $\operatorname{Coker} A$는 유한군이 아니다.

두 경우를 합치면 $\operatorname{Coker} A$가 유한군인 것은 정확히 $t = n$일 때이고, 그것은 정확히 $\det A \ne 0$일 때이다.

**(4)의 증명.** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $G$를 $\mathbb{Z}$-가군으로 본다. 유한생성 아벨군의 (1)의 (ii)에 의해 열 $y_1, \dots, y_m$은 $\mathbb{Z}$-가군 $G$를 생성한다. 행렬의 여핵과 제시의 (3)에 의해 $A$는 $G$의 제시이고, 같은 (3)의 $g : \operatorname{Coker} A \to G$는 동형사상이다. 가군 준동형의 (7)의 (i)에 의해 $g$는 군의 동형사상이다. $G$의 유한성, 원소의 개수는 전단사 $g$로 옮겨지고([[finite-set|유한집합]]의 (F3), (F4)), 불변 인자의 열과 자유 계수는 유한생성 아벨군의 기본정리의 (3)에 의해 동형인 두 군에서 같다(한쪽에서 (3)의 (i), (ii)를 만족하는 $s$, $r$, $d$는 [[group-isomorphism|군의 동형]]을 이어 다른 쪽에서도 만족한다).
:::

## 예시와 반례

:::example[원소가 27개인 여핵]
$$
A = \begin{pmatrix} 3 & 6 \\ 6 & 3 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})
$$
라 합시다. 둘째 행을 (첫째 행의 $2$배) $-$ (둘째 행)으로 바꾸면 $\begin{pmatrix} 3 & 6 \\ 0 & 9 \end{pmatrix}$이고, 둘째 열에서 첫째 열의 $2$배를 빼면 $\operatorname{diag}(3, 9)$입니다. 곧
$$
\begin{aligned}
P &= \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}, \\
Q &= \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}, \\
PAQ &= \operatorname{diag}(3, 9)
\end{aligned}
$$
이고, $\det P = -1$, $\det Q = 1$이므로 $P$, $Q$는 가역입니다([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (8)). $3 \mid 9$이므로 $\operatorname{diag}(3, 9)$는 영이 아닌 대각성분이 양수인 $A$의 스미스 표준형입니다. (1)에서 $t = 2 = m$, $p = 0$이므로
$$
\operatorname{Coker} A \cong \mathbb{Z}_3 \times \mathbb{Z}_9
$$
이고 불변 인자의 열은 $3, 9$, 원소는 $27$개입니다. 실제로 $\det A = 9 - 36 = -27$이므로 (3)과 맞습니다. (4)로 말하면, 원소 $x$, $y$로 생성되고 관계가 정확히 $3x + 6y = 0$과 $6x + 3y = 0$으로 생성되는 아벨군은 $\mathbb{Z}_3 \times \mathbb{Z}_9$와 동형입니다.
:::

:::example[행렬식이 0 인 정사각 행렬의 여핵]
$$
A = \begin{pmatrix} 2 & 4 \\ 4 & 8 \end{pmatrix}
$$
이면 $\det A = 16 - 16 = 0$입니다. 둘째 행에서 첫째 행의 $2$배를 빼고, 둘째 열에서 첫째 열의 $2$배를 빼면 $\operatorname{diag}(2, 0)$이 됩니다(쓴 두 행렬 $\begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}$, $\begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}$은 행렬식이 $1$입니다). 그래서 $t = 1$, $p = 0$이고 (1)에 의해 $\operatorname{Coker} A \cong \mathbb{Z}_2 \times \mathbb{Z}$입니다. 자유 계수가 $m - t = 1$이므로 유한군이 아니고, (3)과 맞습니다.
:::

:::counterexample[행렬식이 같아도 여핵은 다를 수 있다]
$$
A = \begin{pmatrix} 4 & 2 \\ 2 & 5 \end{pmatrix}, \quad B = \begin{pmatrix} 4 & 0 \\ 0 & 4 \end{pmatrix}
$$
은 모두 행렬식이 $16$이므로 (3)에 의해 두 여핵은 모두 원소가 $16$개입니다. 그런데
$$
\begin{aligned}
P &= \begin{pmatrix} -2 & 1 \\ 5 & -2 \end{pmatrix}, \\
Q &= \begin{pmatrix} 0 & 1 \\ 1 & 6 \end{pmatrix}, \\
PAQ &= \operatorname{diag}(1, 16)
\end{aligned}
$$
이고 $\det P = \det Q = -1$이므로, $\operatorname{diag}(1, 16)$은 $A$의 스미스 표준형입니다. (1)에서 $t = 2$, $p = 1$이므로 $\operatorname{Coker} A \cong \mathbb{Z}_{16}$이고 불변 인자의 열은 $16$ 하나입니다. 한편 $B = \operatorname{diag}(4, 4)$는 그 자체로 스미스 표준형이므로 $\operatorname{Coker} B \cong \mathbb{Z}_4 \times \mathbb{Z}_4$이고 불변 인자의 열은 $4, 4$입니다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)의 유일성에 의해 두 여핵은 동형이 아닙니다. 두 여핵의 원소의 개수는 $|\det|$로 같지만 군은 다릅니다.
:::

## 확인 질문

:::check[3 × 2 정수 행렬의 여핵이 유한군일 수 있는가?]
아니요. $m = 3 > 2 = n$이므로 (2)에 의해 여핵은 유한군이 아니고 자유 계수가 $1$ 이상입니다. 관계가 둘뿐이면 생성원 셋 가운데 하나는 관계에 묶이지 않고 남는다고 생각할 수 있습니다.
:::

:::check[정사각 정수 행렬 A 의 행렬식이 1 이나 −1 이면 Coker A 는 무엇인가?]
(3)에 의해 $\operatorname{Coker} A$는 원소가 $|\det A| = 1$개인 군, 곧 $\{0\}$뿐인 군입니다. 예컨대 $\begin{pmatrix} 1 & 2 \\ 3 & 5 \end{pmatrix}$의 행렬식은 $-1$이므로, 원소 $x$, $y$로 생성되고 관계가 정확히 $x + 3y = 0$과 $2x + 5y = 0$으로 생성되는 아벨군은 원소가 하나입니다. 실제로 둘째 관계에서 첫째의 $2$배를 빼면 $-y = 0$이고, 그러면 $x = -3y = 0$입니다.
:::
