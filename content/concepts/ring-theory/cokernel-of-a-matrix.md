---
title: 행렬의 여핵과 제시
title_en: Cokernel of a Matrix and Presentations
aliases: [행렬의 여핵, 여핵, 가군의 제시, 행렬이 제시하는 가군, 생성원과 관계, cokernel of a matrix, presentation of a module, module presented by a matrix]
kind: definition
field: ring-theory
msc: ["13C05", "13D02"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 m × n 행렬 A 의 여핵 Coker A 를 Rᵐ 을 A 의 열이 생성하는 부분가군으로 나눈 몫가군으로 정의하고, 가군 M 이 Coker A 와 동형이면 A 를 M 의 제시라 한다. Coker A 는 표준기저의 잉여류로 생성되고 열마다 관계가 하나씩 성립하며, 그 관계를 만족하는 원소로의 준동형은 하나로 정해진다. A 가 M 의 제시인 것은 M 을 생성하는 열의 관계 전체가 A 의 열로 생성될 때이다. 동치인 행렬의 여핵은 동형이고, 영행렬, 1 × n 행렬, 가역행렬, 영인 열을 붙인 행렬의 여핵을 계산한다.
requires: [function, ideal, ideal-generated-by-finitely-many-elements, module, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, quotient-module, first-isomorphism-theorem-for-modules, independence-and-basis-of-modules, free-module, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices, matrix-of-homomorphism-of-free-modules]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Cokernel'(def-cokernel), source/main.ptx:14210–14220. Finitely Generated Modules over PIDs 장, Finitely Presented Modules 절의 머리말, 16388–16418; Module Presentations 소절: '$R$-Module Presentation'(def-module-presentation), 16423–16441; 그 뒤 예, 16443–16459; 'Matrices, Modules, and Isomorphisms'(thm-matrices-modules-and-isomorphisms), 16601–16728; 그 뒤 두 remark, 16730–16741. Free Groups, Presentations 장, Presentations 절: 'UMP of a Presentation'(thm-ump-presentation), 6564–. Qualifying Exams 부록의 June 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, 23520–23554"
    checked: original
    note: "출처 'Cokernel' 은 가군 준동형 φ : M → N 의 여핵을 'coker φ := B/im(φ)' 로 적는데(14215), 앞 문장의 공역은 N 이다. 출처 '$R$-Module Presentation' 은 영환이 아닌 가환환 위의 A ∈ Mat_{m,n}(R) 와 T_A(v) = A · v 에 대하여 'A 가 제시하는 R-가군'(the R-module presented by A)을 coker(T_A) = R^m/im(T_A) 로 정의하고, 그것이 A 의 열 v_1, …, v_n 으로 만든 R^m/(Rv_1 + ⋯ + Rv_n) 과 같다고 적는다(16426–16436). 이 항목은 그 가군을 Coker A 로 쓰고, 가군 M 이 Coker A 와 동형일 때 A 를 M 의 제시라 부른다. 절 머리말(16390–16397)은 군의 제시에 빗대어 관계를 행렬로 주어 Rⁿ 의 몫을 잡는다고 설명한다. 그 뒤 예는 ℤ-가군 ℤ/6 이 ℤ 에서 ℤ 로 가는 6 배 사상으로 제시된다고 적는다(16446–16455). (5)의 (ii)를 1 × 1 행렬 (6) 에 쓴 것이다. 'Matrices, Modules, and Isomorphisms' 는 m, n, m′, n′ ≥ 1 인 두 행렬에 대하여, 기본 행 연산, 기본 열 연산, j번째 열이 e_i 인 행렬에서 i번째 행과 j번째 열 지우기, 영인 열 지우기와 그 역을 차례로 해서 얻은 행렬은 동형인 가군을 제시한다고 진술한다(16604–16639). 증명은 '수업에서 다루지 않았다'고 적고(16648) 시작한다. B = EA 꼴(E 가역)에서는 T_E 가 im(T_A) 를 im(T_B) 위로 보낸다는 것과 제1 동형 정리로 동형을 얻고(16654–16659), B = AE 꼴에서는 im(T_B) = im(T_A) 라서 두 몫이 같다고 적는다(16666–16673). 이 항목의 (4)의 증명이 같은 두 단계를 B = PAQ 에 쓴 것이다. 출처는 역연산의 경우를 '동형 관계가 반사적이므로' 앞의 경우에서 얻는다고 적는데(16722), 쓰이는 것은 대칭성이다. 영인 열 지우기(진술 16633, 증명 16716)는 이 항목의 (6)이다. 출처의 둘째 remark(16738–16739)는 동치인 두 행렬의 여핵이 동형이라고 적고 '아래에서 증명하겠다'고 한다. 그 뒤로 'coker', 'equivalent', 'PAQ' 로 원문을 찾으면(16740–23000) 그 진술의 증명은 나오지 않는다. 이 항목의 (4)이다. 예 '$\\mathbb{Z}$-Module Presentation'(exe-z-module-presentation, 16467–16599)은 m_i = e_i + im(t_A) 가 ℤ⁴/im(t_A) 를 생성하고 A 의 열마다 관계가 하나씩 성립한다고 적는다(16486–16502). (1)이다. 그 예의 끝은 e_1, e_2 를 (1, 0), (0, [1]_2) 로 보내는 준동형의 핵이 im(t_D) 라는 것으로 제1 동형 정리를 써서 ℤ²/im(t_D) ≅ ℤ ⊕ ℤ/2 를 얻는다(16584–16595). (2)와 (3)의 증명과 같은 계산을 한 행렬에 한 것이다. (2)와 (3)을 명제로 적은 블록은 출처의 가군 부분에 없다(검색어 'UMP', 'universal', 'presented by', 'relations' 로 13216–17500 을 찾았다. 나온 것은 몫가군과 자유 가군의 UMP(14227, 14951)이다). 출처는 군에 대해 'UMP of a Presentation'(thm-ump-presentation, 6564–)에서, 관계를 만족하는 원소로 생성원을 보내면 제시된 군에서 나가는 준동형이 정해진다고 진술한다. (2)는 같은 발상을 가군에 쓴 것이다. 예 '$\\mathbb{Z}_6$을 두 생성원으로 제시하기' 는 출처의 ℤ/6 예와 같은 가군을 다른 생성원으로 제시한 것이고, 출처 'Finding SNF'(ex-finding-snf, 17135–)도 3 × 4 정수 행렬이 제시하는 가군이 ℤ/6 과 동형이라고 결론짓는다(17143). 예 '1 × 2 정수 행렬 (4 6)의 여핵' 과 확인 질문 'ℤ 위의 1 × 2 행렬 (2 3)의 여핵은 무엇인가?' 는 출처 'Special Case of SNF'(ex-special-case-of-snf, 17125–17131)가 유클리드 정역 위의 1 × n 행렬을 열 연산으로 (gcd, 0, …, 0) 으로 바꾸는 것과 같은 대상(1 × n 행렬)을 다룬다. 이 항목은 (5)의 (ii)로 성분이 생성하는 아이디얼을 계산한다. Qualifying Exams 부록의 June 2023 절 Section II 의 Problem 6(23520–23554)은 n × n 정수 행렬 A 가 제시하는 아벨군을 ℤⁿ/N(N 은 v ↦ Av 의 상)으로 적는다(23523–23524). 이 항목의 Coker A 와 같은 정의이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 [[matrix-over-a-ring|가환환 위의 행렬]]의 뜻에서 단위원을 갖는 가환환이고, $m$, $n$이 자연수이며 $A \in M_{m \times n}(R)$라 하자. $R^m$, $e_j$, 성분 $a_{j,k}$, $k$번째 열 $\mathbf{a}_k$는 가환환 위의 행렬의 것이고, 준동형 $T_A : R^n \to R^m$은 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것이다. $R$-가군은 [[module|가군]], 부분가군은 [[submodule|부분가군]], $\operatorname{span}_R$은 [[generated-submodule|생성한 부분가군과 유한생성 가군]], $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]], $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]], 몫가군 $R^m/N$과 그 원소 $x + N$은 [[quotient-module|몫가군]]의 것이다. $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다.

**여핵.** 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$은 $R^m$의 부분가군이다. 몫가군
$$
\operatorname{Coker} A = R^m / \operatorname{Ran} T_A
$$
를 $A$의 **여핵**(cokernel)이라 한다. 아래에서 $K_A = \operatorname{Ran} T_A$로 쓴다.

**제시.** $R$-가군 $M$에 대하여 $A$가 $M$의 **제시**(presentation)인 것은 정확히 $M \cong \operatorname{Coker} A$일 때이다. 이때 "$A$가 $M$을 제시한다"고도 한다.

다음이 성립한다.

1. (생성원과 관계) $e_1 + K_A, \dots, e_m + K_A$는 $\operatorname{Coker} A$를 생성하고, 모든 $k \in \{1, \dots, n\}$에서
   $$
   \sum_{j=1}^{m} a_{j,k}(e_j + K_A) = 0
   $$
   이다. $x \in R^m$이면 $x + K_A$가 $\operatorname{Coker} A$의 영원인 것은 정확히 $x \in \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$일 때이다.
2. (보편 성질) $N$이 $R$-가군이고 $y_1, \dots, y_m$이 $N$의 원소의 열이며, 모든 $k \in \{1, \dots, n\}$에서 $\sum_{j=1}^{m} a_{j,k} y_j = 0$이라 하자. 그러면 모든 $j$에서 $g(e_j + K_A) = y_j$인 $R$-준동형 $g : \operatorname{Coker} A \to N$이 정확히 하나 있다. $\operatorname{Ran} g = \operatorname{span}_R(y_1, \dots, y_m)$이다. $g$가 단사인 것은 정확히 $\sum_{j=1}^{m} r_j y_j = 0$인 모든 $r \in R^m$이 $K_A$에 속할 때이다.
3. (제시의 판정) $M$이 $R$-가군이라 하자. $A$가 $M$의 제시인 것은 정확히 $M$을 생성하는 $M$의 원소의 열 $y_1, \dots, y_m$으로서
   $$
   \Bigl\{r \in R^m : \sum_{j=1}^{m} r_j y_j = 0\Bigr\} = K_A
   $$
   인 것이 있을 때이다. 그때 (2)의 $g : \operatorname{Coker} A \to M$은 동형사상이다.
4. (동치인 행렬) $P \in GL_m(R)$, $Q \in GL_n(R)$이고 $B = PAQ$라 하자. $K_{AQ} = K_A$이고, 함수 $\theta : \operatorname{Coker} A \to \operatorname{Coker} B$로서 모든 $x \in R^m$에서
   $$
   \theta(x + K_A) = Px + K_B
   $$
   인 것이 정확히 하나 있으며, $\theta$는 동형사상이다. 따라서 $A$와 $B$가 [[equivalent-matrices|동치인 행렬]]이면 $\operatorname{Coker} A \cong \operatorname{Coker} B$이고, $A$가 $M$의 제시인 것은 정확히 $B$가 $M$의 제시일 때이다.
5. (작은 경우)
   - (i) (영행렬) $m \times n$ 영행렬 $O$에 대하여 $K_O = \{0\}$이고 $R^m \cong \operatorname{Coker} O$이다.
   - (ii) ($1 \times n$ 행렬) $m = 1$이고 $A = \begin{pmatrix} a_1 & \cdots & a_n \end{pmatrix}$이면 $\operatorname{Coker} A \cong R/I$이다. 여기서 $I = a_1R + \cdots + a_nR$은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]이고 $R/I$는 몫가군의 (6)의 $R$-가군이다. 특히 $d \in R$이면 $\operatorname{Coker} \begin{pmatrix} d \end{pmatrix} \cong R/dR$이다.
   - (iii) (가역행렬) $A \in GL_m(R)$이면 $K_A = R^m$이고 $\operatorname{Coker} A$는 영가군이다. 특히 $\operatorname{Coker} I_m$은 영가군이다.
