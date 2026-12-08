---
title: 대각행렬의 여핵
title_en: Cokernel of a Diagonal Matrix
aliases: [대각 제시, 대각행렬이 제시하는 가군, 스미스 표준형이 제시하는 가군, cokernel of a diagonal matrix, diagonal presentation, module presented by a Smith normal form]
kind: theorem
field: ring-theory
msc: ["13C05", "15A21"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 m × n 행렬 S 가 (i, i) 성분만 d₁, …, d_r 이고 나머지 성분이 0 이면, S 의 여핵은 R/d₁R, …, R/d_rR 와 m − r 개의 R 의 직합과 동형이다. 가역원인 dᵢ 에서는 R/dᵢR 가 영가군이므로 그 성분을 지울 수 있다. 그래서 유클리드 정역 위의 모든 행렬의 여핵은, 스미스 표준형의 영이 아닌 대각성분 가운데 가역원이 아닌 것 dᵢ 에 대한 D/dᵢD 들과 D 의 몇 개의 직합과 동형이다.
requires: [function, well-ordering-principle, mathematical-induction, ideal, integral-domain, field, polynomial-ring, divisibility-in-integral-domains, euclidean-domain, module, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, matrix-over-a-ring, equivalent-matrices, smith-normal-form, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 Module Presentations 소절: '$\\mathbb{Z}$-Module Presentation'(exe-z-module-presentation), source/main.ptx:16467–16599; 'Diagonal Presentation'(lem-diagonal-presentation), 16743–16782. Classifications 절의 Invariant Factors 소절: 'Module Presented in Smith Normal Form'(lem-snf-pres), 17374–17381; 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff)의 증명, 17396–17413. Qualifying Exams 부록의 June 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, 23520–23554"
    checked: original
    note: "출처 'Diagonal Presentation' 은 가환환 위의 m × n 행렬 A 의 대각이 아닌 성분이 모두 0 일 때 d_i = a_{i,i} 로 두고, n ≥ m 이면 coker(T_A) ≅ R/R·d_1 ⊕ ⋯ ⊕ R/R·d_m, n ≤ m 이면 R/R·d_1 ⊕ ⋯ ⊕ R/R·d_n ⊕ R^{m−n} 이라고 진술한다(16746–16754). 증명은 n ≤ m 인 경우에 R^m 에서 성분마다 잉여류를 잡는 사상 g 를 정의하고 그 핵이 im(T_A) 임을 보인 뒤 제1 동형 정리를 쓰며(16760–16777), 마지막 문장에서 'If n ≤ m then, by deleting columns of all 0's, we may reduce to the case when n = m' 이라고 적는다(16779). 영인 열을 지워 n = m 으로 줄이는 것은 열이 더 많은 n ≥ m 의 경우이므로 이 문장의 'n ≤ m' 은 'n ≥ m' 이어야 맞다. 16777 의 'R/im(T_A)' 는 R^m/im(T_A) 이어야 하고, 16769 의 'R \\cdots' 는 'R \\cdot' 의 오식이다. 이 항목의 (1), (2)는 같은 사상으로 증명하되, (i, i) 성분이 영이 아닌지와 상관없이 처음 r 개의 대각 성분만 d_i 로 두어 두 경우를 하나로 진술한다. 출처 'Module Presented in Smith Normal Form' 은 m ≥ n 인 대각 행렬이 제시하는 가군을 R^{m−n} ⊕ R/(a_{11}) ⊕ ⋯ ⊕ R/(a_{nn}) 로 진술하고 증명을 적지 않는다(17377–17378). 출처의 분류 정리의 증명은 제시 행렬을 스미스 표준형으로 바꾸고 lem-snf-pres 를 쓴 뒤 'some of these b_i might be units' 라 하여 R/(u) ≅ (0) 으로 가역원인 대각 성분을 지운다(17398–17411). 이 항목의 (3), (4)가 그 단계이다. 가역원인 대각 성분이 스미스 표준형에서 앞쪽에 모인다는 것은 출처가 따로 말하지 않으며, 이 항목은 d_i | d_{i+1} 로 그것을 보이고 지울 성분을 앞의 p 개로 정했다(검색어 'unit', 'nonunit', 'units' 로 16989–17700 을 찾았다). 반례 '대각이 아닌 (2 1; 0 4)의 여핵은 대각성분 2, 4로 읽을 수 없다' 의 둘째 문단은 출처 '$\\mathbb{Z}$-Module Presentation' 예(exe-z-module-presentation, 16467–16599)가 대각이 아닌 행렬을 기본 연산으로 대각으로 바꾸어 제시된 가군을 읽는 것과 같은 발상이다. Qualifying Exams 부록의 June 2023 절 Section II 의 Problem 6 풀이(23532–23541)는 n × n 정수 행렬을 스미스 표준형으로 바꾼 뒤 제시된 아벨군을 ℤ/s_{1,1} ⊕ ⋯ ⊕ ℤ/s_{n,n} ⊕ ℤ^a 로 읽는다. 이 항목의 (4)를 정사각 정수 행렬에 쓴 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $m$, $n$이 자연수라 하자. $R^m$, 성분 $x_i$, 행렬 $M_{m \times n}(R)$는 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이고, $\operatorname{Coker}$, $K_S$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. 직합 $\bigoplus$, 그 원소의 성분은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 아이디얼 $dR$에 대한 $R$-가군 $R/dR$는 [[quotient-module|몫가군]]의 (6)의 것이며, $R$는 [[module|가군]]의 (3)의 (i)로 $R$-가군으로 본다. 가역원과 $R^{\times}$는 [[field|가역원과 체]]의 것이다.

$r$가 $0 \le r \le m$, $r \le n$인 정수이고 $d_1, \dots, d_r \in R$이며, $S \in M_{m \times n}(R)$의 $(i, i)$ 성분은 $1 \le i \le r$이면 $d_i$이고 다른 성분은 모두 $0$이라 하자. 길이 $m$인 $R$-가군의 열 $Z_1, \dots, Z_m$을 $1 \le i \le r$이면 $Z_i = R/d_iR$, $r < i \le m$이면 $Z_i = R$로 정한다.

1. (관계) $K_S$는 $1 \le i \le r$에서 $x_i \in d_iR$이고 $r < i \le m$에서 $x_i = 0$인 $x \in R^m$ 전체이다.
2. (여핵) 함수 $\theta : \operatorname{Coker} S \to \bigoplus_{i=1}^{m} Z_i$로서, 모든 $x \in R^m$에서 $\theta(x + K_S)$의 $i$번째 성분이 $1 \le i \le r$이면 $x_i + d_iR$이고 $r < i \le m$이면 $x_i$인 것이 정확히 하나 있고, $\theta$는 동형사상이다. 따라서
   $$
   \operatorname{Coker} S \cong \bigoplus_{i=1}^{m} Z_i
   $$
   이다. 특히 $r = m$이면 $\operatorname{Coker} S \cong \bigoplus_{i=1}^{m} (R/d_iR)$이고, $r = 0$이면 $\bigoplus_{i=1}^{m} Z_i = R^m$이다.
3. (가역원인 성분 지우기) $p$가 $0 \le p \le r$인 정수이고 $d_1, \dots, d_p$가 모두 $R$의 가역원이라 하자. $1 \le i \le p$이면 $Z_i$는 영가군이고, 각 $z \in \bigoplus_{i=1}^{m} Z_i$를 $1 \le i \le m - p$에서 $i$번째 성분이 $z_{p+i}$인 원소로 보내는 함수
   $$
   \bigoplus_{i=1}^{m} Z_i \to \bigoplus_{i=1}^{m-p} Z_{p+i}
   $$
   는 동형사상이다. 따라서 $\operatorname{Coker} S \cong \bigoplus_{i=1}^{m-p} Z_{p+i}$이다. $p = m$이면 오른쪽은 영가군이다.
4. (유클리드 정역 위의 행렬) $D$가 [[euclidean-domain|유클리드 정역]]이고 $A \in M_{m \times n}(D)$라 하자. $S$가 $A$의 [[smith-normal-form|스미스 표준형]]이고 $d_1, \dots, d_r$가 그 영이 아닌 대각성분이며 $Z_1, \dots, Z_m$이 위와 같다고 하자($R = D$). 그러면 $0 \le p \le r$인 정수 $p$로서 $d_1, \dots, d_p$는 가역원이고 $d_{p+1}, \dots, d_r$는 가역원이 아닌 것이 정확히 하나 있고,
   $$
   \operatorname{Coker} A \cong \bigoplus_{i=1}^{m-p} Z_{p+i}
   $$
   이다. 곧 $\operatorname{Coker} A$는 영이 아니고 가역원이 아니며 $d_{p+1} \mid d_{p+2} \mid \cdots \mid d_r$인 원소들에 대한 $D/d_{p+1}D, \dots, D/d_rD$와 $m - r$개의 $D$를 차례로 늘어놓은 열의 직합과 동형이다. $D = \mathbb{Z}$이고 $S$의 영이 아닌 대각성분이 모두 양수이면, $d_1, \dots, d_p$는 모두 $1$이고 $d_{p+1}, \dots, d_r$는 모두 $2$ 이상이다.
:::

:::english
Let $R$ be a commutative ring with identity and let $m$, $n$ be natural numbers. $R^m$, components $x_i$, and matrices $M_{m \times n}(R)$ are as in the entry on matrices over a commutative ring, and $\operatorname{Coker}$ and $K_S$ are as in the entry on cokernels of matrices. Direct sums $\bigoplus$ and the components of their elements are as in the entry on finite direct sums of modules; for an ideal $dR$ the $R$-module $R/dR$ is that of (6) of the entry on quotient modules, and $R$ is regarded as an $R$-module by (3)(i) of the entry on modules. Units and $R^{\times}$ are as in the entry on units and fields.

Let $r$ be an integer with $0 \le r \le m$ and $r \le n$, let $d_1, \dots, d_r \in R$, and let $S \in M_{m \times n}(R)$ have $(i, i)$ entry $d_i$ for $1 \le i \le r$ and all other entries $0$. Define the sequence of $R$-modules $Z_1, \dots, Z_m$ of length $m$ by $Z_i = R/d_iR$ for $1 \le i \le r$ and $Z_i = R$ for $r < i \le m$.

1. (Relations) $K_S$ is the set of all $x \in R^m$ with $x_i \in d_iR$ for $1 \le i \le r$ and $x_i = 0$ for $r < i \le m$.
2. (Cokernel) There is exactly one function $\theta : \operatorname{Coker} S \to \bigoplus_{i=1}^{m} Z_i$ such that for every $x \in R^m$ the $i$-th component of $\theta(x + K_S)$ is $x_i + d_iR$ for $1 \le i \le r$ and $x_i$ for $r < i \le m$, and $\theta$ is an isomorphism. Hence
   $$
   \operatorname{Coker} S \cong \bigoplus_{i=1}^{m} Z_i.
   $$
   In particular, if $r = m$ then $\operatorname{Coker} S \cong \bigoplus_{i=1}^{m} (R/d_iR)$, and if $r = 0$ then $\bigoplus_{i=1}^{m} Z_i = R^m$.
3. (Deleting unit entries) Let $p$ be an integer with $0 \le p \le r$ such that $d_1, \dots, d_p$ are all units of $R$. For $1 \le i \le p$ the module $Z_i$ is the zero module, and the function
   $$
   \bigoplus_{i=1}^{m} Z_i \to \bigoplus_{i=1}^{m-p} Z_{p+i}
   $$
   sending each $z$ to the element whose $i$-th component is $z_{p+i}$ for $1 \le i \le m - p$ is an isomorphism. Hence $\operatorname{Coker} S \cong \bigoplus_{i=1}^{m-p} Z_{p+i}$. If $p = m$ the right-hand side is the zero module.
4. (Matrices over a Euclidean domain) Let $D$ be a Euclidean domain and $A \in M_{m \times n}(D)$. Let $S$ be a Smith normal form of $A$, let $d_1, \dots, d_r$ be its nonzero diagonal entries, and let $Z_1, \dots, Z_m$ be as above (with $R = D$). Then there is exactly one integer $p$ with $0 \le p \le r$ such that $d_1, \dots, d_p$ are units and $d_{p+1}, \dots, d_r$ are not units, and
   $$
   \operatorname{Coker} A \cong \bigoplus_{i=1}^{m-p} Z_{p+i}.
   $$
   That is, $\operatorname{Coker} A$ is isomorphic to the direct sum of the sequence consisting of $D/d_{p+1}D, \dots, D/d_rD$, for nonzero nonunits with $d_{p+1} \mid d_{p+2} \mid \cdots \mid d_r$, followed by $m - r$ copies of $D$. If $D = \mathbb{Z}$ and the nonzero diagonal entries of $S$ are all positive, then $d_1, \dots, d_p$ are all $1$ and $d_{p+1}, \dots, d_r$ are all at least $2$.
:::

## 직관

대각행렬 $S$의 열은 $d_1e_1, \dots, d_re_r$와 영벡터들입니다. 그래서 $S$가 말하는 관계는 "첫째 생성원의 $d_1$배는 $0$", "둘째 생성원의 $d_2$배는 $0$", … 처럼 생성원마다 따로 떨어져 있고, 관계가 없는 뒤쪽 $m - r$개의 생성원은 아무 제약 없이 남습니다. 서로 얽힌 관계가 없으니 여핵은 성분마다 따로 나눈 것, 곧 $R/d_iR$들과 $R$들의 직합이 됩니다.

$d_i$가 가역원이면 "생성원의 $d_i$배가 $0$"에서 생성원 자신이 $0$이 되므로 그 성분은 사라집니다. 유클리드 정역에서는 어떤 행렬이든 기본 연산으로 스미스 표준형이라는 대각행렬로 바꿀 수 있고([[smith-normal-form|스미스 표준형의 존재]]), 동치인 행렬의 여핵은 동형이므로([[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (4)), 모든 행렬의 여핵이 이렇게 읽힙니다. 스미스 표준형에서는 $d_i$가 $d_{i+1}$을 나누므로 가역원인 대각성분은 늘 앞쪽에 모여 있습니다.

## 증명

:::proof
[[direct-sum-of-modules|가군의 유한 직합]]의 (3)에 의해 $R^m$은 $R$의 $m$개 사본의 직합과 같은 가군이고, 그 원소 $x$의 $i$번째 성분은 $x_i$이다.

**(1)의 증명.** $S$의 $k$번째 열은 $1 \le k \le r$이면 $d_ke_k$이고 $k > r$이면 $0$이다. [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (1)의 (i)에 의해 $K_S$는 이 열들의 일차결합 전체이다. 일차결합 $\sum_{k=1}^{r} a_k d_k e_k + \sum_{k=r+1}^{n} a_k 0$의 $i$번째 성분은 $i \le r$이면 $a_id_i \in d_iR$, $i > r$이면 $0$이다. 거꾸로 $x \in R^m$이 $i \le r$에서 $x_i = a_id_i$이고 $i > r$에서 $x_i = 0$이면 $x = \sum_{k=1}^{r} a_k(d_ke_k)$는 일차결합이다($r = 0$이면 $x = 0$은 빈 합이다).

**(2)의 증명.** $1 \le k \le r$이면 $f_k = \pi_{d_kR} : R \to R/d_kR$로 두고, $r < k \le m$이면 $f_k = i_R$로 두자. [[quotient-module|몫가군]]의 (3)에 의해 $\pi_{d_kR}$는 전사인 $R$-준동형이고 그 핵은 $d_kR$이며, [[module-homomorphism|가군 준동형]]의 (3)에 의해 $i_R$는 동형사상이다. 가군의 유한 직합의 (6)에 의해, 각 $x$를 $i$번째 성분이 $f_i(x_i)$인 원소로 보내는 함수 $f : R^m \to \bigoplus_{i=1}^{m} Z_i$는 $R$-준동형이고, 모든 $f_i$가 전사이므로 $f$는 전사이며, $x \in \operatorname{Ker} f$인 것은 정확히 모든 $i$에서 $x_i \in \operatorname{Ker} f_i$일 때, 곧 $i \le r$에서 $x_i \in d_iR$이고 $i > r$에서 $x_i = 0$일 때이다. (1)에 의해 $\operatorname{Ker} f = K_S$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i), (iii)과 (3)에 의해 모든 $x$에서 $\theta(x + K_S) = f(x)$인 함수 $\theta$가 정확히 하나 있고, 그것은 동형사상이다. $f(x)$의 성분이 진술의 것과 같다.

$r = m$이면 모든 $i$에서 $Z_i = R/d_iR$이다. $r = 0$이면 모든 $Z_i$가 $R$이므로 가군의 유한 직합의 (3)에 의해 $\bigoplus_{i=1}^{m} Z_i = R^m$이다.

**(3)의 증명.** $1 \le i \le p$이면 $d_i$는 가역원이므로 $d_i^{-1}d_i = 1 \in d_iR$이고, 아이디얼은 곱에 닫혀 있으므로 $d_iR = R$이다. 몫가군의 (6)의 (iii)에 의해 $Z_i = R/R$는 영가군이다.

진술의 함수를 $h$라 하자. $p < m$이면, 가군의 유한 직합의 (5)의 (ii)를 $1 \le i \le m - p$에서 $g_i = \operatorname{pr}_{p+i}$(같은 항목의 (4)에 의해 $R$-준동형)에 쓰면 $h$는 $R$-준동형이다. $h(z) = 0$이면 $i > p$에서 $z_i = 0$이고, $i \le p$에서는 $Z_i$가 영가군이므로 $z_i = 0$이다. 가군의 유한 직합의 (1)에 의해 $z = 0$이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $h$는 단사이다. $y \in \bigoplus_{i=1}^{m-p} Z_{p+i}$이면 $i \le p$에서 $z_i = 0$, $i > p$에서 $z_i = y_{i-p}$인 $z$에서 $h(z) = y$이므로 $h$는 전사이다. $p = m$이면 모든 $Z_i$가 영가군이므로 $\bigoplus_{i=1}^{m} Z_i$의 원소는 모든 성분이 영원인 것 하나뿐이고(가군의 유한 직합의 (1)), 가군의 유한 직합의 (2)에 의해 오른쪽도 영가군이다. 원소가 하나인 두 가군 사이의 함수 $h$는 영 준동형이고 전단사이다. 어느 경우든 $h$는 동형사상이고, (2)와 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $\operatorname{Coker} S \cong \bigoplus_{i=1}^{m-p} Z_{p+i}$이다.

**(4)의 증명.** 먼저 $1 \le i \le j \le r$이면 $d_jD \subseteq d_iD$임을 $j$에 대한 시작점이 $i$인 [[mathematical-induction|수학적 귀납법]]으로 보이자. $j = i$이면 자명하다. $d_jD \subseteq d_iD$이고 $j + 1 \le r$이면, 스미스 표준형의 정의에서 $d_j \mid d_{j+1}$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)에 의해 $d_{j+1}D \subseteq d_jD \subseteq d_iD$이다. 따라서 $i \le j$이고 $d_j$가 가역원이면, 같은 항목의 (3)에 의해 $D = d_jD \subseteq d_iD$이므로 $d_iD = D$이고 $d_i$도 가역원이다.

$p$의 존재: $d_1, \dots, d_r$가 모두 가역원이면 $p = r$로 둔다. 그렇지 않으면 $d_s$가 가역원이 아닌 $s \in \{1, \dots, r\}$ 전체는 공집합이 아닌 자연수의 집합이므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $s_0$이 있다. $p = s_0 - 1$로 두면 $s_0$이 가장 작으므로 $d_1, \dots, d_p$는 가역원이고, $i > p$이면 $i \ge s_0$이므로 $d_i$가 가역원이라면 앞 문단에 의해 $d_{s_0}$도 가역원이 되어 모순이다. 그래서 $d_{p+1}, \dots, d_r$는 가역원이 아니다. $p$의 유일성: $p$, $p'$이 둘 다 조건을 만족하고 $p < p'$이면 $d_{p+1}$은 가역원이 아니면서($p$의 조건) 가역원이다($p + 1 \le p'$). $p' < p$여도 같으므로 $p = p'$이다.

[[smith-normal-form|스미스 표준형의 존재]]의 정의에 의해 $S$는 $A$와 [[equivalent-matrices|동치]]이고, $S$는 이 항목의 꼴의 행렬이다. 행렬의 여핵과 제시의 (4)에 의해 $\operatorname{Coker} A \cong \operatorname{Coker} S$이고, (3)과 가군 준동형의 (4)의 (iii)에 의해 $\operatorname{Coker} A \cong \bigoplus_{i=1}^{m-p} Z_{p+i}$이다. $d_{p+1} \mid \cdots \mid d_r$와 $d_i \ne 0$은 스미스 표준형의 정의이다.

$D = \mathbb{Z}$이고 $d_i$가 모두 양수이면, [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}$의 가역원은 $1$과 $-1$이므로 양수인 가역원은 $1$이고, 가역원이 아닌 양의 정수는 $2$ 이상이다.
:::

## 예시와 반례

:::example[ℤ 위의 2 × 3 행렬 (2 0 0; 0 0 0)의 여핵]
$S = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$은 $m = 2$, $n = 3$, $r = 1$, $d_1 = 2$인 이 항목의 꼴입니다. (1)에 의해 $K_S = \{(2a, 0) : a \in \mathbb{Z}\}$이고, (2)에 의해
$$
\operatorname{Coker} S \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}
$$
입니다. 동형사상은 $(x_1, x_2) + K_S$를 $(x_1 + 2\mathbb{Z}, x_2)$로 보냅니다. 열이 행보다 많아도, 대각 위치에 놓이지 못한 셋째 열은 영인 열이라 관계를 더하지 않습니다. $2$는 $\mathbb{Z}$의 가역원이 아니므로 (3)으로 지울 성분은 없습니다($p = 0$).
:::

:::counterexample[대각이 아닌 (2 1; 0 4)의 여핵은 대각성분 2, 4로 읽을 수 없다]
$A = \begin{pmatrix} 2 & 1 \\ 0 & 4 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$는 대각행렬이 아니므로 (2)를 쓸 수 없습니다. 대각성분만 보고 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$라고 읽으면 틀립니다. $K_A = \{a(2, 0) + b(1, 4) : a, b \in \mathbb{Z}\}$에서 $z = e_2 + K_A$를 봅시다. 정수 $t$에서 $te_2 = (0, t) = a(2, 0) + b(1, 4)$이면 $2a + b = 0$, $4b = t$이므로 $t = -8a$입니다. 그래서 $tz = 0$인 것은 정확히 $t$가 $8$의 배수일 때이고, $4z \ne 0$입니다. 반면 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$의 모든 원소 $y$는 $4y = 0$을 만족하므로, 두 가군이 동형이라면 $4z = 0$이어야 하여 모순입니다.

(4)로 보면, 두 열을 맞바꾸고, 둘째 열에서 첫째 열의 $2$배를 빼고, 둘째 행에서 첫째 행의 $4$배를 뺀 뒤 둘째 행에 $-1$을 곱하면 $\operatorname{diag}(1, 8)$이 되므로 이것이 $A$의 스미스 표준형이고, $d_1 = 1$이 가역원이므로 $p = 1$, $\operatorname{Coker} A \cong \mathbb{Z}/8\mathbb{Z}$입니다. 위에서 찾은 $z$가 이 순환 가군을 생성하는 원소입니다.
:::

## 확인 질문

:::check[R 위의 m × n 영행렬에 (2)를 쓰면 무엇이 나오는가?]
영행렬은 $r = 0$인 이 항목의 꼴입니다. 모든 $Z_i$가 $R$이므로 $\operatorname{Coker} O \cong R^m$이고, $\theta$는 $x + K_O$를 $x$로 보냅니다. 이것은 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (5)의 (i)와 같은 결론입니다.
:::

:::check[ℤ 위의 1 × 1 행렬 (−1)의 여핵에 (3)을 쓰면 p는 얼마이고 무엇이 나오는가?]
$m = n = r = 1$, $d_1 = -1$이고 $-1$은 $\mathbb{Z}$의 가역원이므로 $p = 1 = m$으로 둘 수 있습니다. (3)에 의해 여핵은 영가군입니다. $-1 \in GL_1(\mathbb{Z})$이므로 행렬의 여핵과 제시의 (5)의 (iii)과도 맞습니다.
:::
