---
title: 스미스 표준형의 유일성
title_en: Uniqueness of the Smith Normal Form
aliases: [스미스 표준형은 유일하다, 스미스 표준형의 대각성분, 행렬의 동치 판정, uniqueness of Smith normal form, Smith normal form is unique up to associates]
kind: theorem
field: linear-algebra
msc: ["15A21", "13F07"]
level: undergrad
summary: 유클리드 정역 위의 행렬의 스미스 표준형에서 영이 아닌 대각성분의 개수 r 와 앞에서부터 k 개의 대각성분의 곱이 소행렬식 아이디얼로 정해진다는 것을 증명한다. 그래서 같은 행렬의 두 스미스 표준형은 대각성분의 개수가 같고 대각성분이 차례로 연관원이며, 정수 위에서 양수로, 체 위의 다항식환에서 모닉으로 맞춘 스미스 표준형은 하나뿐이다. 두 행렬이 동치인 것은 소행렬식 아이디얼이 모두 같을 때, 곧 스미스 표준형의 영이 아닌 대각성분의 개수가 같고 대각성분이 차례로 연관원일 때이다.
requires: [function, well-ordering-principle, mathematical-induction, ring, field, integral-domain, euclidean-domain, polynomial-ring, principal-ideal-domain, divisibility-in-integral-domains, ideal, finite-products-in-a-commutative-ring, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, equivalent-matrices, smith-normal-form, minors-of-a-matrix, minor-ideals-are-invariant]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Smith Normal Form 절의 Proof and Uniqueness of Smith Normal Form 소절, Smith Normal Form is Unique(thm-smith-normal-form-is-unique), source/main.ptx:17304–17324; 같은 소절의 remark, source/main.ptx:17326–17331; Stating and Finding the Smith Normal Form of a Matrix 소절의 Smith Normal Form(thm-snf) 증명 가운데 유일성 부분, source/main.ptx:17078–17096; Rational Canonical Form 절의 Rational Heads Prevail 소절, Finding IFs and RCF(exe-finding-ifs-and-rcf)의 마지막 문단, source/main.ptx:18118–18124; The Cayley-Hamilton Theorem 절, Cayley-Hamilton Theorem(thm-cayley-hamilton), source/main.ptx:18246–18299; Finitely Presented Modules 절의 Module Presentations 소절, remark, source/main.ptx:16736–16741; Qualifying Exams 부록의 June 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, source/main.ptx:23520–23554"
    checked: original
    note: "출처 thm-smith-normal-form-is-unique(17304–17324)는 R 이 주 아이디얼 정역이고 대각성분이 d_1 | d_2 | ⋯ 인 대각행렬 S 를 A 에서 기본 연산을 차례로 해서 얻었다고 가정하고, k × k 소행렬식의 gcd 를 gcd_k 로 써서 d_1 = gcd_1(A), d_k = gcd_k(A)/gcd_{k−1}(A) 이므로 스미스 표준형이 연관원의 차이를 빼고 하나뿐이라고 진술한다. 진술의 'elementary column and column operations'(17308)는 'row and column' 의 오식이다. 그 증명(17317–17321)은 gcd_k(A) = gcd_k(S) 의 근거로 lem-gcd-of-a-matrix-in-pid 를 드는데(17318), 그 보조정리(17172–17221)는 성분 전체의 gcd 만, 곧 k = 1 인 경우만 다룬다. k × k 소행렬식을 다루는 것은 lem-ideals-generated-by-minors(17296–17302)이고 thm-snf 의 증명은 그것을 인용한다(17080). 증명은 대각행렬 S 의 영이 아닌 소행렬식이 행 번호와 열 번호가 같은 것뿐이라고 S 가 대각행렬이라는 것을 들어 적고(17319), 그 문장에서 열 번호의 범위를 ≤ m 으로, 다음 문장(17320)에서 ≤ n 으로 적는다. gcd_k 는 이 정리 안에서 정의되지 않고 thm-snf 의 증명(17079)에서 정의된다. thm-snf 의 증명의 유일성 부분(17078–17096)은 같은 계산으로 영이 아닌 i × i 소행렬식이 있는 가장 큰 i 가 영이 아닌 대각성분의 개수라는 것(17090)과 g_i = gcd_i(A)/gcd_{i−1}(A)(17092)를 적는다. 이 항목의 (1)은 이것들을 소행렬식 아이디얼로 말한 것이고, 부분행렬에 영인 행이나 영인 열이 생긴다는 것으로 영이 되는 소행렬식을 증명한다. 출처는 기본 연산으로 얻은 S 만 다루고, 이 항목은 A 와 동치인 모든 스미스 표준형을 다룬다(유클리드 정역에서 둘은 invertible-matrix-over-euclidean-domain-is-product-of-elementary (4)로 같다). 출처의 remark(17326–17331)는 gcd_k(A) 를 모두 계산해 스미스 표준형을 구하는 방법은 아주 특별한 경우가 아니면 실용적이지 않다고 적는다. (4)는 출처 17311 의 'unique up to associates' 에서 연관원을 정수에서는 양수로, 체 위의 다항식환에서는 모닉으로 고른 것이다. (3)의 (ㄱ) ⇒ (ㄴ)은 lem-ideals-generated-by-minors 의 따름이고, Finitely Presented Modules 절의 Module Presentations 소절에서 lem-diagonal-presentation 앞의 remark(16736–16741 가운데 16738)는 동치인 두 행렬 A, B 에 대하여 coker(T_A) ≅ coker(T_B) 라고 적는다. (5)는 exe-finding-ifs-and-rcf 의 마지막 문단(18118–18124)이 xI_3 − A 의 스미스 표준형의 대각성분에 대해 d_1d_2d_3 = det(xI_3 − A) 를 쓰는 것, The Cayley-Hamilton Theorem 절의 Cayley-Hamilton Theorem(thm-cayley-hamilton) 증명(18279–18298)이 xI_n − A 의 스미스 표준형의 대각성분의 곱이 det(xI_n − A) 이고 처음에는 연관원이라는 것만 나오지만 둘 다 모닉이므로 같다고 적는 것(18281–18282)과 같은 사실이다. Qualifying Exams 부록의 June 2023 절, Section II 의 Problem 6(23520–23554)의 풀이도 기본 연산이 행렬식을 부호만큼 바꾼다는 것으로 det A = 0 과 스미스 표준형의 대각성분에 0 이 있는 것을 잇는다. exe-finding-ifs-and-rcf 의 마지막 문단(18118–18124)은 d_1d_2 가 2 × 2 소행렬식의 gcd 라는 것을 써서 대각성분을 다시 구하며, 예시 '정수 위의 2 × 3 행렬을 소행렬식으로' 와 '실계수 다항식 위의 2 × 2 행렬' 은 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. $M_{m \times n}(D)$와 성분은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것, 동치는 [[equivalent-matrices|동치인 행렬]]의 것이다. 스미스 표준형, $A$의 스미스 표준형, 영이 아닌 대각성분은 [[smith-normal-form|스미스 표준형의 존재]]의 것이고, 소행렬식 아이디얼 $\mathfrak{d}_k(A)$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다. 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것, 주 아이디얼 $cD$는 [[ideal|아이디얼]]의 것, 유한 곱 $d_1 d_2 \cdots d_k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 아래에서 $m$, $n$은 자연수이고, $A, B \in M_{m \times n}(D)$이며, $S$는 영이 아닌 대각성분이 $d_1, \dots, d_r$인 $A$의 스미스 표준형, $S'$은 영이 아닌 대각성분이 $d'_1, \dots, d'_{r'}$인 $B$의 스미스 표준형이다.