6. (영인 열) $A' \in M_{m \times (n+1)}(R)$의 처음 $n$개의 열이 $A$의 열과 차례로 같고 마지막 열이 $0$이면 $K_{A'} = K_A$이고 $\operatorname{Coker} A' = \operatorname{Coker} A$이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on matrices over a commutative ring, let $m$, $n$ be natural numbers, and let $A \in M_{m \times n}(R)$. $R^m$, $e_j$, the entries $a_{j,k}$, and the $k$-th column $\mathbf{a}_k$ are as in the entry on matrices over a commutative ring, and the homomorphism $T_A : R^n \to R^m$ is as in the entry on matrices of homomorphisms of free modules. $R$-modules, submodules, $\operatorname{span}_R$, $R$-homomorphisms, isomorphisms, $\cong$, $\operatorname{Ker}$, $\operatorname{Ran}$, quotient modules $R^m/N$ and their elements $x + N$ are as in the entries on modules, submodules, generated submodules, module homomorphisms, kernels and images, and quotient modules. $GL_n(R)$ is as in the entry on invertible matrices over an integral domain.

**Cokernel.** By (1)(i) of the entry on matrices of homomorphisms of free modules, $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$ is a submodule of $R^m$. The quotient module
$$
\operatorname{Coker} A = R^m / \operatorname{Ran} T_A
$$
is called the **cokernel** of $A$. Below we write $K_A = \operatorname{Ran} T_A$.

