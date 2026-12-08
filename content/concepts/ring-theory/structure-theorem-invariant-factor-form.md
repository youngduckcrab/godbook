---
title: 유한생성 가군의 구조 정리(불변 인자 꼴)
title_en: Structure Theorem for Finitely Generated Modules (Invariant Factor Form)
aliases: [구조 정리, 유한생성 가군의 분류, 불변 인자 꼴, 유클리드 정역 위의 유한생성 가군, structure theorem for finitely generated modules, invariant factor form, classification of finitely generated modules over a Euclidean domain]
kind: theorem
field: ring-theory
msc: ["13C05", "13F10"]
level: undergrad
summary: 유클리드 정역 D 위의 유한생성 가군 M 은, 0 이 아니고 가역원이 아니며 d₁ | d₂ | ⋯ | d_s 인 원소들에 대한 D/d₁D, …, D/d_sD 와 r 개의 D 의 직합과 동형이다. M 을 제시하는 행렬의 스미스 표준형에서 가역원이 아닌 영이 아닌 대각성분이 d_i 이고, 행의 수에서 영이 아닌 대각성분의 개수를 뺀 것이 r 이다. 이 직합에서 꼬임 부분가군은 앞의 s 개 성분이고 그 몫은 Dʳ 이므로, M 의 꼬임 부분가군은 D/d_iD 들의 직합과 동형이고 M/M_tor ≅ Dʳ 이다. r = 0 이면 마지막 d_s 가 M 의 소멸 아이디얼을 생성한다.
requires: [set, subset, function, injective-surjective-bijective, mathematical-induction, ring, integral-domain, field, ideal, polynomial-ring, divisibility-in-integral-domains, euclidean-domain, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, direct-sum-of-modules, internal-direct-sum-of-submodules, finitely-generated-module-is-quotient-of-free, matrix-over-a-ring, smith-normal-form, cokernel-of-a-matrix, finitely-generated-module-is-finitely-presented, cokernel-of-a-diagonal-matrix, torsion-submodule, ring-examples]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Module Presented in Smith Normal Form'(lem-snf-pres), source/main.ptx:17374–17381; 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff), 17383–17414; 'Invariant Factors'(def-invariant-factors), 17416–17427; 그 뒤의 remark, 17429–17433. Smith Normal Form 절: 'Smith Normal Form'(thm-snf), 16997–17003. Finitely Presented Modules 절의 Module Presentations 소절: '$R$-Module Presentation'(def-module-presentation) 뒤의 예, 16443–16458. Canonical Forms 장, The Cayley-Hamilton Theorem 절: 'Cayley-Hamilton Theorem'(thm-cayley-hamilton)의 (2)의 증명, 18285–18292. Group Products 장, Finitely Generated Abelian Groups 절: 'Fundamental Theorem of Finitely Generated Abelian Groups (FTFGAG)'(thm-ftfgag), 9751–9819. Qualifying Exams 부록의 June 2023 절 Section II 'Problem 6', 23520–23554; January 2023 절 Section I 'Problem 3', 23750–23801"
    checked: original
    note: "출처 'Classification of Finitely Generated Modules over a PID using Invariant Factors' 는 주 아이디얼 정역 R 위의 유한생성 가군에 대하여 r ≥ 0, k ≥ 0 과 d_1 | d_2 | ⋯ | d_k 인 영이 아니고 가역원이 아닌 원소가 있어 M ≅ R^r ⊕ R/(d_1) ⊕ ⋯ ⊕ R/(d_k) 라고 진술한다(17387–17393). 출처는 자유 부분 R^r 을 앞에 쓰고, 이 항목은 대각행렬의 여핵에서 나오는 차례대로 뒤에 쓴다. 출처의 증명은 제시 행렬 A 를 'Smith Normal Form'(thm-snf)으로 대각 꼴 B 로 바꾸는데(17399), thm-snf 는 R 이 유클리드 정역이라고 가정한다(17001). 그래서 출처의 증명이 실제로 다루는 것은 유클리드 정역이고, 이 항목은 진술도 유클리드 정역에서 한다. 증명의 17399 는 B 의 대각성분을 b_1, …, b_ℓ 로 두고 'b_1 | b_2 | ⋯ | b_k' 라고 적어 ℓ 과 k 를 섞어 쓰며, 17403 의 R^r 에서 r 을 정하지 않는다. 이 항목의 (1)은 r 을 행의 수에서 영이 아닌 대각성분의 개수를 뺀 것으로, s 를 가역원이 아닌 영이 아닌 대각성분의 개수로 정한다. 출처는 가역원인 대각성분을 'if u is a unit, then R/(u) ≅ (0)' 으로 지운다(17407–17408). 출처의 진술은 유일성('Moreover r and k are uniquely determined by M')을 함께 주장하는데, 증명은 하나의 제시 행렬 A 에서 정해진다고만 말하고(17400) 같은 가군의 두 제시를 잇지 않는다. 이 항목은 존재만 진술하고 유일성은 '가군의 불변 인자의 유일성' 항목에서 셈 불변량으로 증명한다. 출처의 remark 는 M 이 자유 부분가군 R^r 과 'torsion submodule Tor(M) = R/(d_1) ⊕ ⋯ ⊕ R/(d_k)' 로 나뉜다고 말하며(17431), (4)와 (5)가 이것을 꼬임 부분가군의 정의로 확인한 것이다. 출처 'Invariant Factors' 는 이 꼴의 동형이 있을 때 M 이 'free rank r and invariant factors d_1, …, d_k' 를 갖는다고 정의한다(17419–17422). 군의 장의 'Fundamental Theorem of Finitely Generated Abelian Groups (FTFGAG)'(9751–9819)는 D = ℤ 인 경우를 증명 없이 진술하는데, 불변 인자를 n_{i+1} | n_i 로 큰 것부터 적는다(9782). 자격시험 부록의 June 2023 절 Section II 'Problem 6' 의 풀이(23532–23541)는 정사각 정수 행렬이 제시하는 아벨군을 스미스 표준형의 대각성분으로 읽으며, (1)을 그 경우에 쓴 것과 같다. 확인 질문 'ℤ-가군 ℤ/6ℤ를 1 × 1 행렬 (6)으로 제시하면 (1)의 s, r, d₁은 무엇인가?' 는 출처의 '$R$-Module Presentation' 뒤 예(16443–16458)가 ℤ/6 을 1 × 1 행렬 [6] 으로 제시하는 것과 같은 대상이다. (6)의 소멸 아이디얼은, Cayley-Hamilton Theorem 의 (2)의 증명(18290–18291)이 F[x]/(f_1) ⊕ ⋯ ⊕ F[x]/(f_s) 의 소멸 아이디얼이 f_s 로 생성된다고 적는 것과 같은 사실이고, 자격시험 부록의 January 2023 절 Section I 'Problem 3'(23750–23801)의 풀이가 유한 아벨군의 지수가 가장 큰 불변 인자 n_1 이라고 보이는 것(23776–23781)과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. $D$-가군, 영가군, $D$-가군 $D$와 $D^n$은 [[module|가군]]과 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 부분가군은 [[submodule|부분가군]]의 뜻이며, 유한생성 가군과 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 몫가군과 $D$-가군 $D/dD$는 [[quotient-module|몫가군]]의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ann}_D$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, 꼬임 원소와 $M_{\mathrm{tor}}$는 [[torsion-submodule|꼬임 부분가군]]의 것이다. 직합 $\bigoplus$, 성분, 사영 $\operatorname{pr}_k$는 가군의 유한 직합의 것이고, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 행렬의 여핵, 제시, 스미스 표준형과 그 영이 아닌 대각성분은 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]와 [[smith-normal-form|스미스 표준형의 존재]]의 것이다. 가역원은 [[field|가역원과 체]]의 것이고, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이다.

