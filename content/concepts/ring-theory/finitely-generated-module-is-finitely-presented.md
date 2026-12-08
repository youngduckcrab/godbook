---
title: 유한생성 가군은 행렬의 여핵
title_en: Finitely Generated Modules Are Cokernels of Matrices
aliases: [유한생성 가군의 제시, 유한 제시, 유한생성 가군은 유한 제시, finitely generated module is finitely presented, finite presentation over a Euclidean domain]
kind: theorem
field: ring-theory
msc: ["13C05", "13F10"]
level: undergrad
summary: 유클리드 정역 D 위의 가군 M 이 길이 m 인 열 x₁, …, x_m 으로 생성되면, 그 열의 관계 전체가 이루는 Dᵐ 의 부분가군은 길이 m 이하인 기저를 가지고, 그 기저를 열로 하는 행렬 A 가 M 을 제시한다. 곧 M ≅ Coker A 이고 eⱼ 의 잉여류가 xⱼ 로 간다. 관계가 0 뿐이면 m × 1 영행렬이 제시이다. 그래서 D-가군이 유한생성인 것은 정확히 어떤 행렬의 여핵과 동형일 때이다.
requires: [function, euclidean-domain, module, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, independence-and-basis-of-modules, finitely-generated-module-is-quotient-of-free, matrix-over-a-ring, invertible-matrix-over-a-domain, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, submodules-of-free-module-over-euclidean-domain]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 Module Presentations 소절: '$R$-Module Presentation'(def-module-presentation), source/main.ptx:16423–16437; 그 뒤 예, 16443–16458; When Modules are Finitely Presented: Noetherian Rings 소절: 머리말 remark, 16797–16821; 'Finite Presentations in Noetherian Rings'(cor-fg-modules-finitely-presented-when-noetherian), 16922–16955"
    checked: original
    note: "출처 'Finite Presentations in Noetherian Rings' 는 뇌터 환 위의 유한생성 가군 M 에 m × n 행렬 A 와 동형 M ≅ R^m/im(T_A) 가 있다고 진술한다(16925–16928). 증명(16935–16952)은 전사 π : R^m → M 을 잡고, ker(π) 가 유한생성이므로 전사 g : R^n → ker(π) 를 잡아, 합성 R^n → ker(π) ⊆ R^m 을 T_A 로 쓰고 제1 동형 정리로 끝낸다. 그 증명은 이 A 를 'n × m matrix' 라고 적는데(16948), 출처의 정의 '$R$-Module Presentation' 에서 T_A : R^n → R^m 은 A ∈ Mat_{m,n}(R) 이 정하므로(16426–16427) 진술의 m × n 이 맞다. 같은 논증이 소절 머리말 remark 에도 있고(16801–16814) 거기서도 'n × m matrix' 라고 적는다(16809). 같은 remark 는 제시가 있는 가군이 유한생성이라는 것을 e_1, …, e_m 의 잉여류가 생성한다는 것으로 말한다(16800) — (3)의 한 방향이다. 이 항목은 뇌터 환 대신 유클리드 정역에서 진술하고, 관계의 부분가군 K 의 생성원 대신 길이 m 이하인 기저를 써서 A 의 열이 일차독립이고 n ≤ m 이 되게 했다. K = {0} 일 때 m × 1 영행렬을 쓰는 것과 영가군을 1 × 1 행렬 (1) 로 제시하는 (2)는 이 사이트가 행렬의 크기에 0 을 쓰지 않기 때문에 붙였다. 확인 질문 'ℤ-가군 ℤ₅를 길이 1인 열 [2]로 생성할 때 (1)이 주는 행렬은 무엇인가?' 는 출처의 정의 뒤 예(16443–16458)가 ℤ/6 을 1 × 1 행렬 [6] 으로 제시하는 것과 같은 발상이다."
  - ref: stacks-project-algebra
    loc: "Finite modules and finitely presented modules 절(태그 0517), Definition 0518, algebra.tex:349–365. More Noetherian rings 절(태그 00IJ), Lemma 00IK 와 그 증명, algebra.tex:12153–12184"
    checked: original
    note: "Definition 0518 (2)는 완전열 R^{⊕m} → R^{⊕n} → M → 0 이 있는 가군을 'finitely presented' 라 한다. 이 항목의 (1)의 동형 Coker A ≅ M 은 그 완전열이 있다는 것과 같은 말이다(첫 화살표가 T_A). Lemma 00IK 는 뇌터 환 위의 유한 가군이 'of finite presentation' 이라고 진술하고, 증명 끝(12177–12178)에서 '제시 R^n → M 의 핵에 앞의 결과를 쓰면 된다' 고 적는다. 이 항목의 증명과 같은 길이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. $D$-가군은 [[module|가군]], 생성과 $\operatorname{span}_D$, 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이고, 일차독립과 기저, 일차결합 사상은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $D^m$, $e_j$, 행렬 $M_{m \times n}(D)$와 그 열은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이고, $T_A$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것이며, $\operatorname{Coker} A$, $K_A$, 제시는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. $M$은 $D$-가군이다.