**Presentation.** For an $R$-module $M$, $A$ is a **presentation** of $M$ exactly when $M \cong \operatorname{Coker} A$. We also say that $A$ presents $M$.

The following hold.

1. (Generators and relations) $e_1 + K_A, \dots, e_m + K_A$ generate $\operatorname{Coker} A$, and for every $k \in \{1, \dots, n\}$
   $$
   \sum_{j=1}^{m} a_{j,k}(e_j + K_A) = 0.
   $$
   For $x \in R^m$, $x + K_A$ is the zero element of $\operatorname{Coker} A$ exactly when $x \in \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$.
2. (Universal property) Let $N$ be an $R$-module and $y_1, \dots, y_m$ a sequence of elements of $N$ with $\sum_{j=1}^{m} a_{j,k} y_j = 0$ for every $k \in \{1, \dots, n\}$. Then there is exactly one $R$-homomorphism $g : \operatorname{Coker} A \to N$ with $g(e_j + K_A) = y_j$ for every $j$. $\operatorname{Ran} g = \operatorname{span}_R(y_1, \dots, y_m)$. $g$ is injective exactly when every $r \in R^m$ with $\sum_{j=1}^{m} r_j y_j = 0$ lies in $K_A$.
3. (Criterion for presentations) Let $M$ be an $R$-module. $A$ is a presentation of $M$ exactly when there is a sequence $y_1, \dots, y_m$ of elements of $M$ that generates $M$ and satisfies
   $$
   \Bigl\{r \in R^m : \sum_{j=1}^{m} r_j y_j = 0\Bigr\} = K_A.
   $$
   In that case the map $g : \operatorname{Coker} A \to M$ of (2) is an isomorphism.