**구조 정리의 꼴.** $s$, $r$가 $0$ 이상인 정수이고 $d_1, \dots, d_s$가 $D$의 원소의 열이라 하자($s = 0$이면 빈 열). 길이 $s + r$인 $D$-가군의 열 $Z_1, \dots, Z_{s+r}$을 $1 \le i \le s$이면 $Z_i = D/d_iD$, $1 \le j \le r$이면 $Z_{s+j} = D$로 정하고, 그 직합을
$$
\mathcal{Z}(d_1, \dots, d_s; r) = \bigoplus_{k=1}^{s+r} Z_k
$$
로 쓴다. 열 $d_1, \dots, d_s$를 $d$로 줄여 $\mathcal{Z}(d; r)$로도 쓴다. 가군의 유한 직합의 (3)에 의해 $s = 0$이면 $\mathcal{Z}(d; r) = D^r$이고, $s = r = 0$이면 영가군이다.

**구조 정리의 조건.** 열 $d_1, \dots, d_s$와 $r$가 **구조 정리의 조건**을 만족한다는 것은 정확히 $d_1, \dots, d_s$가 모두 $0$이 아니고 가역원이 아니며, $1 \le i < s$인 모든 $i$에서 $d_i \mid d_{i+1}$일 때이다. 이 조건에 $r$는 들어가지 않는다.

다음이 성립한다.