1. (생성하는 열에서 만든 제시) $m$이 자연수이고 $x_1, \dots, x_m$이 $M$을 생성하는 열이라 하자.
   $$
   K = \Bigl\{r \in D^m : \sum_{j=1}^{m} r_j x_j = 0\Bigr\}
   $$
   로 두면 $K$는 $D^m$의 부분가군이고, 길이 $q \le m$인 기저 $k_1, \dots, k_q$를 갖는다.
   - (i) $q \ge 1$이고 $A \in M_{m \times q}(D)$가 $l$번째 열이 $k_l$인 행렬이면 $K_A = K$이고 $A$는 $M$의 제시이다. 더 자세히, 모든 $j$에서 $g(e_j + K_A) = x_j$인 동형사상 $g : \operatorname{Coker} A \to M$이 정확히 하나 있다. 또 $A$의 열은 일차독립이고 $T_A$는 단사이다.
   - (ii) $q = 0$이면 $K = \{0\}$이고, $m \times 1$ 영행렬 $O$가 $M$의 제시이다. 모든 $j$에서 $g(e_j + K_O) = x_j$인 동형사상 $g : \operatorname{Coker} O \to M$이 정확히 하나 있고, $D^m \cong M$이다.

   따라서 길이 $m$인 열로 생성되는 $D$-가군은 크기가 $m \times n$이고 $1 \le n \le m$인 어떤 행렬로 제시된다.
2. (영가군) $M$이 영가군이면 $1 \times 1$ 행렬 $\begin{pmatrix} 1 \end{pmatrix}$이 $M$의 제시이다.
3. (판정) $M$이 유한생성 가군인 것은 정확히 자연수 $m$, $n$과 $A \in M_{m \times n}(D)$로서 $A$가 $M$의 제시인 것이 있을 때이다.
:::

:::english
Let $D$ be a Euclidean domain. $D$-modules, generation and $\operatorname{span}_D$, and finitely generated modules are as in the entries on modules and generated submodules; linear independence, bases, and the linear-combination map are as in the entry on independence and bases of modules. $D^m$, $e_j$, matrices $M_{m \times n}(D)$ and their columns are as in the entry on matrices over a commutative ring; $T_A$ is as in the entry on matrices of homomorphisms of free modules; $\operatorname{Coker} A$, $K_A$, and presentations are as in the entry on cokernels of matrices. $M$ is a $D$-module.

1. (A presentation from a generating sequence) Let $m$ be a natural number and let $x_1, \dots, x_m$ be a sequence generating $M$. Put
   $$
   K = \Bigl\{r \in D^m : \sum_{j=1}^{m} r_j x_j = 0\Bigr\}.
   $$
   Then $K$ is a submodule of $D^m$ and has a basis $k_1, \dots, k_q$ of length $q \le m$.
   - (i) If $q \ge 1$ and $A$ is the $m \times q$ matrix whose $l$-th column is $k_l$, then $K_A = K$ and $A$ is a presentation of $M$. More precisely, there is exactly one isomorphism $g : \operatorname{Coker} A \to M$ with $g(e_j + K_A) = x_j$ for all $j$. Moreover the columns of $A$ are linearly independent and $T_A$ is injective.
   - (ii) If $q = 0$, then $K = \{0\}$ and the $m \times 1$ zero matrix $O$ is a presentation of $M$. There is exactly one isomorphism $g : \operatorname{Coker} O \to M$ with $g(e_j + K_O) = x_j$ for all $j$, and $D^m \cong M$.

   Hence a $D$-module generated by a sequence of length $m$ is presented by some matrix of size $m \times n$ with $1 \le n \le m$.
2. (The zero module) If $M$ is the zero module, the $1 \times 1$ matrix $\begin{pmatrix} 1 \end{pmatrix}$ is a presentation of $M$.
3. (Criterion) $M$ is finitely generated exactly when there are natural numbers $m$, $n$ and $A \in M_{m \times n}(D)$ such that $A$ is a presentation of $M$.
:::