4. (Equivalent matrices) Let $P \in GL_m(R)$, $Q \in GL_n(R)$, and $B = PAQ$. Then $K_{AQ} = K_A$, there is exactly one function $\theta : \operatorname{Coker} A \to \operatorname{Coker} B$ with
   $$
   \theta(x + K_A) = Px + K_B
   $$
   for every $x \in R^m$, and $\theta$ is an isomorphism. Hence if $A$ and $B$ are equivalent matrices, then $\operatorname{Coker} A \cong \operatorname{Coker} B$, and $A$ is a presentation of $M$ exactly when $B$ is.
5. (Small cases)
   - (i) (Zero matrix) For the $m \times n$ zero matrix $O$, $K_O = \{0\}$ and $R^m \cong \operatorname{Coker} O$.
   - (ii) ($1 \times n$ matrices) If $m = 1$ and $A = \begin{pmatrix} a_1 & \cdots & a_n \end{pmatrix}$, then $\operatorname{Coker} A \cong R/I$, where $I = a_1R + \cdots + a_nR$ is the ideal generated by finitely many elements and $R/I$ is the $R$-module of (6) of the entry on quotient modules. In particular, for $d \in R$, $\operatorname{Coker} \begin{pmatrix} d \end{pmatrix} \cong R/dR$.
   - (iii) (Invertible matrices) If $A \in GL_m(R)$, then $K_A = R^m$ and $\operatorname{Coker} A$ is the zero module. In particular, $\operatorname{Coker} I_m$ is the zero module.
