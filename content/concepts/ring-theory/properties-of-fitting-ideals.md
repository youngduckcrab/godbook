---
title: 피팅 아이디얼의 성질과 계산
title_en: Properties and Computation of Fitting Ideals
aliases: [피팅 아이디얼과 소멸 아이디얼, 직합의 피팅 아이디얼, 피팅 아이디얼의 기저 바꿈, 국소환 위의 생성원의 개수, 유한 아벨군의 피팅 아이디얼, Fitting ideals and annihilators, Fitting ideals of direct sums, Fitting ideals and base change]
kind: theorem
field: ring-theory
msc: ["13C99", "13D02", "13H99"]
level: undergrad
summary: "유한생성 가군의 0번째 피팅 아이디얼이 소멸 아이디얼에 포함되고 소멸 아이디얼의 거듭제곱을 포함함을 보인다. 몫, 짧은 완전열, 직합, 스칼라의 확대에서 피팅 아이디얼이 어떻게 바뀌는지를 증명하고, 국소환에서 생성원의 개수를 피팅 아이디얼로 판정한다. 유클리드 정역 위에서는 불변 인자로 피팅 아이디얼을 적어, 유한 아벨군에서 위수를 읽어 낸다."
requires: [mathematical-induction, ring-homomorphism, integral-domain, field, finite-products-in-a-commutative-ring, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, product-of-finitely-many-ideals, maximal-and-prime-ideals, divisibility-in-integral-domains, euclidean-domain, ring-of-fractions, ideals-of-a-ring-of-fractions, module, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, direct-sum-of-modules, exact-sequence-of-modules, cyclic-module-and-annihilator, independence-and-basis-of-modules, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, minors-of-a-matrix, minor-ideals-over-a-domain, cokernel-of-a-matrix, structure-theorem-invariant-factor-form, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, module-of-fractions, local-ring, tensor-product-of-modules, extension-of-scalars, tensor-product-and-fractions, determinant-product-and-transpose-over-a-commutative-ring, cauchy-binet-over-a-commutative-ring, adjugate-over-a-commutative-ring, polynomial-ring-in-several-variables, class-group-of-q-sqrt-minus-5, fitting-ideals]
proof: full
sources:
  - ref: stacks-project-more-algebra
    loc: "Fitting ideals 절, lemma-fitting-ideal-basics(태그 07ZA)와 증명, more-algebra.tex:1431–1506; example-fitting-free, 1508–1514; example-laurent, 1516–1521; lemma-fitting-ideal-generate-locally(태그 07ZC)와 증명, 1523–1547"
    checked: original
    note: "07ZA 의 (6), (5), (2), (3), (8)이 차례로 이 항목의 (1)의 오른쪽 포함, (2), (3)의 (ii), (4)의 (i), (5)의 (ii)이고, 두 예가 (5)의 (i)과 (iii)이다. 07ZC 의 (1)과 (3)이 같다는 것이 (6)의 (ii)이다. 출처는 나카야마 보조정리로 잉여체 위의 벡터공간의 경우로 옮겨 증명한다. 이 항목은 가역원인 성분이 있는 관계로 생성원 하나를 지워 (6)의 (i)을 먼저 보인다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "IV장 9절 Fitting ideals, Fact 9.3, 9.4, Examples, Fact 9.5 p.221; Lemma 9.6 과 증명, Fact 9.7 과 증명 p.222; 유한생성 가군으로 넓히는 문단 p.222–223; IV장 연습문제 Exercise 16, 17 p.230, 풀이 p.237; IX장 2절, 2.4 p.496"
    checked: original
    note: "Fact 9.3 의 둘째 문장이 (2), Fact 9.4 가 (5)의 (i), Fact 9.5 가 (4)이다. Lemma 9.6 이 (1)의 두 포함이고, 소멸 아이디얼의 원소들로 만든 대각행렬과 최대 소행렬식을 쓰는 증명도 같다. Fact 9.7 이 (3)이고 블록 삼각행렬의 소행렬식으로 증명한다. Examples 의 1 은 유한 아벨군의 0번째 피팅 아이디얼이 위수로 생성되고 군의 구조가 피팅 아이디얼로 정해진다는 것을 증명 없이 적는다. (7)과 (8)이다. Examples 의 2 에는 두 변수가 생성한 아이디얼의 피팅 아이디얼이 있다. Exercise 16 은 순환 가군의 직합의 피팅 아이디얼을 구하는 문제로 (5)의 (ii), (iii)과 (7)의 (i)을 포함한다. IX장 2.4 의 1 의 a 가 (6)의 (i)이다. 본문의 Fact 와 Lemma 는 유한 표시 가군에서 적혀 있고, Exercise 17 이 유한생성 가군에서도 성립함을 보이라고 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$, $N$이 유한생성 $R$-[[module|가군]]이라 하자. 유한생성과 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이고, $j$번째 피팅 아이디얼 $\operatorname{Fitt}_j(M)$($j \ge 0$)은 [[fitting-ideals|피팅 아이디얼]]의 것이다. 소멸 아이디얼 $\operatorname{Ann}_R(M)$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것, 거듭제곱 $I^m$은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고 $I^0 = R$이다. 아이디얼의 열의 합은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 것이다. 몫가군 $R/I$는 [[quotient-module|몫가군]]의 (6)의 것, 직합과 $R^n$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 아래에서 $i$, $j$, $m$, $n$은 $0$ 이상인 정수이다. 피팅 아이디얼은 유한군 $G$의 피팅 부분군 $\operatorname{Fit}(G)$와 이름만 같은 다른 것이다.

다음이 성립한다.

1. (소멸 아이디얼) $M$이 길이 $m$인 열로 생성되면
   $$
   \begin{aligned}
   \operatorname{Ann}_R(M)^m &\subseteq \operatorname{Fitt}_0(M) \\
   &\subseteq \operatorname{Ann}_R(M)
   \end{aligned}
   $$
   이다. $m = 0$이면 $M$은 영가군이고 세 아이디얼은 모두 $R$이다. 따라서 $\operatorname{Fitt}_0(M) = R$인 것은 정확히 $M$이 영가군일 때이다.