1. (소행렬식 아이디얼) 자연수 $k$에 대하여, $k \le r$이면 $\mathfrak{d}_k(A) = (d_1 d_2 \cdots d_k)D$이고 $k > r$이면 $\mathfrak{d}_k(A) = \{0\}$이다. 따라서 $\mathfrak{d}_k(A) \ne \{0\}$인 것은 정확히 $k \le r$일 때이다.
2. (유일성) 모든 자연수 $k$에서 $\mathfrak{d}_k(A) = \mathfrak{d}_k(B)$이면 $r = r'$이고, $1 \le i \le r$인 모든 $i$에서 $d_i$와 $d'_i$는 연관원이다. 특히 $S$와 $S'$이 둘 다 $A$의 스미스 표준형이면 그렇다.
3. (동치 판정) 다음 세 조건은 서로 동치이다.
   - (ㄱ) $A$와 $B$는 동치이다.
   - (ㄴ) 모든 자연수 $k$에서 $\mathfrak{d}_k(A) = \mathfrak{d}_k(B)$이다.
   - (ㄷ) $r = r'$이고, $1 \le i \le r$인 모든 $i$에서 $d_i$와 $d'_i$는 연관원이다.
4. (맞춘 꼴은 하나) $A \in M_{m \times n}(\mathbb{Z})$이면 영이 아닌 대각성분이 모두 양수인 $A$의 스미스 표준형은 정확히 하나 있다. $F$가 [[field|체]]이고 $A \in M_{m \times n}(F[X])$이면 영이 아닌 대각성분이 모두 모닉 다항식인 $A$의 스미스 표준형은 정확히 하나 있다. $A \in M_{m \times n}(F)$이면 영이 아닌 대각성분이 모두 $1$인 $A$의 스미스 표준형은 정확히 하나 있다.
5. (정사각행렬) $m = n$이면 $\det A = 0$인 것은 정확히 $r < n$일 때이다. $r = n$이면 $\det A$와 $d_1 d_2 \cdots d_n$은 연관원이다.
:::