## 직관

[[cokernel-of-a-matrix|행렬의 여핵과 제시]]는 생성원과 관계로 가군을 만들었습니다. 이 항목은 거꾸로, 유클리드 정역 위의 유한생성 가군이 언제나 그렇게 만들어진다는 것을 말합니다. 생성하는 열 $x_1, \dots, x_m$을 정하면, $\sum r_j x_j = 0$인 계수의 열 $r$ 전체가 관계의 모임 $K$입니다. 관계가 무한히 많아도 $K$는 $D^m$의 부분가군이므로 [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]에 의해 기저가 $m$개 이하이고, 그 기저를 행렬의 열로 적으면 관계가 모두 적힌 셈입니다.

이 단계에서 유클리드 정역이라는 가정이 쓰입니다. 관계의 모임이 유한 개의 원소로 생성되지 않으면 열이 유한 개인 행렬에 다 적을 수 없습니다. 관계가 $0$뿐이면 행렬의 열을 하나도 둘 수 없지만, 이 사이트는 크기 $0$인 행렬을 두지 않으므로 영인 열 하나를 적습니다. 영인 열은 아무 관계도 더하지 않습니다.

## 증명

:::proof
**(1)의 증명.** $\lambda : D^m \to M$을 열 $x_1, \dots, x_m$의 일차결합 사상이라 하자. [[finitely-generated-module-is-quotient-of-free|유한생성 가군은 자유 가군의 몫]]의 (1)에 의해 $K = \operatorname{Ker} \lambda$는 $D^m$의 부분가군이다. 유클리드 정역 위 자유 가군의 부분가군의 (2)에 의해 $K$에는 길이 $q \le m$인 기저 $k_1, \dots, k_q$가 있다.

(i) 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $K_A = \operatorname{Ran} T_A = \operatorname{span}_D(k_1, \dots, k_q)$이고, 기저는 $K$를 생성하므로 이것은 $K$이다. 그래서 열 $x_1, \dots, x_m$은 $M$을 생성하고 그 관계 전체가 $K_A$이므로, 행렬의 여핵과 제시의 (3)에 의해 $A$는 $M$의 제시이고 그 (2)의 $g$, 곧 모든 $j$에서 $g(e_j + K_A) = x_j$인 유일한 $D$-준동형은 동형사상이다. 동형사상인 $g$도 그 (2)의 조건을 만족하므로 그런 동형사상은 이 $g$ 하나뿐이다. $A$의 열 $k_1, \dots, k_q$는 기저이므로 일차독립이다. 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $T_A$의 핵은 $Az = \sum_{l=1}^{q} z_l k_l = 0$인 $z \in D^q$ 전체이고, 일차독립이므로 이것은 $\{0\}$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $T_A$는 단사이다.

(ii) $q = 0$이면 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (i)에 의해 $K$는 영가군, 곧 $K = \{0\}$이다. 행렬의 여핵과 제시의 (5)의 (i)에 의해 $K_O = \{0\} = K$이므로 (i)과 같은 논증으로 $O$는 $M$의 제시이고 $g$는 하나뿐인 동형사상이다. 같은 (5)의 (i)에 의해 $D^m \cong \operatorname{Coker} O$이므로 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $D^m \cong M$이다.

마지막 문장: (i)에서 $n = q$, (ii)에서 $n = 1$이고, 둘 다 $1 \le n \le m$이다.

**(2)의 증명.** 길이 $1$인 열 $0_M$은 영가군 $M$을 생성한다. 그 관계 전체는 $\{r \in D^1 : r_1 0_M = 0\} = D^1$이다. 한편 $\begin{pmatrix} 1 \end{pmatrix} = I_1$은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 뜻에서 가역이므로, 행렬의 여핵과 제시의 (5)의 (iii)에 의해 $K_{(1)} = D^1$이다. 관계 전체가 $K_{(1)}$과 같으므로 행렬의 여핵과 제시의 (3)에 의해 $\begin{pmatrix} 1 \end{pmatrix}$은 $M$의 제시이다.