2. (몫) 전사인 $R$-준동형 $M \to N$이 있으면 모든 $j$에서 $\operatorname{Fitt}_j(M) \subseteq \operatorname{Fitt}_j(N)$이다.
3. (완전열과 직합)
   - (i) $0 \to M' \to P \to M'' \to 0$이 $R$-가군의 짧은 완전열이고 $M'$과 $M''$이 유한생성이면, $P$도 유한생성이고 모든 $i$, $j$에서
     $$
     \begin{aligned}
     &\operatorname{Fitt}_i(M')\,\operatorname{Fitt}_j(M'') \\
     &\quad \subseteq \operatorname{Fitt}_{i+j}(P)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $j$에서
     $$
     \begin{aligned}
     &\operatorname{Fitt}_j(M \oplus N) \\
     &\ = \operatorname{Fitt}_0(M)\,\operatorname{Fitt}_j(N) \\
     &\quad + \operatorname{Fitt}_1(M)\,\operatorname{Fitt}_{j-1}(N) \\
     &\quad + \cdots + \operatorname{Fitt}_j(M)\,\operatorname{Fitt}_0(N)
     \end{aligned}
     $$
     이다. 특히 $\operatorname{Fitt}_0(M \oplus N) = \operatorname{Fitt}_0(M)\,\operatorname{Fitt}_0(N)$이다.
4. (스칼라의 확대)
   - (i) $S$가 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. [[extension-of-scalars|스칼라의 확대]] $S \otimes_R M$의 피팅 아이디얼 $\operatorname{Fitt}_j(S \otimes_R M)$은 집합 $\eta(\operatorname{Fitt}_j(M))$이 [[tensor-product-of-modules|생성한]] $S$의 아이디얼이다.
   - (ii) $T$가 $0 \notin T$인 $R$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이면, [[module-of-fractions|분수가군]] $T^{-1}M$에 대하여 $\operatorname{Fitt}_j(T^{-1}M) = T^{-1}\operatorname{Fitt}_j(M)$이다. 오른쪽은 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 것이다.
5. (기본 계산) $I$, $J$가 $R$의 아이디얼이라 하자. $I$나 $J$는 $\{0\}$이나 $R$여도 되고 유한생성이 아니어도 된다.
   - (i) $j < n$이면 $\operatorname{Fitt}_j(R^n) = \{0\}$이고 $j \ge n$이면 $\operatorname{Fitt}_j(R^n) = R$이다.
   - (ii) $\operatorname{Fitt}_0(R/I) = I$이고 $j \ge 1$이면 $\operatorname{Fitt}_j(R/I) = R$이다.
   - (iii) $\operatorname{Fitt}_0(R/I \oplus R/J) = IJ$, $\operatorname{Fitt}_1(R/I \oplus R/J) = I + J$이고, $j \ge 2$이면 $\operatorname{Fitt}_j(R/I \oplus R/J) = R$이다.
6. (국소환과 생성원의 개수)
   - (i) $R$가 [[local-ring|국소환]]이면, $M$이 길이 $j$인 열로 생성되는 것은 정확히 $\operatorname{Fitt}_j(M) = R$일 때이다. 따라서 $M$을 생성하는 열의 길이 가운데 가장 작은 것은 $\operatorname{Fitt}_j(M) = R$인 $j$ 가운데 가장 작은 것이다.
   - (ii) $\mathfrak{p}$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이면, $R_{\mathfrak{p}}$-가군 $M_{\mathfrak{p}}$가 길이 $j$인 열로 생성되는 것은 정확히 $\operatorname{Fitt}_j(M) \not\subseteq \mathfrak{p}$일 때이다.
7. (유클리드 정역) $R = D$가 [[euclidean-domain|유클리드 정역]]이고, 열 $d_1, \dots, d_s$와 $r$가 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 조건을 만족하며 $M \cong \mathcal{Z}(d_1, \dots, d_s; r)$이라 하자.
   - (i) $j < r$이면 $\operatorname{Fitt}_j(M) = \{0\}$이다. $0 \le i \le s$이면
     $$
     \operatorname{Fitt}_{r+i}(M) = (d_1 \cdots d_{s-i})D
     $$
     이고($i = s$이면 빈 곱 $1$), $j \ge r + s$이면 $\operatorname{Fitt}_j(M) = D$이다.
   - (ii) $\{0\}$인 $\operatorname{Fitt}_j(M)$은 $r$개이고, $\{0\}$도 $D$도 아닌 것은 $s$개이다($j$를 세는 개수이다). $1 \le t \le s$이면 $\operatorname{Fitt}_{r+s-t}(M) = (d_1 \cdots d_t)D$이므로, $r$, $s$와 연관원의 차이를 뺀 각 $d_t$는 $M$의 피팅 아이디얼로 정해진다.
8. (유한생성 아벨군) $G$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이고 $\mathbb{Z}$-가군으로 본다고 하자. $G$가 유한군이면 $\operatorname{Fitt}_0(G) = |G|\,\mathbb{Z}$이고, 무한군이면 $\operatorname{Fitt}_0(G) = \{0\}$이다.
:::

:::english
Let $R$ be a commutative ring with identity and let $M$, $N$ be finitely generated $R$-modules. Finite generation and generation are as in the entry on generated submodules, and the $j$th Fitting ideal $\operatorname{Fitt}_j(M)$ ($j \ge 0$) is that of the entry on Fitting ideals. The annihilator $\operatorname{Ann}_R(M)$ is that of the entry on cyclic modules, the product $IJ$ of ideals is that of the entry on products of ideals, and the power $I^m$ is that of the entry on products of finitely many ideals, with $I^0 = R$. The quotient module $R/I$ is that of (6) of the entry on quotient modules. Sums of sequences of ideals are those of (4) of the entry on ideals generated by finitely many elements. Direct sums and $R^n$ are those of the entry on finite direct sums of modules, and short exact sequences are those of the entry on exact sequences. Below, $i$, $j$, $m$, $n$ are integers that are at least $0$. Fitting ideals share only their name with the Fitting subgroup $\operatorname{Fit}(G)$ of a finite group $G$.

The following hold.

1. (Annihilators) If $M$ is generated by a sequence of length $m$, then
   $$
   \begin{aligned}
   \operatorname{Ann}_R(M)^m &\subseteq \operatorname{Fitt}_0(M) \\
   &\subseteq \operatorname{Ann}_R(M).
   \end{aligned}
   $$
   If $m = 0$, then $M$ is the zero module and all three ideals are $R$. Hence $\operatorname{Fitt}_0(M) = R$ exactly when $M$ is the zero module.
2. (Quotients) If there is a surjective $R$-homomorphism $M \to N$, then $\operatorname{Fitt}_j(M) \subseteq \operatorname{Fitt}_j(N)$ for every $j$.
3. (Exact sequences and direct sums)
   - (i) If $0 \to M' \to P \to M'' \to 0$ is a short exact sequence of $R$-modules and $M'$ and $M''$ are finitely generated, then $P$ is finitely generated and, for all $i$, $j$,
     $$
     \begin{aligned}
     &\operatorname{Fitt}_i(M')\,\operatorname{Fitt}_j(M'') \\
     &\quad \subseteq \operatorname{Fitt}_{i+j}(P).
     \end{aligned}
     $$
   - (ii) For every $j$,
     $$
     \begin{aligned}
     &\operatorname{Fitt}_j(M \oplus N) \\
     &\ = \operatorname{Fitt}_0(M)\,\operatorname{Fitt}_j(N) \\
     &\quad + \operatorname{Fitt}_1(M)\,\operatorname{Fitt}_{j-1}(N) \\
     &\quad + \cdots + \operatorname{Fitt}_j(M)\,\operatorname{Fitt}_0(N).
     \end{aligned}
     $$
     In particular, $\operatorname{Fitt}_0(M \oplus N) = \operatorname{Fitt}_0(M)\,\operatorname{Fitt}_0(N)$.
4. (Extension of scalars)
   - (i) Let $S$ be a commutative ring with identity and $\eta : R \to S$ a ring homomorphism with $\eta(1) = 1$. The Fitting ideal $\operatorname{Fitt}_j(S \otimes_R M)$ of the extension of scalars $S \otimes_R M$ is the ideal of $S$ generated by the set $\eta(\operatorname{Fitt}_j(M))$.
   - (ii) If $T$ is a multiplicative subset of $R$ with $0 \notin T$, then $\operatorname{Fitt}_j(T^{-1}M) = T^{-1}\operatorname{Fitt}_j(M)$ for the module of fractions $T^{-1}M$. The right-hand side is as in the entry on ideals of a ring of fractions.
5. (Basic computations) Let $I$, $J$ be ideals of $R$. Each of them may be $\{0\}$ or $R$ and need not be finitely generated.
   - (i) If $j < n$, then $\operatorname{Fitt}_j(R^n) = \{0\}$, and if $j \ge n$, then $\operatorname{Fitt}_j(R^n) = R$.
   - (ii) $\operatorname{Fitt}_0(R/I) = I$, and $\operatorname{Fitt}_j(R/I) = R$ for $j \ge 1$.
   - (iii) $\operatorname{Fitt}_0(R/I \oplus R/J) = IJ$, $\operatorname{Fitt}_1(R/I \oplus R/J) = I + J$, and $\operatorname{Fitt}_j(R/I \oplus R/J) = R$ for $j \ge 2$.
6. (Local rings and the number of generators)
   - (i) If $R$ is a local ring, then $M$ is generated by a sequence of length $j$ exactly when $\operatorname{Fitt}_j(M) = R$. Hence the smallest length of a sequence generating $M$ is the smallest $j$ with $\operatorname{Fitt}_j(M) = R$.
   - (ii) If $\mathfrak{p}$ is a prime ideal of $R$, then the $R_{\mathfrak{p}}$-module $M_{\mathfrak{p}}$ is generated by a sequence of length $j$ exactly when $\operatorname{Fitt}_j(M) \not\subseteq \mathfrak{p}$.
7. (Euclidean domains) Let $R = D$ be a Euclidean domain, let the sequence $d_1, \dots, d_s$ and $r$ satisfy the condition of the structure theorem for finitely generated modules, and let $M \cong \mathcal{Z}(d_1, \dots, d_s; r)$.
   - (i) If $j < r$, then $\operatorname{Fitt}_j(M) = \{0\}$. If $0 \le i \le s$, then
     $$
     \operatorname{Fitt}_{r+i}(M) = (d_1 \cdots d_{s-i})D
     $$
     (the empty product $1$ if $i = s$), and if $j \ge r + s$, then $\operatorname{Fitt}_j(M) = D$.
   - (ii) Exactly $r$ of the $\operatorname{Fitt}_j(M)$ are $\{0\}$, and exactly $s$ of them are neither $\{0\}$ nor $D$ (counting indices $j$). If $1 \le t \le s$, then $\operatorname{Fitt}_{r+s-t}(M) = (d_1 \cdots d_t)D$, so $r$, $s$ and, up to associates, each $d_t$ are determined by the Fitting ideals of $M$.
8. (Finitely generated abelian groups) Let $G$ be a finitely generated abelian group, regarded as a $\mathbb{Z}$-module. If $G$ is finite, then $\operatorname{Fitt}_0(G) = |G|\,\mathbb{Z}$, and if $G$ is infinite, then $\operatorname{Fitt}_0(G) = \{0\}$.
:::

## 직관

유한 아벨군을 볼 때 가장 먼저 세는 것은 원소의 개수입니다. 원소의 개수에는 편리한 성질이 있습니다. 직합을 만들면 곱해지고, $|G|$를 곱하면 모든 원소가 $0$이 되며, $1$이면 군이 자명합니다. 일반 가환환 위의 가군은 원소를 셀 수 없는 일이 많습니다. $\operatorname{Fitt}_0$은 그 자리에 놓을 수 있는 아이디얼입니다. (8)이 말하듯이 유한 아벨군에서는 정확히 위수로 생성되고, (3)과 (1)은 위의 성질을 아이디얼로 옮긴 것입니다.

소멸 아이디얼도 가군의 크기를 재지만, 재는 것이 다릅니다. $\mathbb{Z}_2 \oplus \mathbb{Z}_6$의 소멸 아이디얼은 $6\mathbb{Z}$이고 $\operatorname{Fitt}_0$은 $12\mathbb{Z}$입니다. 소멸 아이디얼은 순환 인자 가운데 가장 큰 것만 보고, $\operatorname{Fitt}_0$은 모두 곱합니다. (1)은 둘의 차이가 생성원의 개수만큼의 거듭제곱을 넘지 않는다고 말합니다.

번호 $j$를 올리면 무엇을 재게 될까요? 자유 가군 $R^n$에서는 $j = n$에서 $\{0\}$이 $R$로 바뀝니다. 생성원 $j$개를 공짜로 허락하고 나머지가 얼마나 큰지를 잰다고 읽을 수 있습니다. $\mathcal{Z}(d; r)$에서 처음 $r$개의 공짜는 자유 부분에 쓰이고, 그 뒤에는 하나마다 가장 큰 $d_s$, $d_{s-1}$, …이 차례로 지워집니다. (7)의 (i)의 식이 이것입니다.

국소환에서는 이 읽기가 글자 그대로 맞습니다. 관계 하나에 가역원인 계수가 있으면 그 자리의 생성원을 나머지로 나타낼 수 있어 생성원이 하나 줄어듭니다. 줄일 수 없을 때까지 줄이면 모든 관계의 계수가 극대 아이디얼에 들어가고, 소행렬식도 모두 그 안에 갇힙니다. 국소환이 아니면 합이 $1$이 되는 두 원소가 둘 다 가역원이 아닐 수 있어 이 논리가 끊깁니다. 그때에는 (6)의 (ii)처럼 소 아이디얼마다 따로 말할 수 있습니다.

## 증명

:::idea
생성하는 열을 하나 잡고 그 관계를 열로 놓은 행렬의 소행렬식을 살핀다. 직합과 완전열에서는 관계의 행렬이 블록 삼각행렬이 되고, 스칼라의 확대에서는 새 관계가 옛 관계의 결합이 된다. 유클리드 정역의 계산은 직합의 공식을 되풀이해 쓴다.
:::

:::hint
(1)의 왼쪽 포함: $a_1, \dots, a_m \in \operatorname{Ann}_R(M)$이면 $\operatorname{diag}(a_1, \dots, a_m)$의 열은 모두 관계이다.
:::

:::hint
(3)의 (i): $M''$의 관계 $\sum_q c_q y_q = 0$을 $P$로 올리면 $\sum_q c_q \tilde{y}_q$는 $M'$의 상에 속한다. 이것을 $M'$의 생성원으로 쓰면 $P$의 관계를 얻는다.
:::

:::hint
(6)의 (i): 가장 짧은 생성하는 열을 잡는다. 어떤 관계의 계수 하나가 가역원이면 열을 더 줄일 수 있다.
:::

:::proof
피팅 아이디얼을 "정의 항목", [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네와 라플라스 전개]]를 "코시–비네 항목"이라 부른다. $x = x_1, \dots, x_m$($m \ge 1$)이 $M$을 생성하면, $\operatorname{Fitt}_j(M)$은 모든 열이 $x$의 관계인 행렬 $B$에 대한 $\mathfrak{d}_{m-j}(B)$의 원소 전체이다. $M$이 길이 $0$인 열로 생성되면 $M$은 영가군이고, 정의 항목의 (4)에 의해 모든 $j$에서 $\operatorname{Fitt}_j(M) = R$이다. 자연수 $k$에 대하여 $\mathfrak{d}_k(B)$가 아이디얼 $L$에 포함되는 것은 정확히 $B$의 모든 $k$차 소행렬식이 $L$에 속할 때이다([[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (2). $k$가 행이나 열의 개수보다 크면 $\mathfrak{d}_k(B) = \{0\}$이다).

**블록 삼각행렬의 소행렬식.** $m$, $n$, $p$, $q$가 자연수이고 $B \in M_{m \times p}(R)$, $C \in M_{n \times q}(R)$, $E \in M_{m \times q}(R)$이며
$$
H = \begin{pmatrix} B & E \\ 0 & C \end{pmatrix} \in M_{(m+n) \times (p+q)}(R)
$$
라 하자. 다음을 보인다.

(가) 모든 정수 $k$, $l$에서 $\mathfrak{d}_k(B)\,\mathfrak{d}_l(C) \subseteq \mathfrak{d}_{k+l}(H)$이다.

$k + l \le 0$이면 오른쪽이 $R$이다. $k + l \ge 1$이라 하자. $B$의 소행렬식은 $H$의 처음 $m$개의 행과 처음 $p$개의 열에서 고른 소행렬식이고, $C$의 소행렬식은 나머지 행과 열에서 고른 소행렬식이므로, $\mathfrak{d}_{k+l}(B)$와 $\mathfrak{d}_{k+l}(C)$는 $\mathfrak{d}_{k+l}(H)$에 포함된다. $k \le 0$이면 $l \ge k + l$이므로 $\mathfrak{d}_k(B)\,\mathfrak{d}_l(C) \subseteq \mathfrak{d}_l(C) \subseteq \mathfrak{d}_{k+l}(C)$이고, $l \le 0$일 때도 같다. $k, l \ge 1$이라 하자. $B$의 $k$차 소행렬식 $\det B[I, J]$와 $C$의 $l$차 소행렬식 $\det C[I', J']$에 대하여, $H$에서 번호가 $I$와 $\{m + i : i \in I'\}$에 속하는 행, $J$와 $\{p + j : j \in J'\}$에 속하는 열을 남긴 부분행렬은 대각 블록이 $B[I, J]$, $C[I', J']$이고 왼쪽 아래 블록이 $0$이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (8)에 의해 그 행렬식은 $\det B[I, J] \det C[I', J']$이므로 이 곱은 $\mathfrak{d}_{k+l}(H)$에 속한다. $\mathfrak{d}_k(B)$와 $\mathfrak{d}_l(C)$의 원소는 소행렬식들의 $R$-일차결합이므로, 두 아이디얼의 원소의 곱도 $\mathfrak{d}_{k+l}(H)$에 속한다. 아이디얼의 곱의 (1)에 의해 (가)가 성립한다.

**(1)의 증명.** $m = 0$이면 $M$은 영가군이고 $\operatorname{Ann}_R(M) = R$이며 $R^0 = R$, $\operatorname{Fitt}_0(M) = R$이다. $m \ge 1$이고 $x = x_1, \dots, x_m$이 $M$을 생성한다고 하자.

왼쪽 포함: $a_1, \dots, a_m \in \operatorname{Ann}_R(M)$이라 하자. $a_i x_i = 0_M$이므로 $\operatorname{diag}(a_1, \dots, a_m)$의 모든 열은 $x$의 관계이고, 그 행렬식 $a_1 \cdots a_m$([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii))은 $\operatorname{Fitt}_0(M)$에 속한다. 아이디얼의 유한 곱과 거듭제곱의 (3)에 의해 $\operatorname{Ann}_R(M)^m \subseteq \operatorname{Fitt}_0(M)$이다.

오른쪽 포함: 모든 열이 $x$의 관계인 $B$의 $m$차 소행렬식은, $B$의 열 $m$개로 이루어진 $m \times m$ 행렬 $H$의 행렬식이다. $H$의 열이 관계이므로 $H^T$의 모든 행 $j$에서 $\sum_{k=1}^{m} (H^T)_{j,k}\, x_k = 0_M$이고, [[adjugate-over-a-commutative-ring|가환환 위의 수반행렬]]의 (6)에 의해 모든 $k$에서 $(\det H^T)x_k = 0_M$이다. $\det H^T = \det H$이므로 $\det H \in \operatorname{Ann}_R(M)$이다(순환 가군과 소멸 아이디얼의 (2)). 따라서 $\mathfrak{d}_m(B) \subseteq \operatorname{Ann}_R(M)$이다.

마지막 문장: $\operatorname{Fitt}_0(M) = R$이면 $\operatorname{Ann}_R(M) = R$이고, 이것은 정확히 $M$이 영가군일 때이다(순환 가군과 소멸 아이디얼의 (1)). 거꾸로는 $m = 0$의 경우이다.

**(2)의 증명.** $\varphi : M \to N$이 전사인 $R$-준동형이고 $x = x_1, \dots, x_m$($m \ge 1$)이 $M$을 생성한다고 하자. $\varphi(x_1), \dots, \varphi(x_m)$은 $N$을 생성하고, $x$의 관계는 모두 이 열의 관계이다. 따라서 모든 열이 $x$의 관계인 행렬 $B$는 $\operatorname{Fitt}_j(N)$을 정할 때에도 쓰이고, $\mathfrak{d}_{m-j}(B) \subseteq \operatorname{Fitt}_j(N)$이다.

**(3)의 (i)의 증명.** 완전열의 준동형을 $\varphi : M' \to P$, $\psi : P \to M''$이라 하자. $x = x_1, \dots, x_m$이 $M'$을, $y = y_1, \dots, y_n$이 $M''$을 생성하고 $m, n \ge 1$이라 하자. $\psi$는 전사이므로 $\psi(\tilde{y}_q) = y_q$인 $\tilde{y}_1, \dots, \tilde{y}_n \in P$를 잡는다.

길이 $m + n$인 열 $z = \varphi(x_1), \dots, \varphi(x_m), \tilde{y}_1, \dots, \tilde{y}_n$은 $P$를 생성한다. 실제로 $w \in P$이면 $\psi(w) = \sum_q c_q y_q$인 $c \in R^n$이 있고, $w - \sum_q c_q \tilde{y}_q \in \operatorname{Ker} \psi = \operatorname{Ran} \varphi$이므로 이 원소는 $\varphi(x_1), \dots, \varphi(x_m)$의 일차결합이다. 따라서 $P$는 유한생성이다.

$a \in \operatorname{Fitt}_i(M')$, $b \in \operatorname{Fitt}_j(M'')$이라 하자. 모든 열이 $x$의 관계인 $B$와 모든 열이 $y$의 관계인 $C$로서 $a \in \mathfrak{d}_{m-i}(B)$, $b \in \mathfrak{d}_{n-j}(C)$인 것이 있다. $c$가 $C$의 열이면 $\psi\bigl(\sum_q c_q \tilde{y}_q\bigr) = 0$이므로 $\sum_q c_q \tilde{y}_q = -\sum_p e_p\, \varphi(x_p)$인 $e \in R^m$이 있다. 곧 처음 $m$개의 성분이 $e$이고 나머지가 $c$인 $R^{m+n}$의 원소는 $z$의 관계이다. $C$의 열마다 이런 $e$를 하나씩 잡아 열로 놓은 행렬을 $E$라 하면, (가)의 $H$의 모든 열은 $z$의 관계이다. (가)에 의해
$$
\begin{aligned}
ab &\in \mathfrak{d}_{m-i}(B)\,\mathfrak{d}_{n-j}(C) \\
&\subseteq \mathfrak{d}_{(m+n)-(i+j)}(H) \\
&\subseteq \operatorname{Fitt}_{i+j}(P)
\end{aligned}
$$
이다. 아이디얼의 곱의 (1)에 의해 주장이 나온다.

**(3)의 (ii)의 증명.** $x$를 $(x, 0)$으로 보내는 $M \to M \oplus N$과 $(x, y)$를 $y$로 보내는 $M \oplus N \to N$은 짧은 완전열 $0 \to M \to M \oplus N \to N \to 0$을 이룬다. $0 \le i \le j$이면 (i)에 의해 $\operatorname{Fitt}_i(M)\,\operatorname{Fitt}_{j-i}(N) \subseteq \operatorname{Fitt}_j(M \oplus N)$이다. 따라서 오른쪽이 왼쪽에 포함된다.

반대 포함을 보인다. $x_1, \dots, x_m$이 $M$을, $y_1, \dots, y_n$이 $N$을 생성하고 $m, n \ge 1$이라 하자. 길이 $m + n$인 열 $z = (x_1, 0), \dots, (x_m, 0), (0, y_1), \dots, (0, y_n)$은 $M \oplus N$을 생성한다. $H$가 모든 열이 $z$의 관계인 행렬이고 $a \in \mathfrak{d}_K(H)$, $K = m + n - j$라 하자.

$K \le 0$이면 $j \ge m + n$이므로 $\operatorname{Fitt}_m(M) = R$이고 $\operatorname{Fitt}_{j-m}(N) = R$이다. 따라서 오른쪽의 합은 $R$이다. $K \ge 1$이라 하자. $H$의 각 열의 처음 $m$개의 성분은 $x$의 관계이고 나머지 $n$개는 $y$의 관계이다. 앞부분들을 열로 놓은 행렬을 $B$, 뒷부분들을 열로 놓은 행렬을 $C$라 하면, $H$의 모든 열은 코시–비네 항목의 (8)의 $B \oplus C$의 두 열의 합이다. 그 항목의 (5)의 (iii)과 (8)에 의해
$$
\begin{aligned}
\mathfrak{d}_K(H) &\subseteq \mathfrak{d}_K(B \oplus C) \\
&= \mathfrak{d}_0(B)\,\mathfrak{d}_K(C) \\
&\quad + \cdots + \mathfrak{d}_K(B)\,\mathfrak{d}_0(C)
\end{aligned}
$$
이다. 항 $\mathfrak{d}_t(B)\,\mathfrak{d}_{K-t}(C)$($0 \le t \le K$)를 보자. $t > m$이면 $\mathfrak{d}_t(B) = \{0\}$이고 $K - t > n$이면 $\mathfrak{d}_{K-t}(C) = \{0\}$이므로 이 항은 $\{0\}$이다. $t \le m$이고 $K - t \le n$이라 하고 $i = m - t$로 두면 $i \ge 0$이고 $j - i = n - (K - t) \ge 0$이다. 이때 $\mathfrak{d}_t(B) \subseteq \operatorname{Fitt}_i(M)$, $\mathfrak{d}_{K-t}(C) \subseteq \operatorname{Fitt}_{j-i}(N)$이므로 이 항은 오른쪽의 합에 포함된다.

**(4)의 (i)의 증명.** $\eta(\operatorname{Fitt}_j(M))$이 생성한 $S$의 아이디얼을 $L$이라 하자. $B$가 $R$ 위의 행렬이고 $k$가 정수이면, $\mathfrak{d}_k(\eta(B))$는 $\eta(\mathfrak{d}_k(B))$가 생성한 아이디얼이다. $k \le 0$이면 $1 \in \eta(R)$이므로 둘 다 $S$이고, $k$가 행이나 열의 개수보다 크면 둘 다 $\{0\}$이다. 나머지 경우에는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\eta(B)$의 $k$차 소행렬식이 $B$의 $k$차 소행렬식의 상이고, 두 아이디얼은 모두 이 상들로 생성된다.

$x = x_1, \dots, x_m$($m \ge 1$)이 $M$을 생성한다고 하자. $1 \otimes x_1, \dots, 1 \otimes x_m$은 $S \otimes_R M$을 생성한다(스칼라의 확대의 (4)). 이 열을 $1 \otimes x$로 쓴다.

$a \in \operatorname{Fitt}_j(M)$이고 $a \in \mathfrak{d}_{m-j}(B)$, $B$의 모든 열이 $x$의 관계라 하자. $b$가 $B$의 열이면
$$
\sum_{i=1}^{m} \eta(b_i)(1 \otimes x_i) = 1 \otimes \sum_{i=1}^{m} b_i x_i = 0
$$
이므로 $\eta(B)$의 모든 열은 $1 \otimes x$의 관계이다. 따라서 $\eta(a) \in \mathfrak{d}_{m-j}(\eta(B)) \subseteq \operatorname{Fitt}_j(S \otimes_R M)$이고, $L \subseteq \operatorname{Fitt}_j(S \otimes_R M)$이다.

거꾸로 $H$가 모든 열이 $1 \otimes x$의 관계인 $S$ 위의 행렬이라 하자. $H$의 각 열이 $\eta(c)$($c$는 $x$의 관계)들의 $S$-일차결합임을 보인다. $\alpha : R^m \to M$을 $x$의 일차결합 사상([[independence-and-basis-of-modules|가군의 일차독립과 기저]]), $\iota : K \to R^m$을 $K = \operatorname{Ker} \alpha$의 포함 함수라 하자. $K$는 $x$의 관계 전체이고 $K \to R^m \to M \to 0$은 완전열이므로, 스칼라의 확대의 (2)의 (iii)에 의해
$$
\begin{aligned}
S \otimes_R K &\xrightarrow{i_S \otimes \iota} S \otimes_R R^m \\
&\xrightarrow{i_S \otimes \alpha} S \otimes_R M \to 0
\end{aligned}
$$
도 완전열이다. $d \in S^m$이 $1 \otimes x$의 관계이면 $i_S \otimes \alpha$는 $\sum_i d_i(1 \otimes e_i)$를 $\sum_i d_i(1 \otimes x_i) = 0$으로 보낸다. 따라서 이 원소는 $S \otimes_R K$의 원소의 상이고, 유한 개의 $s_l \in S$, $c_l \in K$로
$$
\begin{aligned}
&\sum_{i=1}^{m} d_i(1 \otimes e_i) \\
&\quad = \sum_l s_l(1 \otimes c_l) \\
&\quad = \sum_{i=1}^{m} \Bigl(\sum_l s_l\,\eta\bigl((c_l)_i\bigr)\Bigr)(1 \otimes e_i)
\end{aligned}
$$
로 쓰인다. $1 \otimes e_1, \dots, 1 \otimes e_m$은 $S \otimes_R R^m$의 기저이므로(스칼라의 확대의 (5)) $d = \sum_l s_l\,\eta(c_l)$이다.

$H$의 열은 유한 개이므로, 거기에 쓰인 $x$의 관계를 모두 열로 놓고 관계 $0$을 하나 덧붙인 행렬 $B$를 잡으면 $H$의 모든 열은 $\eta(B)$의 열의 결합이다. 코시–비네 항목의 (5)의 (iii)에 의해 $\mathfrak{d}_{m-j}(H) \subseteq \mathfrak{d}_{m-j}(\eta(B))$이고, 오른쪽은 $\eta(\mathfrak{d}_{m-j}(B))$가 생성하므로 $L$에 포함된다. 따라서 $\operatorname{Fitt}_j(S \otimes_R M) \subseteq L$이다.

**(4)의 (ii)의 증명.** [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (1)에 의해 $T^{-1}M \cong T^{-1}R \otimes_R M$이므로, 정의 항목의 (2)의 (ii)와 (i)에 의해 $\operatorname{Fitt}_j(T^{-1}M)$은 $a \in \operatorname{Fitt}_j(M)$에 대한 $\frac{a}{1}$들이 생성한 $T^{-1}R$의 아이디얼이다. $T^{-1}\operatorname{Fitt}_j(M)$은 이 원소들을 갖는 아이디얼이고(분수환의 아이디얼과 소 아이디얼의 (1)의 (i)), 그 원소는 모두 $\frac{a}{t} = \frac{1}{t} \cdot \frac{a}{1}$ 꼴이다. 따라서 둘은 같다.

**(5)의 증명.** (i) $n = 0$이면 $R^0$은 영가군이므로 모든 $j$에서 $R$이다. $n \ge 1$이면 $n \times 1$ 영행렬 $O$는 $R^n$의 제시이고([[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (5)의 (i)), 정의 항목의 (3)의 (i)에 의해 $\operatorname{Fitt}_j(R^n) = \mathfrak{d}_{n-j}(O)$이다. $n - j \ge 1$이면 $\{0\}$이고 $n - j \le 0$이면 $R$이다.

(ii) $R/I$는 길이 $1$인 열 $1 + I$로 생성된다. $c \in R$에 대하여 $c(1 + I) = c + I$이므로 $c$가 이 열의 관계인 것은 정확히 $c \in I$일 때이다. 관계를 열로 갖는 행렬은 성분이 $I$에 속하는 $1 \times n$ 행렬이고, 그 $\mathfrak{d}_1$은 성분들로 생성한 아이디얼이므로 $I$에 포함된다. 거꾸로 $c \in I$이면 $c \in \mathfrak{d}_1\begin{pmatrix} c \end{pmatrix}$이다. 따라서 $\operatorname{Fitt}_0(R/I) = I$이다. $j \ge 1$이면 정의 항목의 (4)에 의해 $R$이다.

(iii) (3)의 (ii)와 (ii)를 쓴다. $\operatorname{Fitt}_0$은 $IJ$이고, $\operatorname{Fitt}_1$은 $I R + R J = I + J$이다. $j \ge 2$이면 정의 항목의 (4)에 의해 $R$이다.

**(6)의 증명.** (i) $M$이 길이 $j$인 열로 생성되면 정의 항목의 (4)에 의해 $\operatorname{Fitt}_j(M) = R$이다. 거꾸로 $\operatorname{Fitt}_j(M) = R$이라 하자. $M$을 생성하는 열의 길이 가운데 가장 작은 것을 $m$이라 하고 그런 열 $x_1, \dots, x_m$을 잡는다. $m \le j$이면 $0_M$을 $j - m$개 덧붙여 길이 $j$인 생성하는 열을 얻는다. $m > j$라 하고 모순을 보인다. $m \ge 1$이고 $1 \in \operatorname{Fitt}_j(M)$이므로, 모든 열이 $x$의 관계이고 $1 \in \mathfrak{d}_{m-j}(B)$인 $B$가 있다. $\mathfrak{m} = R - R^{\times}$라 하자. 가역원과 $R^{\times}$는 [[field|가역원과 체]]의 것이고, 국소환의 정의에 의해 $\mathfrak{m}$은 아이디얼이다. $B$의 모든 성분이 $\mathfrak{m}$에 속하면, $m - j \ge 1$이므로 $B$의 $(m - j)$차 소행렬식은 첫째 열 전개에 의해 $\mathfrak{m}$에 속하고 $\mathfrak{d}_{m-j}(B) \subseteq \mathfrak{m}$이다. $1 \notin \mathfrak{m}$이므로 모순이다. 따라서 $B$의 어떤 성분 $u = b_{p,q}$가 가역원이다. $B$의 $q$번째 열이 관계이므로
$$
x_p = -\sum_{i \ne p} u^{-1} b_{i,q}\, x_i
$$
이고, $x_p$를 뺀 길이 $m - 1$인 열이 $M$을 생성한다. 이것은 $m$이 가장 작다는 것에 어긋난다. 둘째 문장은 첫째 문장에서 바로 나온다.

(ii) $T = R - \mathfrak{p}$라 하면 $M_{\mathfrak{p}} = T^{-1}M$이고 $R_{\mathfrak{p}}$는 국소환이다(국소환의 (4)). (i)과 (4)의 (ii)에 의해 $M_{\mathfrak{p}}$가 길이 $j$인 열로 생성되는 것은 정확히 $T^{-1}\operatorname{Fitt}_j(M) = R_{\mathfrak{p}}$일 때이고, 분수환의 아이디얼과 소 아이디얼의 (2)에 의해 이것은 정확히 $\operatorname{Fitt}_j(M) \cap T \ne \emptyset$, 곧 $\operatorname{Fitt}_j(M) \not\subseteq \mathfrak{p}$일 때이다.

**(7)의 증명.** (i) 먼저 $r = 0$일 때, $0 \le j \le s$이면 $\operatorname{Fitt}_j(\mathcal{Z}(d_1, \dots, d_s; 0)) = (d_1 \cdots d_{s-j})D$이고 $j \ge s$이면 $D$임을 $s$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $s = 0$이면 영가군이므로 모두 $D$이다. $s \ge 1$이고 $s - 1$에서 성립한다고 하자. $d_1, \dots, d_{s-1}$도 구조 정리의 조건을 만족한다. $N = \mathcal{Z}(d_1, \dots, d_{s-1}; 0)$으로 두면 가군의 유한 직합의 (9)의 (i)에 의해 $\mathcal{Z}(d_1, \dots, d_s; 0) \cong N \oplus D/d_sD$이다. (5)의 (ii)에 의해 $D/d_sD$의 피팅 아이디얼은 $j = 0$에서 $d_sD$, $j \ge 1$에서 $D$이다. (3)의 (ii)에서 $j = 0$이면
$$
(d_1 \cdots d_{s-1})D \cdot d_sD = (d_1 \cdots d_s)D
$$
이다. $j \ge 1$이면 $\operatorname{Fitt}_i(N)$이 $i$와 함께 커지므로
$$
\begin{aligned}
&\operatorname{Fitt}_j(N \oplus D/d_sD) \\
&\quad = \operatorname{Fitt}_{j-1}(N) + d_s \operatorname{Fitt}_j(N)
\end{aligned}
$$
이다. 여기서 $d_s \operatorname{Fitt}_j(N)$은 주 아이디얼 $d_sD$와의 곱이다. $j \ge s$이면 $\operatorname{Fitt}_{j-1}(N) = D$이다. $1 \le j \le s - 1$이면 $\operatorname{Fitt}_{j-1}(N) = (d_1 \cdots d_{s-j})D$이고 $\operatorname{Fitt}_j(N) = (d_1 \cdots d_{s-j-1})D$이다. $d_{s-j} \mid d_s$이므로 둘째 항 $(d_1 \cdots d_{s-j-1} d_s)D$는 첫째 항에 포함되고, 합은 $(d_1 \cdots d_{s-j})D$이다.

이제 $r$가 임의라 하고 $N = \mathcal{Z}(d_1, \dots, d_s; 0)$으로 두자. 가군의 유한 직합의 (9)의 (ii)에 의해 $M \cong N \oplus D^r$이다. (5)의 (i)에 의해 $\operatorname{Fitt}_{j-i}(D^r)$은 $j - i < r$이면 $\{0\}$이고 $j - i \ge r$이면 $D$이다. (3)의 (ii)에 의해 $\operatorname{Fitt}_j(M)$은 $j < r$이면 $\{0\}$이고, $j \ge r$이면 $0 \le i \le j - r$인 $i$에 걸친 $\operatorname{Fitt}_i(N)$의 합, 곧 $\operatorname{Fitt}_{j-r}(N)$이다. 앞의 계산을 넣는다.

(ii) $D$는 [[integral-domain|정역]]이고 $d_t$가 모두 $0$이 아니므로 $j \ge r$이면 $\operatorname{Fitt}_j(M) \ne \{0\}$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (7)). $0 \le i < s$이면 $d_1 \cdots d_{s-i}$는 가역원이 아닌 $d_1$의 배수이므로 가역원이 아니고 $\operatorname{Fitt}_{r+i}(M) \ne D$이다. 이것으로 두 개수를 얻는다. 식은 (i)에서 $i = s - t$로 둔 것이다. 구조 정리의 조건을 만족하는 $d'_1, \dots, d'_s$와 $r$도 같은 피팅 아이디얼을 준다고 하자. $P_t = d_1 \cdots d_t$, $P'_t = d'_1 \cdots d'_t$로 두면 모든 $t \in \{0, \dots, s\}$에서 $P_tD = P'_tD$이므로, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $P'_t = u_t P_t$인 가역원 $u_t$가 있다. $t \ge 1$이면 $u_t P_{t-1} d_t = P'_t = P'_{t-1} d'_t = u_{t-1} P_{t-1} d'_t$이고, $P_{t-1} \ne 0$을 소거하면 $u_t d_t = u_{t-1} d'_t$이다. 따라서 $d_t$와 $d'_t$는 연관원이다.

**(8)의 증명.** [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 $G \cong \mathcal{Z}(d_1, \dots, d_s; r)$이고, 여기의 $d$, $r$는 구조 정리의 조건을 만족한다. 그 항목의 (5)에 의해 $G$가 유한군인 것은 정확히 $r = 0$일 때이고 그때 $|G| = d_1 \cdots d_s$이다. $r = 0$이면 (7)의 (i)에 의해 $\operatorname{Fitt}_0(G) = (d_1 \cdots d_s)\mathbb{Z}$이고, $r \ge 1$이면 $\{0\}$이다.
:::

[[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (3)은 $s$, $r$와 연관원의 차이를 뺀 각 $d_i$가 $M$으로 정해진다고 말합니다. 위의 증명에서는 그 결과를 쓰지 않았으므로 (7)의 (ii)는 이 유일성의 다른 증명이기도 합니다. 유한 아벨군은 [[finitely-generated-and-finite-abelian-groups|유한생성]]이므로 (8)은 모든 유한 아벨군에 쓸 수 있습니다.

## 예시와 반례

:::example[ℤ₂ ⊕ ℤ₆ 과 자유 부분을 더한 것]
$G = \mathbb{Z}_2 \oplus \mathbb{Z}_6$은 $\mathcal{Z}(2, 6; 0)$입니다. $\operatorname{Fitt}_0(G) = 12\mathbb{Z}$, $\operatorname{Fitt}_1(G) = 2\mathbb{Z}$, $\operatorname{Fitt}_2(G) = \mathbb{Z}$입니다. (5)의 (iii)으로 계산해도 $2\mathbb{Z} \cdot 6\mathbb{Z} = 12\mathbb{Z}$, $2\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$로 같습니다. $\operatorname{Ann}_{\mathbb{Z}}(G) = 6\mathbb{Z}$이므로 (1)은 $36\mathbb{Z} \subseteq 12\mathbb{Z} \subseteq 6\mathbb{Z}$이고, 두 포함 모두 등호가 아닙니다.

$G \oplus \mathbb{Z} \cong \mathcal{Z}(2, 6; 1)$에서는 번호가 하나씩 밀려 $\operatorname{Fitt}_0, \operatorname{Fitt}_1, \operatorname{Fitt}_2, \operatorname{Fitt}_3$이 차례로 $\{0\}$, $12\mathbb{Z}$, $2\mathbb{Z}$, $\mathbb{Z}$입니다.
:::

:::example[두 변수 다항식환의 아이디얼]
$F$가 체이고 $R = F[X, Y]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이며 $\mathfrak{n} = XR + YR$라 합시다. $R$-가군 $\mathfrak{n}$은 $X$, $Y$로 생성됩니다. $pX + qY = 0$이면 $pX = -qY$의 모든 항이 $X$와 $Y$로 함께 나누어지므로 $p = cY$인 $c \in R$가 있고, $q = -cX$입니다. 관계는 모두 $(Y, -X)$의 배수이므로 $\begin{pmatrix} Y \\ -X \end{pmatrix}$가 $\mathfrak{n}$의 제시입니다. 따라서
$$
\begin{aligned}
\operatorname{Fitt}_0(\mathfrak{n}) &= \{0\}, \\
\operatorname{Fitt}_1(\mathfrak{n}) &= \mathfrak{n}, \\
\operatorname{Fitt}_2(\mathfrak{n}) &= R
\end{aligned}
$$
입니다. $\operatorname{Fitt}_1(\mathfrak{n}) \ne R$이므로 $\mathfrak{n}$은 원소 하나로 생성되지 않습니다. (6)의 (ii)는 더 많은 것을 말합니다. $\mathfrak{n}$을 포함하지 않는 소 아이디얼 $\mathfrak{p}$에서는 $\mathfrak{n}_{\mathfrak{p}}$가 원소 하나로 생성되고, $\mathfrak{p} = \mathfrak{n}$에서는 그렇지 않습니다.
:::

:::counterexample[완전열의 포함에서 등호가 성립하지 않는 경우]
위의 $R = F[X, Y]$와 $\mathfrak{n}$에 대하여 짧은 완전열
$$
0 \to \mathfrak{n}/\mathfrak{n}^2 \to R/\mathfrak{n}^2 \to R/\mathfrak{n} \to 0
$$
을 봅니다. $(p, q)$를 $pX + qY + \mathfrak{n}^2$으로 보내는 전사 $R^2 \to \mathfrak{n}/\mathfrak{n}^2$의 핵은 $p$와 $q$의 상수항이 모두 $0$인 쌍 전체이므로 $\mathfrak{n}/\mathfrak{n}^2 \cong R/\mathfrak{n} \oplus R/\mathfrak{n}$이고, (5)에 의해 $\operatorname{Fitt}_0(\mathfrak{n}/\mathfrak{n}^2) = \mathfrak{n}^2$입니다. 그러므로 (3)의 (i)의 왼쪽은 $\mathfrak{n}^2 \mathfrak{n} = \mathfrak{n}^3$이고 오른쪽은 $\operatorname{Fitt}_0(R/\mathfrak{n}^2) = \mathfrak{n}^2$입니다. $\mathfrak{n}^3$의 원소에는 차수가 $3$보다 작은 항이 없으므로 $X^2 \in \mathfrak{n}^2$은 $\mathfrak{n}^3$에 속하지 않습니다.
:::

:::counterexample[국소환이 아니면 Fitt₁ = R 이어도 원소 하나로 생성되지 않을 수 있다]
[[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 환 $\mathcal{O}_{-5} = \{a + b\sqrt{-5} : a, b \in \mathbb{Z}\}$와 아이디얼 $P = (2, 1 + \sqrt{-5})$를 봅니다. 생성하는 열 $2$, $1 + \sqrt{-5}$에 대하여
$$
\begin{aligned}
&(1 + \sqrt{-5}) \cdot 2 - 2 \cdot (1 + \sqrt{-5}) = 0, \\
&3 \cdot 2 - (1 - \sqrt{-5})(1 + \sqrt{-5}) = 0
\end{aligned}
$$
이므로 $(1 + \sqrt{-5}, -2)$와 $(3, -1 + \sqrt{-5})$는 관계입니다. 두 관계를 열로 놓은 행렬의 성분에 $-2$와 $3$이 있으므로 $1 = 3 + (-2) \in \operatorname{Fitt}_1(P)$이고 $\operatorname{Fitt}_1(P) = \mathcal{O}_{-5}$입니다. 그러나 $P$는 주 아이디얼이 아니므로(류군 항목의 (4)를 $I = \mathcal{O}_{-5}$에 씁니다) 원소 하나로 생성되지 않습니다. (6)의 (ii)에 의해 모든 소 아이디얼 $\mathfrak{p}$에서 $P_{\mathfrak{p}}$는 원소 하나로 생성됩니다.
:::

## 확인 질문

:::check[ℤ₄ 와 ℤ₂ ⊕ ℤ₂ 를 피팅 아이디얼로 구별할 수 있나요?]
**답.** $\operatorname{Fitt}_0$은 둘 다 $4\mathbb{Z}$이므로 구별하지 못합니다. $\operatorname{Fitt}_1$은 $\mathbb{Z}_4$에서 $\mathbb{Z}$이고 $\mathbb{Z}_2 \oplus \mathbb{Z}_2$에서 $2\mathbb{Z} + 2\mathbb{Z} = 2\mathbb{Z}$이므로 구별합니다. (7)의 (ii)에 의해 유한생성 아벨군은 피팅 아이디얼 전체로 동형을 빼고 정해집니다.
:::

:::check[체 F 위의 n차원 벡터공간 V 의 피팅 아이디얼은 무엇인가요?]
**답.** $V \cong F^n$이므로 (5)의 (i)에 의해 $j < n$이면 $\{0\}$, $j \ge n$이면 $F$입니다. $F$의 아이디얼은 $\{0\}$과 $F$뿐이고, 바뀌는 자리가 차원입니다. $F$는 국소환이므로 (6)의 (i)로도 같은 답이 나옵니다.
:::

:::check[M 이 유한생성이고 a₁, …, aₘ 이 M 의 원소를 모두 0 으로 만들면 곱 a₁⋯aₘ 은 언제 Fitt₀(M) 에 속하나요?]
**답.** $M$이 길이 $m$인 열로 생성되면 (1)에 의해 속합니다. 생성원의 개수가 $m$보다 많으면 속하지 않을 수 있습니다. $M = \mathbb{Z}_2 \oplus \mathbb{Z}_2$이고 $m = 1$, $a_1 = 2$이면 $2 \notin 4\mathbb{Z} = \operatorname{Fitt}_0(M)$입니다.
:::