:::english
Let $D$ be a Euclidean domain. $M_{m \times n}(D)$ and entries are as in the entry on matrices over a ring, the determinant $\det$ is as in the entry on determinants over a commutative ring, and equivalence is as in the entry on equivalent matrices. Smith normal form, a Smith normal form of $A$, and nonzero diagonal entries are as in the entry on the existence of the Smith normal form, and the ideal of minors $\mathfrak{d}_k(A)$ is as in the entry on minors and ideals of minors. Associates are as in the entry on divisibility and irreducible elements in integral domains, the principal ideal $cD$ is as in the entry on ideals, and the finite product $d_1 d_2 \cdots d_k$ is as in the entry on finite products and powers in a commutative ring. Below, $m$, $n$ are natural numbers, $A, B \in M_{m \times n}(D)$, $S$ is a Smith normal form of $A$ with nonzero diagonal entries $d_1, \dots, d_r$, and $S'$ is a Smith normal form of $B$ with nonzero diagonal entries $d'_1, \dots, d'_{r'}$.

1. (Ideals of minors) For a natural number $k$, $\mathfrak{d}_k(A) = (d_1 d_2 \cdots d_k)D$ if $k \le r$, and $\mathfrak{d}_k(A) = \{0\}$ if $k > r$. Hence $\mathfrak{d}_k(A) \ne \{0\}$ exactly when $k \le r$.
2. (Uniqueness) If $\mathfrak{d}_k(A) = \mathfrak{d}_k(B)$ for every natural number $k$, then $r = r'$ and $d_i$ and $d'_i$ are associates for every $i$ with $1 \le i \le r$. In particular, this holds when $S$ and $S'$ are both Smith normal forms of $A$.
3. (Criterion for equivalence) The following three conditions are equivalent.
   - (a) $A$ and $B$ are equivalent.
   - (b) $\mathfrak{d}_k(A) = \mathfrak{d}_k(B)$ for every natural number $k$.
   - (c) $r = r'$, and $d_i$ and $d'_i$ are associates for every $i$ with $1 \le i \le r$.
4. (The normalized form is unique) If $A \in M_{m \times n}(\mathbb{Z})$, there is exactly one Smith normal form of $A$ whose nonzero diagonal entries are all positive. If $F$ is a field and $A \in M_{m \times n}(F[X])$, there is exactly one Smith normal form of $A$ whose nonzero diagonal entries are all monic polynomials. If $A \in M_{m \times n}(F)$, there is exactly one Smith normal form of $A$ whose nonzero diagonal entries are all $1$.
5. (Square matrices) If $m = n$, then $\det A = 0$ exactly when $r < n$. If $r = n$, then $\det A$ and $d_1 d_2 \cdots d_n$ are associates.
:::