**(3)의 증명.** $M$이 유한생성 가군이면 어떤 $0$ 이상인 정수 $p$와 $M$을 생성하는 길이 $p$인 열이 있다. $p \ge 1$이면 (1)에 의해, $p = 0$이면 생성한 부분가군과 유한생성 가군의 (2)의 (i)에 의해 $M = \{0\}$이므로 (2)에 의해, $M$의 제시인 행렬이 있다. 거꾸로 $A \in M_{m \times n}(D)$가 $M$의 제시이면, 행렬의 여핵과 제시의 (1)에 의해 $\operatorname{Coker} A$는 길이 $m$인 열 $e_1 + K_A, \dots, e_m + K_A$로 생성되는 유한생성 가군이고, $M \cong \operatorname{Coker} A$이므로 가군 준동형의 핵과 상의 (6)의 (iii)에 의해 $M$도 유한생성 가군이다.
:::

## 예시와 반례

:::example[ℤ₁₂를 생성하는 열 [1], [5]의 관계에서 만든 제시]
$D = \mathbb{Z}$이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}_{12}$를 $\mathbb{Z}$-가군으로 봅니다. $x_1 = [1]$, $x_2 = [5]$는 $\mathbb{Z}_{12}$를 생성합니다($[1]$ 하나로도 생성됩니다). 관계 전체는
$$
K = \{(r_1, r_2) \in \mathbb{Z}^2 : 12 \mid r_1 + 5r_2\}
$$
입니다. $(12, 0)$과 $(-5, 1)$은 $K$에 속하고, $(r_1, r_2) \in K$이면
$$
\begin{aligned}
(r_1, r_2) &= \frac{r_1 + 5r_2}{12}(12, 0) \\
&\quad + r_2(-5, 1)
\end{aligned}
$$
이며 첫 계수는 정수입니다. $s(12, 0) + t(-5, 1) = (0, 0)$이면 둘째 좌표에서 $t = 0$, 첫째 좌표에서 $s = 0$이므로 두 원소는 일차독립이고, $(12, 0), (-5, 1)$은 $K$의 기저입니다. (1)의 (i)에 의해
$$
A = \begin{pmatrix} 12 & -5 \\ 0 & 1 \end{pmatrix}
$$
은 $\mathbb{Z}_{12}$의 제시이고, $e_1$, $e_2$의 잉여류가 $[1]$, $[5]$로 가는 동형사상 $\operatorname{Coker} A \to \mathbb{Z}_{12}$가 있습니다.
:::

:::counterexample[관계 (12, 0)만 적은 2 × 1 행렬은 ℤ₁₂를 제시하지 않는다]
위 예에서 관계의 기저 가운데 $(12, 0)$만 적은 행렬 $B = \begin{pmatrix} 12 \\ 0 \end{pmatrix}$을 봅시다. $K_B = \{(12s, 0) : s \in \mathbb{Z}\}$입니다. $\operatorname{Coker} B$의 원소 $z = e_2 + K_B$에서 정수 $t$가 $tz = 0$이면 $te_2 = (0, t) \in K_B$이므로 $t = 0$입니다. 그런데 $\mathbb{Z}_{12}$의 모든 원소 $y$는 $12y = [0]$을 만족하므로, 동형사상 $h : \operatorname{Coker} B \to \mathbb{Z}_{12}$가 있으면 $h(12z) = 12h(z) = [0]$이고 $h$가 단사이므로 $12z = 0$이 되어 모순입니다. 그래서 $B$는 $\mathbb{Z}_{12}$의 제시가 아닙니다. 관계의 기저를 모두 열로 적어야 합니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ³을 표준기저 e₁, e₂, e₃로 생성하면 (1)은 어떤 행렬을 주는가?]
표준기저는 일차독립이므로 관계는 $0$뿐이고 $K = \{0\}$, $q = 0$입니다. (1)의 (ii)에 의해 $3 \times 1$ 영행렬이 $\mathbb{Z}^3$의 제시입니다.
:::

:::check[ℤ-가군 ℤ₅를 길이 1인 열 [2]로 생성할 때 (1)이 주는 행렬은 무엇인가?]
$r[2] = [2r]$가 $[0]$인 것은 $5 \mid 2r$, 곧 $5 \mid r$일 때이므로 $K$는 $5$의 배수를 성분으로 하는 $\mathbb{Z}^1$의 원소 전체입니다. 그 기저가 되는 길이 $1$인 열은 $5e_1$ 또는 $-5e_1$이고, 어느 쪽을 고르느냐에 따라 $1 \times 1$ 행렬 $\begin{pmatrix} 5 \end{pmatrix}$ 또는 $\begin{pmatrix} -5 \end{pmatrix}$가 나옵니다. 둘 다 $\mathbb{Z}_5$의 제시입니다.
:::