6. (Zero columns) If the first $n$ columns of $A' \in M_{m \times (n+1)}(R)$ are, in order, the columns of $A$ and its last column is $0$, then $K_{A'} = K_A$ and $\operatorname{Coker} A' = \operatorname{Coker} A$.
:::

## 직관

가군을 손에 쥐는 한 가지 방법은 생성원과 그 사이의 관계를 적는 것입니다. 예컨대 $\mathbb{Z}$-가군 $\mathbb{Z}_6$은 원소 하나 $[1]$로 생성되고, 그 원소는 "$6$배 하면 $0$"이라는 관계를 만족하며, 그 관계에서 나오는 것 말고는 다른 관계가 없습니다. 여핵은 이것을 거꾸로 해서 가군을 만듭니다. 생성원 $m$개를 $R^m$의 $e_1, \dots, e_m$으로 두고, 관계 $n$개를 행렬의 열 $n$개로 적은 다음, 열이 생성하는 부분가군으로 나눕니다. 그러면 $e_j$의 잉여류들은 열마다 적힌 관계를 만족하고((1)), 그 관계들에서 나오는 것 말고는 다른 관계를 만족하지 않습니다. 그래서 관계만 지키면 어디로든 준동형을 보낼 수 있습니다((2)).

어떤 가군 $M$이 이렇게 만든 가군과 같다는 것을 확인하려면, $M$을 생성하는 열을 하나 정하고 그 항들 사이의 관계 전체가 정확히 행렬의 열로 생성된다는 것을 보이면 됩니다((3)). 같은 가군을 제시하는 행렬은 하나가 아닙니다. 생성원을 가역행렬로 바꿔 잡으면 행 쪽에 가역행렬이 곱해지고, 관계의 열들을 가역행렬로 섞어 다시 적어도 열이 생성하는 부분가군은 그대로입니다. 그래서 동치인 행렬은 모두 같은 가군을 제시합니다((4)). 다음 단원은 이것으로 행렬을 대각행렬로 바꾸어 가군을 알아보기 쉬운 꼴로 적습니다.

## 성질의 증명