## 직관

[[smith-normal-form|스미스 표준형의 존재]]의 증명은 연산을 고르는 방법이 여러 가지입니다. 어느 성분을 먼저 왼쪽 위로 옮기는지, 나눗셈의 몫을 어떻게 잡는지에 따라 중간 행렬이 달라집니다. 그런데도 마지막에 나오는 대각성분은 가역원 배의 차이를 빼면 늘 같습니다. 서로 다른 길로 산을 올라도 정상의 높이는 같은 것과 비슷합니다. 높이를 길과 상관없이 정해 주는 것이 소행렬식 아이디얼입니다. 비유와 다른 점은 "높이"가 수 하나가 아니라 $\mathfrak{d}_1(A) \supseteq \mathfrak{d}_2(A) \supseteq \cdots$의 아이디얼의 열이라는 것입니다.

스미스 표준형 $S$의 소행렬식은 고른 행과 고른 열이 같을 때만 $0$이 아닐 수 있습니다. 어긋나면 부분행렬에 영인 행이나 영인 열이 생기기 때문입니다. 행과 열을 같게 고르면 부분행렬은 대각행렬이고, 그 행렬식은 고른 자리의 대각성분의 곱입니다. $k \le r$이면 대각성분이 차례로 나누어지므로 이런 곱은 모두 처음 $k$개의 곱 $d_1 \cdots d_k$의 배수이고, $d_1 \cdots d_k$ 자신도 그 하나입니다. 그래서 $\mathfrak{d}_k(S) = (d_1 \cdots d_k)D$입니다. $k > r$이면 이런 곱에는 $0$인 대각성분이 들어가므로 모두 $0$입니다. [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]에 의해 이 아이디얼은 $A$의 것과 같으므로, $d_1 \cdots d_k$는 연관원의 차이를 빼고 $A$로 정해집니다. 앞의 $k - 1$개의 곱을 소거하면 $d_k$가 정해집니다.

정수 위에서는 연관원이 $\pm$의 차이뿐이므로 양수로 맞추면 하나로 정해지고, 체 위의 다항식환에서는 모닉으로 맞추면 하나로 정해집니다. 체 위에서는 영이 아닌 원소가 모두 가역원이므로 대각성분을 모두 $1$로 맞출 수 있고, 남는 정보는 $1$의 개수 $r$뿐입니다.

## 증명

:::idea
스미스 표준형의 소행렬식 아이디얼을 직접 계산하면 $(d_1 \cdots d_k)D$이고, 소행렬식 아이디얼은 동치에서 바뀌지 않으므로 $A$의 것도 그렇다. 앞의 $k - 1$개의 곱을 소거하면 $d_k$가 연관원의 차이를 빼고 정해진다.
:::

:::hint
$s \ne t$이면 $s(i) \ne t(i)$인 가장 작은 $i$를 잡는다. $s(i) < t(i)$이면 $S[s, t]$의 $i$번째 행이 영이고, $s(i) > t(i)$이면 $i$번째 열이 영이다.
:::

:::hint
$i \le s(i) \le r$이면 $d_i \mid d_{s(i)}$이다. 각 항이 나누어지면 곱도 나누어진다.
:::

:::proof
연관원, 나누어떨어짐, 주 아이디얼의 성질은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1), (2)를, 나누어떨어짐의 추이성은 [[polynomial-ring|다항식환]]의 (6)의 (ii)를 쓴다. [[integral-domain|정역]]에서 유한 곱이 $0$인 것은 어떤 항이 $0$일 때뿐이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (7)). 따라서 $d_1 \cdots d_k \ne 0$이다. 소행렬식과 소행렬식 아이디얼의 번호는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다.