1. (제시에서 읽기) $m$, $n$이 자연수이고 $A \in M_{m \times n}(D)$가 $D$-가군 $M$의 제시라 하자. $S$가 $A$의 스미스 표준형이고 $d'_1, \dots, d'_t$가 그 영이 아닌 대각성분이며, $p$가 [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)의 정수, 곧 $d'_1, \dots, d'_p$는 가역원이고 $d'_{p+1}, \dots, d'_t$는 가역원이 아닌 $0 \le p \le t$라 하자.
   $$
   \begin{aligned}
   s &= t - p, \quad r = m - t, \\
   d_i &= d'_{p+i} \quad (1 \le i \le s)
   \end{aligned}
   $$
   로 두면 $d_1, \dots, d_s$와 $r$는 구조 정리의 조건을 만족하고 $M \cong \mathcal{Z}(d; r)$이다. 이때 $s + r = m - p \le m$이다.
2. (존재) $M$이 유한생성 $D$-가군이면, 구조 정리의 조건을 만족하는 열 $d_1, \dots, d_s$와 $0$ 이상인 정수 $r$로서 $M \cong \mathcal{Z}(d; r)$인 것이 있다.
3. (성분의 개수) $m$이 $0$ 이상인 정수이고 $M$이 길이 $m$인 열로 생성되면, (2)의 $d$, $r$를 $s + r \le m$인 것으로 잡을 수 있다. $M$이 영가군이면 $s = r = 0$으로 잡을 수 있다.
4. (꼬임 부분가군) 열 $d_1, \dots, d_s$의 항이 모두 $0$이 아니라 하고, $N = \mathcal{Z}(d; r)$,
   $$
   \begin{aligned}
   P &= \{z \in N : z_{s+j} = 0 \\
     &\qquad (1 \le j \le r)\}, \\
   Q &= \{z \in N : z_i = 0 \\
     &\qquad (1 \le i \le s)\}
   \end{aligned}
   $$
   으로 두자.
   - (i) $N_{\mathrm{tor}} = P$이다.
   - (ii) 각 $z \in N$을 $j$번째 성분이 $z_{s+j}$인 $D^r$의 원소로 보내는 함수 $N \to D^r$은 전사인 $D$-준동형이고 그 핵은 $P$이다. 따라서 $N/N_{\mathrm{tor}} \cong D^r$이다.
   - (iii) 각 $y \in \mathcal{Z}(d; 0)$을 $1 \le i \le s$에서 $i$번째 성분이 $y_i$이고 나머지 성분이 $0$인 원소로 보내는 함수 $\mathcal{Z}(d; 0) \to N$은 단사인 $D$-준동형이고 그 상은 $P$이다. 각 $w \in D^r$을 $1 \le j \le r$에서 $(s + j)$번째 성분이 $w_j$이고 나머지 성분이 $0$인 원소로 보내는 함수 $D^r \to N$은 단사인 $D$-준동형이고 그 상은 $Q$이다. 따라서 $P \cong \mathcal{Z}(d; 0)$, $Q \cong D^r$이고, $N$은 $P$와 $Q$의 내부 직합이다.
   - (iv) $N$이 꼬임 가군인 것은 정확히 $r = 0$일 때이다. $d_1, \dots, d_s$가 모두 가역원이 아니면, $N$이 꼬임 없는 것은 정확히 $s = 0$일 때이다.
5. ($M$의 꼬임 부분가군) (4)의 $d$, $r$, $P$에 대하여 $\varphi : M \to \mathcal{Z}(d; r)$이 동형사상이면 $\varphi(M_{\mathrm{tor}}) = P$이고,
   $$
   \begin{aligned}
   M_{\mathrm{tor}} &\cong \mathcal{Z}(d; 0), \\
   M/M_{\mathrm{tor}} &\cong D^r
   \end{aligned}
   $$
   이다. 따라서 유한생성 $D$-가군 $M$의 꼬임 부분가군 $M_{\mathrm{tor}}$는 유한생성 가군이고, $M/M_{\mathrm{tor}}$는 어떤 $r \ge 0$에서 $D^r$과 동형이다.
6. (소멸 아이디얼) $d_1, \dots, d_s$와 $r$가 구조 정리의 조건을 만족하고 $M \cong \mathcal{Z}(d; r)$이라 하자. $r \ge 1$이면 $\operatorname{Ann}_D(M) = \{0\}$이다. $r = 0$이고 $s \ge 1$이면 $\operatorname{Ann}_D(M) = d_sD$이다. $r = s = 0$이면 $\operatorname{Ann}_D(M) = D$이다.
7. (정수와 다항식) $D = \mathbb{Z}$이면 (2)의 $d_1, \dots, d_s$를 모두 $2$ 이상인 정수로 잡을 수 있다. $F$가 체이고 $D = F[X]$이면 (2)의 $d_1, \dots, d_s$를 모두 모닉 다항식으로 잡을 수 있다. 두 경우 모두 (3)의 개수 조건을 함께 지킬 수 있다.
:::