:::proof
[[quotient-module|몫가군]]의 (2)에 의해 $x + K_A = y + K_A$인 것은 정확히 $x - y \in K_A$일 때이고, 몫가군 $\operatorname{Coker} A$의 영원은 $K_A$이며, 모든 $r \in R^m$에서 $\sum_{j=1}^{m} r_j (e_j + K_A) = \bigl(\sum_{j=1}^{m} r_j e_j\bigr) + K_A = r + K_A$이다. 마지막 등식은 [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (iv)이다.

**(1)의 증명.** [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (ii)에 의해 $e_1, \dots, e_m$은 $R^m$을 생성하므로, 몫가군의 (4)의 (i)에 의해 그 잉여류들은 $\operatorname{Coker} A$를 생성한다. 첫 문단의 식에 $r = \mathbf{a}_k$를 넣으면 $\sum_{j=1}^{m} a_{j,k}(e_j + K_A) = \mathbf{a}_k + K_A$이고, $\mathbf{a}_k \in K_A$이므로 이것은 영원이다. 마지막 문장은 몫가군의 (2)와 $K_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다.

**(2)의 증명.** $\lambda : R^m \to N$을 열 $y_1, \dots, y_m$의 일차결합 사상이라 하자. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)에 의해 $\lambda$는 $R$-준동형이고, 모든 $j$에서 $\lambda(e_j) = y_j$이며, $\operatorname{Ran} \lambda = \operatorname{span}_R(y_1, \dots, y_m)$이고, $\operatorname{Ker} \lambda$는 $\sum_{j=1}^{m} r_j y_j = 0$인 $r$ 전체이다. 가정에 의해 모든 $k$에서 $\lambda(\mathbf{a}_k) = \sum_{j=1}^{m} a_{j,k} y_j = 0$이므로 $\mathbf{a}_k \in \operatorname{Ker} \lambda$이고, 생성한 부분가군과 유한생성 가군의 (1)에 의해 $K_A \subseteq \operatorname{Ker} \lambda$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 모든 $x \in R^m$에서 $g(x + K_A) = \lambda(x)$인 $R$-준동형 $g$가 있고, $g(e_j + K_A) = y_j$이다. 같은 성질을 갖는 $R$-준동형 $g'$이 있으면 $g$와 $g'$은 $\operatorname{Coker} A$를 생성하는 $e_j + K_A$에서 같은 값을 가지므로, [[free-module|자유 가군과 기저의 보편 성질]]의 (3)에 의해 $g' = g$이다. 가군의 제1 동형 정리의 (1)의 (iii)에 의해 $\operatorname{Ran} g = \operatorname{Ran} \lambda$이고, $g$가 단사인 것은 정확히 $\operatorname{Ker} \lambda = K_A$일 때이다. $K_A \subseteq \operatorname{Ker} \lambda$는 늘 성립하므로 이것은 $\operatorname{Ker} \lambda \subseteq K_A$와 같은 말이다.

**(3)의 증명.** 그런 열 $y_1, \dots, y_m$이 있다고 하자. 모든 $k$에서 $\mathbf{a}_k \in K_A$이므로 가정의 등식에 의해 $\sum_{j=1}^{m} a_{j,k} y_j = 0$이다. 따라서 (2)의 $g : \operatorname{Coker} A \to M$이 있고, $\operatorname{Ran} g = \operatorname{span}_R(y_1, \dots, y_m) = M$이므로 $g$는 전사이며, 가정의 등식과 (2)의 마지막 문장에 의해 단사이다. 그래서 $g$는 동형사상이고 $M \cong \operatorname{Coker} A$이다.

거꾸로 $h : \operatorname{Coker} A \to M$이 동형사상이라 하고 $y_j = h(e_j + K_A)$로 두자. (1)의 생성원의 상이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $y_1, \dots, y_m$은 $\operatorname{Ran} h = M$을 생성한다. $r \in R^m$이면 $h$가 $R$-준동형이므로 첫 문단의 식에 의해
$$
\begin{aligned}
\sum_{j=1}^{m} r_j y_j &= h\Bigl(\sum_{j=1}^{m} r_j (e_j + K_A)\Bigr) \\
&= h(r + K_A)
\end{aligned}
$$
이다. $h$는 단사이므로 이것이 $0$인 것은 정확히 $r + K_A$가 영원일 때, 곧 $r \in K_A$일 때이다.

**(4)의 증명.** [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (1)의 (iii)에 의해 $T_Q \circ T_{Q^{-1}} = T_{I_n} = i_{R^n}$이므로 $T_Q$는 전사이고, 같은 이유로 $T_P \circ T_{P^{-1}}$과 $T_{P^{-1}} \circ T_P$가 항등함수이므로 [[module-homomorphism|가군 준동형]]의 (4)의 (ii)에 의해 $T_P$는 동형사상이다. $T_{AQ} = T_A \circ T_Q$이고 $T_Q$가 전사이므로 $K_{AQ} = \operatorname{Ran}(T_A \circ T_Q) = \operatorname{Ran} T_A = K_A$이다. 그러면
$$
\begin{aligned}
T_P(K_A) &= \operatorname{Ran}(T_P \circ T_A) = K_{PA} \\
&= K_{(PA)Q} = K_B
\end{aligned}
$$
이다. 둘째 줄의 첫 등식은 앞 문장을 $PA$에 쓴 것이다. 가군의 제1 동형 정리의 (4)의 (i), (ii)를 $\varphi = T_P$, $N = K_A$, $N' = K_B$에 쓰면, 모든 $x$에서 $\theta(x + K_A) = Px + K_B$인 함수 $\theta$가 정확히 하나 있고 그것은 동형사상이다. $A$와 $B$가 동치이면 정의에 의해 이런 $P$, $Q$가 있으므로 $\operatorname{Coker} A \cong \operatorname{Coker} B$이다. 그러면 가군 준동형의 (4)의 (iii)에 의해 $M \cong \operatorname{Coker} A$인 것은 정확히 $M \cong \operatorname{Coker} B$일 때이다.

**(5)의 증명.** (i) $O$의 열은 모두 $0$이므로 $K_O = \operatorname{span}_R(0, \dots, 0) = \{0\}$이다. 몫가군의 (5)에 의해 $\pi_{\{0\}} : R^m \to R^m/\{0\}$은 동형사상이다.

(ii) $\mathrm{pr} : R^1 \to R$을 각 $x$를 성분 $x_1$로 보내는 함수라 하자. [[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 의해 $\mathrm{pr}$은 $R$-준동형이다. 가환환 위의 행렬의 (1)의 (i), (iv)에 의해 $x \in R^1$은 $x_1e_1$이고 $x = y$인 것은 정확히 $x_1 = y_1$일 때이므로, $\mathrm{pr}$은 전단사이고 동형사상이다. $A$의 $k$번째 열은 성분이 $a_k$인 $R^1$의 원소이므로, 가군 준동형의 핵과 상의 (4)에 의해
$$
\mathrm{pr}(K_A) = \operatorname{span}_R(a_1, \dots, a_n)
$$
이다. 오른쪽은 $R$-가군 $R$ 안에서 만든 것이고, 생성한 부분가군과 유한생성 가군의 (5)의 (i)에 의해 $I$와 같은 집합이다. 가군의 제1 동형 정리의 (4)의 (ii)에 의해 $R^1/K_A \cong R/I$이다. $n = 1$, $a_1 = d$로 두면 $I = dR$이다.

(iii) $A \in GL_m(R)$이면 (4)의 증명의 첫 문장과 같은 이유로 $T_A$는 전사이므로 $K_A = R^m$이고, 몫가군의 (5)에 의해 $R^m/R^m$은 영가군이다. $I_m \in GL_m(R)$이다(정역 위의 가역행렬과 GLₙ의 (1)의 (ii)).

**(6)의 증명.** $A'$의 열은 $\mathbf{a}_1, \dots, \mathbf{a}_n, 0$이고 $0 \in \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$이므로, 생성한 부분가군과 유한생성 가군의 (3)의 (iii)에 의해 $K_{A'} = K_A$이다. 나누는 부분가군이 같으므로 두 몫가군은 같다.
:::

## 예시와 반례

:::example[1 × 2 정수 행렬 (4 6)의 여핵]
$\mathbb{Z}$ 위의 $A = \begin{pmatrix} 4 & 6 \end{pmatrix}$에 (5)의 (ii)를 쓰면 $\operatorname{Coker} A \cong \mathbb{Z}/(4\mathbb{Z} + 6\mathbb{Z})$이다. $2 = 6 - 4$이므로 $2 \in 4\mathbb{Z} + 6\mathbb{Z}$이고, $4$와 $6$은 모두 $2$의 배수이므로 $4\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$이다. 따라서 $\operatorname{Coker} A \cong \mathbb{Z}/2\mathbb{Z}$이다. 생성원 하나에 "$4$배 하면 $0$", "$6$배 하면 $0$"이라는 두 관계를 주면, 두 관계에서 "$2$배 하면 $0$"이 나오고 그것이 전부라는 뜻이다.
:::

:::example[$\mathbb{Z}_6$을 두 생성원으로 제시하기]
$\mathbb{Z}$-가군 $\mathbb{Z}_6$에서 $y_1 = [2]$, $y_2 = [3]$으로 두자. $[1] = y_2 - y_1$이 $\mathbb{Z}_6$을 생성하므로 $y_1$, $y_2$도 $\mathbb{Z}_6$을 생성한다. 이제 정수 $r_1$, $r_2$에 대하여 $r_1y_1 + r_2y_2 = [2r_1 + 3r_2]$가 $[0]$인 것은 $6 \mid 2r_1 + 3r_2$일 때이다. 그러면 $3 \mid 2r_1$이므로 $3 \mid r_1$이고, $2 \mid 3r_2$이므로 $2 \mid r_2$이다. 거꾸로 $r_1 = 3s$, $r_2 = 2t$이면 $2r_1 + 3r_2 = 6(s + t)$이다. 그래서 관계 전체는
$$
\begin{aligned}
&\{(3s, 2t) : s, t \in \mathbb{Z}\} \\
&\quad = \operatorname{span}_{\mathbb{Z}}\bigl((3, 0), (0, 2)\bigr)
\end{aligned}
$$
이고, 이것은 $\operatorname{diag}(3, 2)$의 열이 생성하는 부분가군이다. (3)에 의해 $\operatorname{diag}(3, 2)$는 $\mathbb{Z}_6$의 제시이다. 생성원을 $[1]$ 하나로 잡으면 관계는 $6$의 배수 전체이므로 같은 (3)에 의해 $1 \times 1$ 행렬 $\begin{pmatrix} 6 \end{pmatrix}$도 $\mathbb{Z}_6$의 제시이다.
:::

:::counterexample[1 × 1 행렬 (12)는 ℤ₆을 제시하지 않는다]
$\mathbb{Z}_6$의 생성원 $[1]$은 관계 $12[1] = [0]$을 만족하므로, (2)에 의해 $e_1$의 잉여류를 $[1]$로 보내는 $\mathbb{Z}$-준동형 $g : \operatorname{Coker} \begin{pmatrix} 12 \end{pmatrix} \to \mathbb{Z}_6$이 있고 이것은 전사이다. 그러나 $6 \cdot [1] = [0]$인데 $6$은 $12$의 배수가 아니므로, (2)의 마지막 문장에 의해 $g$는 단사가 아니다. 실제로 (5)의 (ii)에 의해 $\operatorname{Coker} \begin{pmatrix} 12 \end{pmatrix} \cong \mathbb{Z}/12\mathbb{Z}$는 원소가 $12$개이고 $\mathbb{Z}_6$은 원소가 $6$개이므로 두 가군은 동형이 아니다. 생성원이 만족하는 관계 가운데 일부만 적은 행렬로는 그 가군을 얻지 못할 수 있다.
:::

:::check[R 위의 m × n 영행렬은 어떤 가군을 제시하는가?]
$R^m$이다. (5)의 (i)에 의해 $R^m \cong \operatorname{Coker} O$이다. 관계가 모두 자명하므로 생성원 $m$개가 아무 제약 없이 남는다.
:::

:::check[ℤ 위의 1 × 2 행렬 (2 3)의 여핵은 무엇인가?]
영가군이다. (5)의 (ii)에 의해 $\operatorname{Coker} \begin{pmatrix} 2 & 3 \end{pmatrix} \cong \mathbb{Z}/(2\mathbb{Z} + 3\mathbb{Z})$이고, $1 = 3 - 2 \in 2\mathbb{Z} + 3\mathbb{Z}$이므로 $2\mathbb{Z} + 3\mathbb{Z} = \mathbb{Z}$이다. 몫가군의 (6)의 (iii)에 의해 $\mathbb{Z}/\mathbb{Z}$는 영가군이다.
:::