**(1)의 증명.** $S$는 $A$와 동치이므로 [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (5)에 의해 모든 $k$에서 $\mathfrak{d}_k(A) = \mathfrak{d}_k(S)$이다. $\mathfrak{d}_k(S)$를 계산한다. 스미스 표준형의 정의에 의해 $r \le m$, $r \le n$이므로, $k > m$이거나 $k > n$이면 $k > r$이고 정의에 의해 $\mathfrak{d}_k(S) = \{0\}$이다. 이제 $k \le m$, $k \le n$이라 하고 순증가 함수 $s : \{1, \dots, k\} \to \{1, \dots, m\}$, $t : \{1, \dots, k\} \to \{1, \dots, n\}$를 잡는다. $S$의 $(p, q)$ 성분을 $\varsigma_{p,q}$로 쓰면, $p \ne q$이면 $\varsigma_{p,q} = 0$이다.

(가) *$s \ne t$이면 $\det S[s, t] = 0$이다.* $s(i) \ne t(i)$인 $i$ 전체의 집합은 공집합이 아니고 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $i$가 있다. $l < i$이면 $s(l) = t(l)$이다. $s(i) < t(i)$라 하자. $l < i$이면 $t(l) = s(l) < s(i)$이고, $l \ge i$이면 $t(l) \ge t(i) > s(i)$이므로, 모든 $l$에서 $t(l) \ne s(i)$이고 $S[s, t]$의 $i$번째 행의 성분 $\varsigma_{s(i), t(l)}$은 모두 $0$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (1)의 (i)에 의해 $\det S[s, t] = 0$이다. $s(i) > t(i)$라 하자. $p < i$이면 $s(p) = t(p) < t(i)$이고, $p \ge i$이면 $s(p) \ge s(i) > t(i)$이므로, $S[s, t]$의 $i$번째 열의 성분 $\varsigma_{s(p), t(i)}$는 모두 $0$이다. 그러면 $(S[s, t])^T$의 $i$번째 행의 성분이 모두 $0$이므로 $\det (S[s, t])^T = 0$이고, 동치인 행렬의 소행렬식 아이디얼의 (1)의 (ii)에 의해 $\det S[s, t] = \det (S[s, t])^T = 0$이다.

(나) *$s = t$인 경우.* $i \ne l$이면 소행렬식과 소행렬식 아이디얼의 (1)에 의해 $s(i) \ne s(l)$이므로 $S[s, s]$의 $(i, l)$ 성분 $\varsigma_{s(i), s(l)}$은 $0$이다. 따라서 $S[s, s]$는 대각성분이 $\varsigma_{s(1), s(1)}, \dots, \varsigma_{s(k), s(k)}$인 위삼각행렬이고, 가환환 위의 행렬식 함수의 (5)의 (ii)에 의해
$$\det S[s, s] = \varsigma_{s(1), s(1)} \cdots \varsigma_{s(k), s(k)}$$
이다. $s(k) > r$이면 마지막 항 $\varsigma_{s(k), s(k)}$가 $0$이므로 $\det S[s, s] = 0$이다. $s(k) \le r$이면 모든 $i$에서 $s(i) \le s(k) \le r$이므로 $\det S[s, s] = d_{s(1)} \cdots d_{s(k)}$이다.

(다) *$k > r$인 경우.* $s = t$이면 소행렬식과 소행렬식 아이디얼의 (1)에 의해 $s(k) \ge k > r$이므로 (나)에서 $\det S[s, s] = 0$이다. (가)와 함께 $S$의 $k$차 소행렬식은 모두 $0$이고, 그 항목의 (2)에 의해 $\mathfrak{d}_k(S) \subseteq \{0\}$, 곧 $\mathfrak{d}_k(S) = \{0\}$이다.

(라) *$k \le r$인 경우.* $c = d_1 \cdots d_k$로 두자. $1 \le i \le j \le r$이면 $d_i \mid d_j$이다. $j$에 대한 귀납법으로, $d_i \mid d_i$이고 $d_i \mid d_j$, $d_j \mid d_{j+1}$이면 추이성에 의해 $d_i \mid d_{j+1}$이기 때문이다. $s = t$이고 $s(k) \le r$이면, 모든 $i$에서 소행렬식과 소행렬식 아이디얼의 (1)에 의해 $i \le s(i) \le r$이므로 $d_{s(i)} = d_i e_i$인 $e_i \in D$가 있고, 가환환의 유한 곱과 거듭제곱의 (5)에 의해
$$\begin{aligned} d_{s(1)} \cdots d_{s(k)} &= (d_1 \cdots d_k)(e_1 \cdots e_k) \\ &\in cD \end{aligned}$$
이다. (가), (나)와 함께 $S$의 모든 $k$차 소행렬식이 $cD$에 속한다. 모든 $i$에서 $s(i) = t(i) = i$로 두면 $s$와 $t$는 순증가이고 $s(k) = k \le r$이므로 (나)에 의해 $c$ 자신이 $k$차 소행렬식이다. 그 항목의 (3)에 의해 $\mathfrak{d}_k(S) = cD$이다.

마지막으로 $k \le r$이면 $c \ne 0$이고 $c \in cD$이므로 $\mathfrak{d}_k(A) \ne \{0\}$이고, $k > r$이면 $\mathfrak{d}_k(A) = \{0\}$이다.

**(2)의 증명.** $r < r'$이라 하자. (1)을 $B$와 $S'$에 쓰면 $\mathfrak{d}_{r'}(B) \ne \{0\}$이지만, $r' > r$이므로 (1)에 의해 $\mathfrak{d}_{r'}(A) = \{0\}$이어서 가정에 어긋난다. 같은 방법으로 $r' < r$도 아니므로 $r = r'$이다.

$0 \le k \le r$인 $k$마다 $c_k = d_1 \cdots d_k$, $c'_k = d'_1 \cdots d'_k$로 두자. $c_0 = c'_0 = 1$(빈 곱)이다. $1 \le k \le r$이면 (1)에 의해 $c_kD = \mathfrak{d}_k(A) = \mathfrak{d}_k(B) = c'_kD$이므로, 정역에서 $c_k$와 $c'_k$는 연관원이고 $c'_k = u_k c_k$인 가역원 $u_k$가 있다. $u_0 = 1$로 두면 $k = 0$에서도 $c'_0 = u_0 c_0$이다. $1 \le i \le r$이라 하자. 가환환의 유한 곱과 거듭제곱의 (2)에 의해 $c_i = c_{i-1} d_i$, $c'_i = c'_{i-1} d'_i$이므로
$$\begin{aligned} u_i c_{i-1} d_i &= c'_i = c'_{i-1} d'_i \\ &= u_{i-1} c_{i-1} d'_i \end{aligned}$$
이다. 양변에 $u_{i-1}^{-1}$을 곱하면 $c_{i-1}(u_{i-1}^{-1} u_i d_i) = c_{i-1} d'_i$이고, $c_{i-1} \ne 0$이므로 정역의 (1)의 소거법칙에 의해 $d'_i = (u_{i-1}^{-1} u_i)\, d_i$이다. [[field|가역원과 체]]의 (1)에 의해 $u_{i-1}^{-1} u_i$는 가역원이므로 $d_i$와 $d'_i$는 연관원이다. 마지막 문장은 $B = A$인 경우이다.

**(3)의 증명.** (ㄱ)이면 동치인 행렬의 소행렬식 아이디얼의 (5)에 의해 (ㄴ)이다. (ㄴ)이면 (2)에 의해 (ㄷ)이다. (ㄷ)이라 하자. $1 \le i \le r$인 $i$마다 $d'_i = u_i d_i$인 가역원 $u_i$가 있다. [[smith-normal-form|스미스 표준형의 존재]]의 (4)에 의해, $1 \le i \le r$이면 $(i, i)$ 성분이 $u_i d_i$이고 다른 성분이 모두 $0$인 $m \times n$ 행렬은 $A$의 스미스 표준형이다. $r = r'$이므로 이 행렬은 모든 성분이 $S'$과 같고, 따라서 $S'$이다. 그러므로 $S'$은 $A$와 동치이고, $S'$은 $B$의 스미스 표준형이므로 $B$와도 동치이다. [[equivalent-matrices|동치인 행렬]]의 (1)에 의해 동치는 동치관계이므로 $A$와 $B$는 동치이다.

**(4)의 증명.** 그런 스미스 표준형이 있다는 것은 스미스 표준형의 존재의 (5), (6)이다. $T$와 $T'$이 둘 다 그런 $A$의 스미스 표준형이고 영이 아닌 대각성분이 각각 $e_1, \dots, e_r$와 $e'_1, \dots, e'_{r'}$이라 하자. (2)에 의해 $r = r'$이고 각 $i$에서 $e_i$와 $e'_i$는 연관원이다. 정수이면 정역의 나누어떨어짐과 기약원의 (9)의 (ii)에 의해 $e'_i = e_i$이거나 $e'_i = -e_i$이고, 둘 다 양수이므로 $e'_i = e_i$이다. 체 위의 다항식이면 $e_i$의 최고차계수가 $1$이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 $e_i$와 연관원인 모닉 다항식은 $e_i$뿐이고, $e'_i$가 그런 다항식이므로 $e'_i = e_i$이다. 대각성분이 모두 $1$이면 $e'_i = 1 = e_i$이다. 세 경우 모두 $T$와 $T'$은 같은 크기이고, $(i, i)$ 성분($i \le r$)이 같으며 다른 성분이 모두 $0$이므로 $T = T'$이다.

**(5)의 증명.** 소행렬식과 소행렬식 아이디얼의 (5)에 의해 $\mathfrak{d}_n(A) = (\det A)D$이고, [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $\det A \in (\det A)D$이다. 스미스 표준형의 정의에 의해 $r \le n$이다. $r < n$이면 $n > r$이므로 (1)에 의해 $(\det A)D = \{0\}$이고 $\det A = 0$이다. $r = n$이면 (1)에 의해 $(\det A)D = (d_1 \cdots d_n)D$이므로 $\det A$와 $d_1 \cdots d_n$은 연관원이고, $d_1 \cdots d_n \ne 0$이므로 $\det A \ne 0$이다.
:::

## 예시와 반례

:::example[정수 위의 2 × 3 행렬을 소행렬식으로]
$\mathbb{Z}$ 위의 $A = \begin{pmatrix} 2 & 0 & 4 \\ 1 & 3 & 5 \end{pmatrix}$의 2차 소행렬식은 열을 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$으로 고른 $6$, $6$, $-12$이므로 $\mathfrak{d}_2(A) = 6\mathbb{Z}$이고, 성분 $1$이 있으므로 $\mathfrak{d}_1(A) = \mathbb{Z}$이다. (1)에 의해 $r = 2$이다. $d_1\mathbb{Z} = \mathbb{Z}$이고 $d_1 d_2 \mathbb{Z} = 6\mathbb{Z}$이므로, 양수로 맞추면 $d_1 = 1$, $d_2 = 6$이고 (4)에 의해 양수로 맞춘 $A$의 스미스 표준형은
$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 6 & 0 \end{pmatrix}$$
하나뿐이다. 실제로 두 행을 맞바꾸고, 둘째 행에서 첫째 행의 $2$배를 빼고, 둘째 열과 셋째 열에서 첫째 열의 $3$배와 $5$배를 빼면 $\begin{pmatrix} 1 & 0 & 0 \\ 0 & -6 & -6 \end{pmatrix}$이고, 셋째 열에서 둘째 열을 빼고 둘째 행에 $-1$을 곱하면 위의 행렬이 된다. 연산을 하지 않고도 대각성분을 알 수 있었다.
:::

:::example[실계수 다항식 위의 2 × 2 행렬]
$\mathbb{R}[X]$ 위의 $A = \begin{pmatrix} X & X^2 \\ X^2 & X \end{pmatrix}$의 성분은 모두 $X$의 배수이고 $X$가 성분이므로 $\mathfrak{d}_1(A) = X\,\mathbb{R}[X]$이다. $\det A = X \cdot X - X^2 \cdot X^2 = X^2 - X^4$이므로 $\mathfrak{d}_2(A) = (X^2 - X^4)\mathbb{R}[X]$이다. 모닉으로 맞추면 $d_1 = X$이다. $d_1 d_2$는 $X^2 - X^4 = X(X - X^3)$과 연관원이므로, 소거하면 $d_2$는 $X - X^3$과 연관원이고, 최고차계수 $-1$로 나눈 $d_2 = X^3 - X$가 모닉이다. $X \mid X^3 - X$로 나누어떨어짐도 맞는다. 모닉으로 맞춘 스미스 표준형은 $\operatorname{diag}(X, X^3 - X)$ 하나뿐이다. 연산으로는 둘째 행에서 첫째 행의 $X$배를 빼면 $\begin{pmatrix} X & X^2 \\ 0 & X - X^3 \end{pmatrix}$, 둘째 열에서 첫째 열의 $X$배를 빼면 $\operatorname{diag}(X, X - X^3)$이고, 둘째 행에 $-1$을 곱하면 같은 행렬이 된다.
:::

:::counterexample[동치인 두 대각행렬 diag(4, 6)과 diag(2, 12)]
(2)의 유일성은 스미스 표준형 사이의 것이다. 나누어떨어짐 조건이 없는 대각행렬로는 하나로 정해지지 않을 수 있다. $\mathbb{Z}$ 위의 $\operatorname{diag}(4, 6)$과 $\operatorname{diag}(2, 12)$는 서로 다른 대각행렬이다. [[ideal|아이디얼]]의 (6)의 (ii)와 (8)의 (ii)에 의해 $4$와 $6$을 갖는 가장 작은 아이디얼은 $4\mathbb{Z} + 6\mathbb{Z}$이고, 그 항목의 (8)의 (iii)에 의해 이것은 $2\mathbb{Z}$이다. 따라서 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (4)에 의해 $\operatorname{diag}(4, 6)$의 1차 소행렬식 아이디얼은 $2\mathbb{Z}$이다. $\operatorname{diag}(2, 12)$의 것은 $2 \mid 12$이므로 $2\mathbb{Z}$이다. 두 행렬식은 둘 다 $24$이므로 그 항목의 (5)에 의해 2차 소행렬식 아이디얼은 둘 다 $24\mathbb{Z}$이다. $k \ge 3$에서는 둘 다 $\{0\}$이다. 두 행렬에는 [[smith-normal-form|스미스 표준형의 존재]]의 (1)에 의해 스미스 표준형이 있으므로, (3)에 의해 두 행렬은 동치이다. $4 \nmid 6$이므로 $\operatorname{diag}(4, 6)$은 스미스 표준형이 아니고, 스미스 표준형인 것은 $\operatorname{diag}(2, 12)$이다.
:::

## 확인 질문

:::check[1차와 2차 소행렬식 아이디얼이 6ℤ와 36ℤ인 2 × 2 정수 행렬의 양수 스미스 표준형은?]
$\operatorname{diag}(6, 6)$입니다. (1)에 의해 $d_1\mathbb{Z} = 6\mathbb{Z}$, $d_1 d_2\mathbb{Z} = 36\mathbb{Z}$이고 $r = 2$입니다. 양수로 맞추면 $d_1 = 6$이고 $6 d_2 = 36$에서 $d_2 = 6$입니다. $6 \mid 6$이므로 나누어떨어짐도 맞습니다.
:::

:::check[3 × 3 정수 행렬의 2차 소행렬식 아이디얼이 {0}이면 무엇을 알 수 있는가?]
(1)에 의해 $\mathfrak{d}_2(A) = \{0\}$이면 $2 > r$, 곧 $r \le 1$입니다. 영이 아닌 대각성분이 많아야 하나이므로 $r < 3$이고, (5)에 의해 $\det A = 0$입니다. $\mathfrak{d}_1(A)$가 $\{0\}$인지에 따라 $r = 0$인지 $r = 1$인지가 정해집니다.
:::