:::english
Let $D$ be a Euclidean domain. $D$-modules, the zero module, and the $D$-modules $D$ and $D^n$ are as in the entries on modules and on finite direct sums of modules; submodules are as in the entry on submodules; finitely generated modules and generation are as in the entry on generated submodules. Quotient modules and the $D$-module $D/dD$ are those of the entry on quotient modules, isomorphisms and $\cong$ those of the entry on module homomorphisms, $\operatorname{Ann}_D$ that of the entry on cyclic modules and annihilators, and torsion elements and $M_{\mathrm{tor}}$ those of the entry on the torsion submodule. Direct sums $\bigoplus$, components and projections $\operatorname{pr}_k$ are as in the entry on finite direct sums, and internal direct sums as in the entry on internal direct sums of submodules. The cokernel and presentations of a matrix, Smith normal forms and their nonzero diagonal entries are those of the entries on cokernels of matrices and on the existence of the Smith normal form. Units are as in the entry on units and fields, and divisibility $a \mid b$ is that of (6) of the entry on polynomial rings.

**The structure-theorem form.** Let $s$, $r$ be integers $\ge 0$ and $d_1, \dots, d_s$ a sequence of elements of $D$ (the empty sequence if $s = 0$). Define the sequence of $D$-modules $Z_1, \dots, Z_{s+r}$ of length $s + r$ by $Z_i = D/d_iD$ for $1 \le i \le s$ and $Z_{s+j} = D$ for $1 \le j \le r$, and write its direct sum as
$$
\mathcal{Z}(d_1, \dots, d_s; r) = \bigoplus_{k=1}^{s+r} Z_k.
$$
Abbreviating the sequence $d_1, \dots, d_s$ as $d$, we also write $\mathcal{Z}(d; r)$. By (3) of the entry on finite direct sums, $\mathcal{Z}(d; r) = D^r$ if $s = 0$, and it is the zero module if $s = r = 0$.

**The structure-theorem condition.** The sequence $d_1, \dots, d_s$ together with $r$ satisfies the **structure-theorem condition** precisely when $d_1, \dots, d_s$ are all nonzero nonunits and $d_i \mid d_{i+1}$ for all $1 \le i < s$. The condition does not involve $r$.

The following hold.

1. (Reading off a presentation) Let $m$, $n$ be natural numbers and let $A \in M_{m \times n}(D)$ be a presentation of a $D$-module $M$. Let $S$ be a Smith normal form of $A$ with nonzero diagonal entries $d'_1, \dots, d'_t$, and let $p$ be the integer of (4) of the entry on cokernels of diagonal matrices, that is, $0 \le p \le t$ with $d'_1, \dots, d'_p$ units and $d'_{p+1}, \dots, d'_t$ nonunits. Put
   $$
   \begin{aligned}
   s &= t - p, \quad r = m - t, \\
   d_i &= d'_{p+i} \quad (1 \le i \le s).
   \end{aligned}
   $$
   Then $d_1, \dots, d_s$ and $r$ satisfy the structure-theorem condition and $M \cong \mathcal{Z}(d; r)$. Here $s + r = m - p \le m$.
2. (Existence) If $M$ is a finitely generated $D$-module, there are a sequence $d_1, \dots, d_s$ and an integer $r \ge 0$ satisfying the structure-theorem condition with $M \cong \mathcal{Z}(d; r)$.
3. (Number of summands) If $m$ is an integer $\ge 0$ and $M$ is generated by a sequence of length $m$, the $d$ and $r$ of (2) can be chosen with $s + r \le m$. If $M$ is the zero module, one can take $s = r = 0$.
4. (Torsion submodule) Suppose the terms of $d_1, \dots, d_s$ are all nonzero, and put $N = \mathcal{Z}(d; r)$ and
   $$
   \begin{aligned}
   P &= \{z \in N : z_{s+j} = 0 \\
     &\qquad (1 \le j \le r)\}, \\
   Q &= \{z \in N : z_i = 0 \\
     &\qquad (1 \le i \le s)\}.
   \end{aligned}
   $$
   - (i) $N_{\mathrm{tor}} = P$.
   - (ii) The function $N \to D^r$ sending each $z \in N$ to the element of $D^r$ whose $j$-th component is $z_{s+j}$ is a surjective $D$-homomorphism with kernel $P$. Hence $N/N_{\mathrm{tor}} \cong D^r$.
   - (iii) The function $\mathcal{Z}(d; 0) \to N$ sending each $y$ to the element whose $i$-th component is $y_i$ for $1 \le i \le s$ and whose other components are $0$ is an injective $D$-homomorphism with image $P$. The function $D^r \to N$ sending each $w$ to the element whose $(s + j)$-th component is $w_j$ for $1 \le j \le r$ and whose other components are $0$ is an injective $D$-homomorphism with image $Q$. Hence $P \cong \mathcal{Z}(d; 0)$, $Q \cong D^r$, and $N$ is the internal direct sum of $P$ and $Q$.
   - (iv) $N$ is a torsion module precisely when $r = 0$. If $d_1, \dots, d_s$ are all nonunits, $N$ is torsion-free precisely when $s = 0$.
5. (The torsion submodule of $M$) For $d$, $r$, $P$ as in (4), if $\varphi : M \to \mathcal{Z}(d; r)$ is an isomorphism, then $\varphi(M_{\mathrm{tor}}) = P$ and
   $$
   \begin{aligned}
   M_{\mathrm{tor}} &\cong \mathcal{Z}(d; 0), \\
   M/M_{\mathrm{tor}} &\cong D^r.
   \end{aligned}
   $$
   Hence the torsion submodule $M_{\mathrm{tor}}$ of a finitely generated $D$-module $M$ is finitely generated, and $M/M_{\mathrm{tor}}$ is isomorphic to $D^r$ for some $r \ge 0$.
6. (Annihilator) Let $d_1, \dots, d_s$ and $r$ satisfy the structure-theorem condition and $M \cong \mathcal{Z}(d; r)$. If $r \ge 1$ then $\operatorname{Ann}_D(M) = \{0\}$. If $r = 0$ and $s \ge 1$ then $\operatorname{Ann}_D(M) = d_sD$. If $r = s = 0$ then $\operatorname{Ann}_D(M) = D$.
7. (Integers and polynomials) If $D = \mathbb{Z}$, the $d_1, \dots, d_s$ of (2) can all be chosen to be integers $\ge 2$. If $F$ is a field and $D = F[X]$, the $d_1, \dots, d_s$ of (2) can all be chosen to be monic polynomials. In both cases the bound of (3) can be kept at the same time.
:::

## 직관

유한생성 가군은 생성원과 그 사이의 관계로 정해지고, 관계는 행렬로 적힙니다([[cokernel-of-a-matrix|행렬의 여핵과 제시]]). 유클리드 정역 위에서는 그 행렬을 기본 행·열 연산으로 대각행렬로 바꿀 수 있고([[smith-normal-form|스미스 표준형의 존재]]), 행 연산은 생성원을 바꾸는 일, 열 연산은 관계를 바꾸는 일이라 가군은 그대로입니다. 대각행렬이 말하는 관계는 "$i$번째 생성원의 $d_i$배가 $0$"처럼 생성원마다 따로 떨어져 있으므로, 가군이 $D/d_iD$들과 관계가 없는 생성원 몫의 $D$들로 쪼개집니다.

쪼갠 뒤에는 어느 부분이 꼬임인지가 바로 보입니다. $D/d_iD$의 원소는 모두 $d_i$에 죽고, $D$에서는 영이 아닌 원소가 어떤 영이 아닌 스칼라에도 죽지 않습니다. 그래서 꼬임 원소는 정확히 $D$ 쪽 성분이 모두 $0$인 원소이고, 꼬임 부분가군을 나눈 몫은 $D$ 쪽 성분만 남긴 $D^r$입니다. 꼬임 부분과 자유 부분 $D^r$은 내부 직합으로 나란히 놓입니다.

$d_1 \mid d_2 \mid \cdots \mid d_s$라는 조건 덕분에 마지막 $d_s$ 하나가 모든 $D/d_iD$를 죽입니다. 그래서 자유 부분이 없으면 가군 전체를 죽이는 스칼라는 정확히 $d_s$의 배수입니다.

## 증명

:::proof
**(1)의 증명.** [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)를 $A$, $S$에 쓰자. 그 항목의 $Z'_1, \dots, Z'_m$은 $1 \le i \le t$이면 $D/d'_iD$이고 $t < i \le m$이면 $D$인 열이고, 그 (4)에 의해
$$
\operatorname{Coker} A \cong \bigoplus_{i=1}^{m-p} Z'_{p+i}
$$
이다. 오른쪽은 $i$에서의 값이 $Z'_{p+i}$인 길이 $m - p = s + r$인 열의 직합이다. $1 \le i \le s$이면 $p + i \le t$이므로 $Z'_{p+i} = D/d'_{p+i}D = D/d_iD = Z_i$이고, $s < i \le s + r$이면 $p + i > t$이므로 $Z'_{p+i} = D = Z_i$이다. 그래서 두 열은 같고 오른쪽은 $\mathcal{Z}(d; r)$이다. $A$가 $M$의 제시이므로 $M \cong \operatorname{Coker} A$이고, [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $M \cong \mathcal{Z}(d; r)$이다.

$d_i = d'_{p+i}$는 스미스 표준형의 영이 아닌 대각성분이므로 $0$이 아니고, $p$의 성질에 의해 가역원이 아니며, $1 \le i < s$이면 스미스 표준형의 정의에서 $d'_{p+i} \mid d'_{p+i+1}$, 곧 $d_i \mid d_{i+1}$이다. 마지막으로 $s + r = (t - p) + (m - t) = m - p$이고 $p \ge 0$이다.

**(2)의 증명.** [[finitely-generated-module-is-finitely-presented|유한생성 가군은 행렬의 여핵]]의 (3)에 의해 자연수 $m$, $n$과 $M$의 제시 $A \in M_{m \times n}(D)$가 있다. 스미스 표준형의 존재의 (1)에 의해 $A$의 스미스 표준형 $S$가 있고, (1)을 쓰면 된다.

**(3)의 증명.** $m = 0$이면 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i)에 의해 $M = \{0_M\}$은 영가군이다. 이때 $s = r = 0$으로 두면 $\mathcal{Z}(d; 0)$은 영가군이고, 원소가 하나인 두 가군 사이의 함수는 하나뿐이며 그것은 전단사인 $D$-준동형이므로 $M \cong \mathcal{Z}(d; 0)$이다. 빈 열은 구조 정리의 조건을 만족한다.

$m \ge 1$이고 $x_1, \dots, x_m$이 $M$을 생성하면, 유한생성 가군은 행렬의 여핵의 (1)의 (i) 또는 (ii)에 의해 행이 $m$개인 행렬 $A$가 $M$의 제시이다. 그 $A$에 (1)을 쓰면 $s + r \le m$이다. $M$이 영가군이면 길이 $0$인 열이 $M$을 생성하므로 앞 문단에 의해 $s = r = 0$으로 잡을 수 있다.

**(4)의 증명.** (i) [[torsion-submodule|꼬임 부분가군]]의 (6)의 (iii)에 의해 $1 \le i \le s$이면 $Z_i = D/d_iD$는 꼬임 가군이고($d_i \ne 0$), 같은 항목의 (6)의 (ii)에 의해 $Z_{s+j} = D$는 꼬임 없는 가군이다. 같은 항목의 (5)에 의해 $z \in N$이 꼬임 원소인 것은 정확히 모든 성분 $z_k$가 꼬임 원소일 때, 곧 $1 \le j \le r$에서 $z_{s+j} = 0$일 때이다. 그래서 $N_{\mathrm{tor}} = P$이다.

(ii) 이 함수를 $g$라 하자. [[direct-sum-of-modules|가군의 유한 직합]]의 (4)에 의해 각 $\operatorname{pr}_{s+j} : N \to Z_{s+j} = D$는 $D$-준동형이고, 같은 항목의 (5)의 (ii)와 (3)에 의해 $j$번째 성분이 $\operatorname{pr}_{s+j}(z) = z_{s+j}$인 함수 $g : N \to D^r$은 $D$-준동형이다. $w \in D^r$이면 $1 \le i \le s$에서 $z_i = 0$이고 $z_{s+j} = w_j$인 $z \in N$에서 $g(z) = w$이므로 $g$는 전사이다. 가군의 유한 직합의 (1)에 의해 $g(z) = 0$인 것은 정확히 모든 $j$에서 $z_{s+j} = 0$일 때이므로 $\operatorname{Ker} g = P$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)과 앞의 (i)에 의해 $N/N_{\mathrm{tor}} = N/P \cong D^r$이다.

(iii) 첫째 함수를 $h$라 하자. $1 \le k \le s$이면 $h_k = \operatorname{pr}_k : \mathcal{Z}(d; 0) \to Z_k$로, $s < k \le s + r$이면 $h_k$를 영 준동형 $\mathcal{Z}(d; 0) \to Z_k$로 두면, 가군의 유한 직합의 (5)의 (ii)에 의해 $k$번째 성분이 $h_k(y)$인 함수, 곧 $h$는 $D$-준동형이다. $h(y) = 0$이면 모든 $i \le s$에서 $y_i = 0$이므로 $y = 0$이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $h$는 단사이다. $h(y)$는 뒤 $r$개 성분이 $0$이므로 $P$에 속하고, 거꾸로 $z \in P$이면 $i$번째 성분이 $z_i$인 $y \in \mathcal{Z}(d; 0)$에서 $h(y) = z$이다. 그래서 $\operatorname{Ran} h = P$이다. 둘째 함수 $h'$도 같은 방법으로 $D$-준동형이고 단사이며 그 상은 $Q$이다. 핵과 상의 (6)의 (i)에 의해 $\mathcal{Z}(d; 0) \cong P$, $D^r \cong Q$이다.

$z \in N$이면 $z = h(y) + h'(g(z))$이다. 여기서 $y$는 $i$번째 성분이 $z_i$인 원소이다. 그래서 $P + Q = N$이다. $z \in P \cap Q$이면 모든 성분이 $0$이므로 $z = 0$이다. 내부 직합의 (3)에 의해 $N$은 $P$와 $Q$의 내부 직합이다.

(iv) $r = 0$이면 $P = N$이므로 (i)에 의해 $N$은 꼬임 가군이다. $r \ge 1$이면 $h'(e_1)$의 $(s + 1)$번째 성분은 $1 \ne 0$이므로 $h'(e_1) \notin P = N_{\mathrm{tor}}$이고 $N$은 꼬임 가군이 아니다. $s = 0$이면 $N = D^r$은 꼬임 부분가군의 (6)의 (ii)에 의해 꼬임 없다. $s \ge 1$이고 $d_1$이 가역원이 아니라 하자. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $d_1D \ne D$이므로 $1 \notin d_1D$이고, [[quotient-module|몫가군]]의 (2)에 의해 $1 + d_1D$는 $D/d_1D$의 영원이 아니다. 첫째 성분이 $1 + d_1D$이고 나머지 성분이 $0$인 $y \in \mathcal{Z}(d; 0)$에 대하여 $h(y)$는 $P = N_{\mathrm{tor}}$의 영이 아닌 원소이므로 $N$은 꼬임 없지 않다.

**(5)의 증명.** 꼬임 부분가군의 (3)의 (iii)에 의해 $\varphi(M_{\mathrm{tor}}) = N_{\mathrm{tor}} = P$이고, $M_{\mathrm{tor}} \cong P$, $M/M_{\mathrm{tor}} \cong N/N_{\mathrm{tor}}$이다. (4)의 (ii), (iii)과 가군 준동형의 (4)의 (iii)에 의해 $M_{\mathrm{tor}} \cong \mathcal{Z}(d; 0)$, $M/M_{\mathrm{tor}} \cong D^r$이다.

$M$이 유한생성이면 (2)에 의해 그런 $\varphi$가 있다. 몫가군의 (6)의 (iv)에 의해 각 $D/d_iD$는 순환 가군이므로 유한생성 가군이고, [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (3)의 (ii)에 의해 $\mathcal{Z}(d; 0)$은 유한생성 가군이다. 핵과 상의 (6)의 (iii)에 의해 $M_{\mathrm{tor}}$도 유한생성 가군이다.

**(6)의 증명.** 먼저 $1 \le i \le s$이면 $d_sD \subseteq d_iD$임을 보이자. $j$에 대한 시작점이 $i$인 [[mathematical-induction|수학적 귀납법]]으로 $i \le j \le s$이면 $d_jD \subseteq d_iD$이다. $j = i$이면 자명하고, $d_jD \subseteq d_iD$이며 $j + 1 \le s$이면 $d_j \mid d_{j+1}$이므로 정역의 나누어떨어짐과 기약원의 (1)에 의해 $d_{j+1}D \subseteq d_jD \subseteq d_iD$이다.

$N = \mathcal{Z}(d; r)$이라 하자. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (6)의 (iii)에 의해 $\operatorname{Ann}_D(M) = \operatorname{Ann}_D(N)$이므로 $N$에서 계산하면 된다. $r = s = 0$이면 $N$은 영가군이고 소멸 아이디얼의 (1)에 의해 $\operatorname{Ann}_D(N) = D$이다. $s + r \ge 1$이면 가군의 유한 직합의 (11)에 의해 $\operatorname{Ann}_D(N)$은 $\operatorname{Ann}_D(Z_1), \dots, \operatorname{Ann}_D(Z_{s+r})$의 교집합이다. 소멸 아이디얼의 (5)에 의해 $\operatorname{Ann}_D(D/d_iD) = d_iD$이다. $D$-가군 $D$에서 $c \cdot 1 = 0$이면 $c = 0$이므로 $\operatorname{Ann}_D(D) \subseteq \operatorname{Ann}_D(1) = \{0\}$이다(소멸 아이디얼의 (1)). $r \ge 1$이면 교집합은 $\operatorname{Ann}_D(Z_{s+1}) = \{0\}$에 포함되고 $0$을 품으므로 $\{0\}$이다. $r = 0$이고 $s \ge 1$이면 교집합은 $d_1D, \dots, d_sD$의 교집합이다. 그것은 $d_sD$에 포함되고, 앞 문단에 의해 $d_sD$가 모든 $d_iD$에 포함되므로 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (iii)에 의해 교집합은 $d_sD$를 포함한다. 그래서 $\operatorname{Ann}_D(N) = d_sD$이다.

**(7)의 증명.** (3)의 증명에서처럼 길이 $m$인 생성하는 열에서 행이 $m$개인 제시 $A$를 잡는다($M$이 영가군이면 $s = r = 0$으로 두면 된다). 스미스 표준형의 존재의 (5)에 의해, $D = \mathbb{Z}$이면 영이 아닌 대각성분이 모두 양수인 $A$의 스미스 표준형 $S$가 있고, $D = F[X]$이면 영이 아닌 대각성분이 모두 모닉인 것이 있다. 이 $S$로 (1)을 쓰자. $D = \mathbb{Z}$이면 대각행렬의 여핵의 (4)의 마지막 문장에 의해 $d_i = d'_{p+i}$는 모두 $2$ 이상이다. $D = F[X]$이면 $d_i = d'_{p+i}$는 모두 모닉이다. 어느 경우든 (1)에 의해 $s + r \le m$이다.
:::

## 예시와 반례

:::example[ℤ 위의 2 × 1 행렬 (2; 4)가 제시하는 가군]
$A = \begin{pmatrix} 2 \\ 4 \end{pmatrix} \in M_{2 \times 1}(\mathbb{Z})$가 제시하는 $\mathbb{Z}$-가군 $M = \operatorname{Coker} A$를 봅시다. 둘째 행에서 첫째 행의 $2$배를 빼면 $S = \begin{pmatrix} 2 \\ 0 \end{pmatrix}$이 되고, 이것은 영이 아닌 대각성분이 $d'_1 = 2$ 하나인 스미스 표준형입니다. $2$는 $\mathbb{Z}$의 가역원이 아니므로 $p = 0$이고, (1)에서 $t = 1$, $s = 1$, $d_1 = 2$, $r = m - t = 1$입니다. 그래서
$$
M \cong \mathcal{Z}(2; 1) = \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}
$$
입니다. (4)와 (5)에 의해 $M_{\mathrm{tor}}$는 $\mathbb{Z}/2\mathbb{Z}$와 동형이고 $M/M_{\mathrm{tor}} \cong \mathbb{Z}$입니다. 생성원 $e_1 + K_A$, $e_2 + K_A$ 사이의 관계는 "$2(e_1 + K_A) + 4(e_2 + K_A) = 0$" 하나뿐인데, 생성원을 $e_1 + 2e_2$와 $e_2$의 잉여류로 바꾸면 관계가 "첫 생성원의 $2$배가 $0$"으로 바뀌고 둘째 생성원은 아무 관계 없이 남습니다. (6)에 의해 $r = 1$이므로 $\operatorname{Ann}_{\mathbb{Z}}(M) = \{0\}$입니다.
:::

:::counterexample[나눗셈 조건이 없는 열 4, 2에서는 마지막 항이 소멸 아이디얼을 생성하지 않는다]
$\mathcal{Z}(4, 2; 0) = \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$에서 열 $4, 2$는 $4 \nmid 2$이므로 구조 정리의 조건을 만족하지 않습니다. 소멸 아이디얼은 (6)의 증명에서처럼 $4\mathbb{Z} \cap 2\mathbb{Z} = 4\mathbb{Z}$이고, 마지막 항이 생성하는 $2\mathbb{Z}$가 아닙니다. 실제로 $2(1 + 4\mathbb{Z}, 0) = (2 + 4\mathbb{Z}, 0) \ne 0$입니다. 같은 성분을 순서를 바꿔 $\mathcal{Z}(2, 4; 0)$으로 쓰면 조건을 만족하고, 그때는 (6)대로 마지막 항 $4$가 소멸 아이디얼 $4\mathbb{Z}$를 생성합니다. 두 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 (10)에 의해 동형입니다.
:::

## 확인 질문

:::check[D가 체이면 유한생성 D-가군의 구조 정리의 꼴은 어떻게 되는가?]
체에서는 $0$이 아닌 원소가 모두 가역원이므로 $0$이 아니면서 가역원이 아닌 원소가 없습니다. 그래서 구조 정리의 조건을 만족하는 열은 빈 열뿐이고 $s = 0$입니다. (2)에 의해 $M \cong D^r$이고, 이것은 유한생성 가군이 유한차원 벡터공간이고 기저를 갖는다는 것과 맞습니다.
:::

:::check[ℤ-가군 ℤ/6ℤ를 1 × 1 행렬 (6)으로 제시하면 (1)의 s, r, d₁은 무엇인가?]
$(6)$은 그 자신이 스미스 표준형이고 $t = 1$, $d'_1 = 6$은 가역원이 아니므로 $p = 0$입니다. 그래서 $s = 1$, $d_1 = 6$, $r = m - t = 0$이고 $\mathbb{Z}/6\mathbb{Z} = \mathcal{Z}(6; 0)$입니다. 같은 가군을 $1 \times 2$ 행렬 $\begin{pmatrix} 6 & 6 \end{pmatrix}$로 제시해도, 스미스 표준형 $\begin{pmatrix} 6 & 0 \end{pmatrix}$에서 같은 $s$, $r$, $d_1$이 나옵니다.
:::
