---
title: 1번째 호몰로지가 R/kR인 복합체
title_en: A Complex Whose First Homology Is R/kR
aliases: [C(k), Ξ_k, 첫째 호몰로지가 Z/k 인 복합체, H1 이 Z/k 인 복합체, 꼬임이 k 인 복합체, complex with first homology Z/k, Joswig's complex C(k)]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: 정수 k ≥ 2 마다 가운데 꼭짓점 위의 뿔과, 안쪽 사이클을 바깥 삼각형의 둘레에 k 번 감는 띠를 붙인 복합체 Ξ_k 를 정의한다. 마이어–비토리스 완전열로, 1번째 호몰로지는 삼각형의 둘레의 사이클 u_k 의 류가 생성하는 R/kR 와 동형이고 2번째 호몰로지는 ka = 0 인 a 전체와 동형임을 아무 계수환 R 에서 보인다. 모든 삼각형에 계수 1 이나 −1 을 준 2-사슬 w_k 의 경계가 k u_k 이다. 정수 계수에서는 1번째 호몰로지가 Z/kZ 이고 2번째는 영가군이다.
requires: [set, subset, set-operations, function, finite-set, power-set, well-ordering-principle, even-and-odd, division-theorem, integers-modulo-n, ring-examples, module, module-homomorphism, submodule, generated-submodule, quotient-module, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, finite-sums-in-a-ring, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, ordered-simplex-symbol, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, homology-of-simplex-and-its-boundary, cone-is-acyclic, elementary-collapse, mayer-vietoris-sequence, six-vertex-projective-plane-complex, klein-bottle-complex]
sources:
  - ref: joswig-computing-invariants
    loc: "Homology 절의 Examples 소절, invariants-body.tex:135–150; Figure 'Complex C(3)', invariants-body.tex:152–167 (그림 파일 3-cycle.eps)"
    checked: original
    note: "출처는 k ≥ 2 인 연결된 2차원 단체 복합체의 족 C(k) 가 있어 f(C(k)) = (1 + 3(k + 1), 3 + 12k, 9k) 이고 H₂(C(k)) = 0, H₁(C(k)) ≅ ℤ/k 라고 적고, 그림의 C(3) 에서 일반 k 의 정의를 쉽게 짐작할 수 있다고만 한다(140–143). 증명과 꼭짓점 목록은 없다. 그림 설명은 이름 없는 꼭짓점이 모두 서로 다르고 a, b, c 가 그림이 그리는 2-세포의 경계에 세 번씩 나온다고 적는다(165–166). 그림 파일의 선분 45 개는 안쪽 9각형 9, 바깥 9각형 9, 가운데 점에서 안쪽 꼭짓점으로 9, 바깥과 안쪽을 지그재그로 잇는 18 이고, 바깥 꼭짓점의 이름표는 a, b, c 가 차례로 되풀이된다(overpic 의 \\put, 155–163). 이 항목의 Ξ_3 은 a, b, c 를 0, 1, 2, 가운데 점을 3, 안쪽 꼭짓점을 q_j 로 두어 이 그림을 그대로 옮긴 것이다. 이 항목의 (1)의 (i)의 f-벡터는 출처의 식과 같다. 출처는 C(2) 가 실사영평면과 위상동형이고 이 족에서 유일한 다양체라 적는데(143–144), 이 항목은 이것을 다루지 않는다. 출처는 비자명한 호몰로지 사이클이 꼭짓점 {a, b, c} 가 유도하는 부분 복합체에 실린다고 적는다(144–145). 이 항목의 u_k 가 그 사이클이다. 출처의 'C(k) 는 ℚ-비순환이다'(145)는 (5)의 (iii)에서 k 가 가역원인 경우에 해당한다. 출처는 C(k) 들과 삼각형으로 나눈 원기둥을 쐐기로 거듭 이어 모든 유한생성 아벨군을 1번째 정수 호몰로지로 얻는다고 적는데(145–150), 이 항목은 그것을 진술하지 않는다. 출처의 기호 C(k) 는 이 사이트에서 사슬 복합체 C(K; R) 와 겹쳐 Ξ_k 로 바꿨다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 정의의 삼각형 목록으로 k = 2, 3, 4, 5 의 정수 계수 호몰로지를 스미스 표준형으로 따로 계산해 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 생성하는 단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 두 복합체의 합집합·교집합은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 나머지는 [[division-theorem|나눗셈 정리]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 열의 합 $\sum_{j=m}^{n}$은 그 항목의 것이다. 정수 $k$에 대하여 $R$의 원소 $k \cdot 1$을 그냥 $k$로도 쓴다. 가군의 (1)의 (iv)에 의해 $R$-가군의 모든 원소 $x$에서 $kx = k \cdot x$이다. $kR = \{ka : a \in R\}$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 뜻에서 $k$가 생성한 $R$의 부분가군이고, 몫가군 $R/kR$는 [[quotient-module|몫가군]]의 것이다. $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 부분가군은 [[submodule|부분가군]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. $e_\sigma$와 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 방향 기호 $[a, b]$, $[a, b, c]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 뿔 조건은 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것, 자유로운 단체와 기본 붕괴는 [[elementary-collapse|기본 붕괴와 호몰로지]]의 것이다.

**꼭짓점.** $k \ge 2$인 정수 $k$를 하나 정한다. $0 \le j \le 3k - 1$이면 $q_j = j + 4$로 두고, $q_{3k} = 4$로 둔다. $0 \le j \le 3k$이면 $j$를 $3$으로 나눈 나머지를 $o_j$로 둔다.

**복합체.** $0 \le j \le 3k - 1$마다 세 삼각형
$$
\begin{aligned}
\gamma_j &= \{3, q_j, q_{j+1}\}, \\
\alpha_j &= \{q_j, q_{j+1}, o_{j+1}\}, \\
\beta_j &= \{q_j, o_j, o_{j+1}\}
\end{aligned}
$$
을 둔다. 이 $9k$개의 집합이 생성하는 단체 복합체를 $\Xi_k$라 하고, $\gamma_0, \dots, \gamma_{3k-1}$이 생성하는 단체 복합체를 $X$, $\alpha_0, \dots, \alpha_{3k-1}$과 $\beta_0, \dots, \beta_{3k-1}$이 생성하는 단체 복합체를 $Y$, $A = X \cap Y$로 둔다. $\{0, 1, 2\}$ 위의 단체의 둘레를 $L$이라 한다. $\Xi_k$, $X$, $Y$, $A$, $L$은 이 항목 안의 이름이다.

**사슬.** 다음 사슬을 둔다. 각 기호의 꼭짓점 집합이 부분 복합체 $M$의 단체이면 같은 식을 $M$의 사슬로도 읽는다.
$$
\begin{aligned}
u_k &= [0, 1] + [1, 2] + [2, 0], \\
v_k &= \sum_{j=0}^{3k-1} [q_j, q_{j+1}], \\
c_k &= \sum_{j=0}^{3k-1} [3, q_j, q_{j+1}], \\
y_k &= \sum_{j=0}^{3k-1} \bigl([q_j, q_{j+1}, o_{j+1}] \\
&\qquad\quad - [q_j, o_j, o_{j+1}]\bigr), \\
w_k &= c_k - y_k
\end{aligned}
$$

다음이 성립한다.

1. (단체)
   - (i) $q_0, \dots, q_{3k-1}$은 $4$ 이상인 서로 다른 정수이다. $0 \le j \le 3k - 1$이면 $o_{j+1}$은 $o_j \in \{0, 1\}$일 때 $o_j + 1$이고 $o_j = 2$일 때 $0$이다. $o_{3k} = 0$이고, $0 \le m \le k - 1$이면 $o_{3m} = 0$, $o_{3m+1} = 1$, $o_{3m+2} = 2$이다. $\Xi_k$의 단체는 꼭짓점 $3k + 4$개, 변 $12k + 3$개, 삼각형 $9k$개이고, 원소가 $4$개 이상인 단체는 없다.
   - (ii) $X$와 $Y$는 $\Xi_k$의 부분 복합체이고 $\Xi_k = X \cup Y$이다. $A$의 단체는 정확히 $\{q_j\}$와 $\{q_j, q_{j+1}\}$($0 \le j \le 3k - 1$)이다.
   - (iii) $X$는 꼭짓점 $3$에서 뿔 조건을 만족한다.
   - (iv) $Y$에서 다음 순서대로 $9k$번의 기본 붕괴를 하면 각 단계의 $\tau$는 그때의 복합체에서 자유롭고 그것을 진부분집합으로 품는 유일한 단체가 적힌 $\sigma$이며, 마지막에 $L$이 남는다. 먼저 $j = 0, 1, \dots, 3k - 1$의 차례로 $(\{q_j, q_{j+1}\}, \alpha_j)$, 다음에 같은 차례로 $(\{q_j, o_j\}, \beta_j)$, 마지막에 같은 차례로 $(\{q_j\}, \{q_j, o_{j+1}\})$이다.
2. (사슬의 경계) $u_k \in Z_1(Y; R)$, $v_k \in Z_1(A; R)$이다. $X$에서 $\partial_2(c_k) = v_k$이고, $Y$에서 $\partial_2(y_k) = v_k - k u_k$이며, $\Xi_k$에서
   $$
   \partial_2(w_k) = k u_k
   $$
   이다. $w_k$는 $\Xi_k$의 모든 삼각형 $\sigma$에서 $w_k(\sigma) \in \{1, -1\}$이다. $a \in R$이고 $ka = 0$이면 $a w_k \in Z_2(\Xi_k; R)$이다.
3. (조각의 호몰로지)
   - (i) $A$는 연결된 복합체이고, $r \in R$를 $r v_k + B_1(A; R)$로 보내는 함수 $R \to H_1(A; R)$는 동형사상이다.
   - (ii) $r \in R$를 $r u_k + B_1(Y; R)$로 보내는 함수 $R \to H_1(Y; R)$는 동형사상이고, $H_2(Y; R)$는 영가군이다.
   - (iii) $H_1(X; R)$와 $H_2(X; R)$는 영가군이다.
4. (호몰로지)
   - (i) $\Xi_k$는 연결된 복합체이고 $H_0(\Xi_k; R) \cong R$이다.
   - (ii) $r \in R$를 $r u_k + B_1(\Xi_k; R)$로 보내는 함수 $R \to H_1(\Xi_k; R)$는 전사인 $R$-준동형이고 그 핵은 $kR$이다. 따라서 $r + kR$를 $r u_k + B_1(\Xi_k; R)$로 보내는 함수가 잘 정의되고, 그것은 $R/kR$에서 $H_1(\Xi_k; R)$로의 동형사상이다.
   - (iii) $\{a \in R : ka = 0\}$은 $R$의 부분가군이고, $a$를 $a w_k + B_2(\Xi_k; R)$로 보내는 함수는 그 부분가군에서 $H_2(\Xi_k; R)$로의 동형사상이다.
   - (iv) $p \notin \{0, 1, 2\}$이면 $H_p(\Xi_k; R)$는 영가군이다.
5. (계수에 따라)
   - (i) $R = \mathbb{Z}$이면 $H_1(\Xi_k; \mathbb{Z}) \cong \mathbb{Z}/k\mathbb{Z}$이고 이것은 영가군이 아니며, $H_2(\Xi_k; \mathbb{Z})$는 영가군이다.
   - (ii) $R$에서 $k = 0$이면, $r$을 $r u_k + B_1(\Xi_k; R)$로 보내는 함수와 $a$를 $a w_k + B_2(\Xi_k; R)$로 보내는 함수는 각각 $R$에서 $H_1(\Xi_k; R)$, $H_2(\Xi_k; R)$로의 동형사상이다.
   - (iii) $k$가 $R$의 가역원이면 $H_1(\Xi_k; R)$와 $H_2(\Xi_k; R)$는 영가군이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Fix an integer $k \ge 2$. Put $q_j = j + 4$ for $0 \le j \le 3k - 1$ and $q_{3k} = 4$, and let $o_j$ be the remainder of $j$ on division by $3$ for $0 \le j \le 3k$. For $0 \le j \le 3k - 1$ let $\gamma_j = \{3, q_j, q_{j+1}\}$, $\alpha_j = \{q_j, q_{j+1}, o_{j+1}\}$, $\beta_j = \{q_j, o_j, o_{j+1}\}$. Let $\Xi_k$ be the complex generated by these $9k$ sets, $X$ the one generated by the $\gamma_j$, $Y$ the one generated by the $\alpha_j$ and $\beta_j$, $A = X \cap Y$, and $L$ the boundary of the simplex on $\{0, 1, 2\}$. Write $k$ also for $k \cdot 1 \in R$. Put $u_k = [0,1] + [1,2] + [2,0]$, $v_k = \sum_{j=0}^{3k-1} [q_j, q_{j+1}]$, $c_k = \sum_{j=0}^{3k-1} [3, q_j, q_{j+1}]$, $y_k = \sum_{j=0}^{3k-1} ([q_j, q_{j+1}, o_{j+1}] - [q_j, o_j, o_{j+1}])$ and $w_k = c_k - y_k$, each read in any subcomplex containing the simplices involved.

1. (i) The $q_j$ ($j < 3k$) are distinct integers $\ge 4$; $o_{j+1} = o_j + 1$ if $o_j \in \{0, 1\}$ and $o_{j+1} = 0$ if $o_j = 2$; $o_{3k} = 0$ and $o_{3m}, o_{3m+1}, o_{3m+2} = 0, 1, 2$. $\Xi_k$ has $3k + 4$ vertices, $12k + 3$ edges, $9k$ triangles and no simplex with $4$ or more elements. (ii) $X$, $Y$ are subcomplexes with $\Xi_k = X \cup Y$, and the simplices of $A$ are exactly the $\{q_j\}$ and $\{q_j, q_{j+1}\}$. (iii) $X$ satisfies the cone condition at $3$. (iv) In $Y$ the $9k$ elementary collapses $(\{q_j, q_{j+1}\}, \alpha_j)$, then $(\{q_j, o_j\}, \beta_j)$, then $(\{q_j\}, \{q_j, o_{j+1}\})$, each for $j = 0, \dots, 3k - 1$ in turn, are legitimate and end at $L$.
2. $u_k \in Z_1(Y; R)$, $v_k \in Z_1(A; R)$; $\partial_2(c_k) = v_k$ in $X$, $\partial_2(y_k) = v_k - k u_k$ in $Y$, and $\partial_2(w_k) = k u_k$ in $\Xi_k$. Every coefficient of $w_k$ on a triangle is $\pm 1$. If $ka = 0$ then $a w_k$ is a $2$-cycle.
3. $A$ is connected and sending $r$ to $r v_k + B_1(A; R)$ is an isomorphism $R \to H_1(A; R)$; sending $r$ to $r u_k + B_1(Y; R)$ is an isomorphism $R \to H_1(Y; R)$ and $H_2(Y; R) = 0$; $H_1(X; R) = H_2(X; R) = 0$.
4. $\Xi_k$ is connected and $H_0(\Xi_k; R) \cong R$. The map sending $r$ to $r u_k + B_1(\Xi_k; R)$ is a surjective homomorphism $R \to H_1(\Xi_k; R)$ with kernel $kR$, so it induces an isomorphism $R/kR \to H_1(\Xi_k; R)$. The set $\{a \in R : ka = 0\}$ is a submodule and sending $a$ to $a w_k + B_2(\Xi_k; R)$ is an isomorphism from it onto $H_2(\Xi_k; R)$. $H_p(\Xi_k; R) = 0$ for $p \notin \{0, 1, 2\}$.
5. For $R = \mathbb{Z}$: $H_1 \cong \mathbb{Z}/k\mathbb{Z} \ne 0$ and $H_2 = 0$. If $k = 0$ in $R$, both maps above are isomorphisms from $R$. If $k$ is a unit in $R$, $H_1$ and $H_2$ vanish.

The proof uses the rules of integer arithmetic.
:::

## 직관

$\Xi_k$는 두 조각으로 이루어져 있습니다. $X$는 가운데 꼭짓점 $3$에서 안쪽 사이클 $q_0, q_1, \dots, q_{3k-1}$로 뻗은 삼각형들, 곧 그 사이클 위의 뿔이고 원판 모양입니다. $Y$는 안쪽 사이클과 바깥쪽 꼭짓점 열 $o_0, o_1, \dots, o_{3k}$ 사이를 삼각형으로 메운 띠입니다. 바깥쪽 열은 $0, 1, 2, 0, 1, 2, \dots$를 되풀이하므로 띠의 바깥 가장자리는 삼각형 $\{0, 1, 2\}$의 둘레를 $k$번 돕니다. 그래서 띠 $Y$ 안에서는 안쪽 사이클 $v_k$가 바깥 사이클 $u_k$의 $k$배와 호몰로그이고((2)의 $\partial_2(y_k) = v_k - k u_k$), 띠는 붕괴로 삼각형의 둘레에 닿아 $H_1(Y; R) \cong R$입니다.

이제 원판 $X$를 붙이면 $v_k$가 경계가 됩니다. 따라서 $k u_k$도 경계가 되어 $1$번째 호몰로지는 $u_k$의 류가 생성하는 $R$를 $kR$로 나눈 몫이 됩니다. 마이어–비토리스 완전열이 이것을 정확히 말해 줍니다. 겹치는 부분 $A$는 안쪽 사이클이고, 그 $1$번째 호몰로지의 생성원 $v_k$가 $X$ 쪽에서는 $0$으로, $Y$ 쪽에서는 $u_k$의 $k$배로 갑니다. 그 상으로 나눈 몫이 $H_1(\Xi_k; R)$이고, 그 핵, 곧 $ka = 0$인 $a$의 $a v_k$가 $H_2(\Xi_k; R)$입니다. $2$-순환은 원판과 띠를 합친 $a w_k = a c_k - a y_k$이고, 그 경계 $ka\, u_k$가 $0$이 되는 것이 $ka = 0$이라는 조건입니다.

$k = 2$이면 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]와 같은 모양의 결과입니다. 거기서도 모든 삼각형에 계수 $\pm 1$을 준 $2$-사슬의 경계가 한 사이클의 $2$배였습니다. 다만 $\Xi_k$에서 $k \ge 3$이면 변 $\{0, 1\}$은 삼각형 $k$개에 듭니다(아래 반례).

## 증명

:::idea
$\Xi_k$를 뿔 $X$와 띠 $Y$로 나누고 마이어–비토리스 완전열을 씁니다. $X$는 비순환이고, $Y$는 붕괴로 삼각형의 둘레에 닿으며, 교집합 $A$는 사이클 하나입니다. 남는 일은 $A$의 생성원 $v_k$가 $Y$에서 $k u_k$와 호몰로그라는 것($y_k$)과, 연결 준동형이 $a w_k$의 류를 $a v_k$의 류로 보낸다는 것을 확인하는 것입니다.
:::

:::proof
**(1)의 (i).** $0 \le j \le 3k - 1$이면 $q_j = j + 4 \ge 4$이고, $j \ne j'$이면 $q_j \ne q_{j'}$이다. 나눗셈 정리에 의해 $j = 3m + r$, $0 \le r \le 2$인 정수 $m$, $r$이 하나뿐이고 $o_j = r$이다. $r \le 1$이면 $j + 1 = 3m + (r + 1)$이고 $0 \le r + 1 \le 2$이므로 $o_{j+1} = r + 1$이다. $r = 2$이면 $j + 1 = 3(m + 1) + 0$이므로 $o_{j+1} = 0$이다. $3k = 3k + 0$, $3m + 1 = 3m + 1$ 등에서 $o_{3k} = 0$, $o_{3m} = 0$, $o_{3m+1} = 1$, $o_{3m+2} = 2$이다. 특히 모든 $o_j$는 $\{0, 1, 2\}$에 들고 $o_j \ne o_{j+1}$이다.

[[abstract-simplicial-complex|단체 복합체]]의 생성하는 단체 복합체의 정의와 그 항목의 (5)의 (i)에 의해 $\Xi_k$의 단체는 $9k$개의 삼각형의 공집합이 아닌 부분집합 전체이고, 원소가 $4$개 이상인 집합은 없다. 꼭짓점은 $0, 1, 2$($o_0, o_1, o_2$), $3$, $q_0, \dots, q_{3k-1}$의 $3k + 4$개이다($q_{3k} = q_0$).

삼각형: $\gamma_j$는 $3$을 품고, $\alpha_j$는 $4$ 이상인 원소가 $q_j$, $q_{j+1}$의 둘이고, $\beta_j$는 $4$ 이상인 원소가 $q_j$ 하나이며, $\alpha_j$와 $\beta_j$는 $3$을 품지 않는다. 그래서 세 종류는 서로 다르다. $\beta_j$는 그 $4$ 이상인 원소로 $j$가 정해진다. $\gamma_j$와 $\alpha_j$는 $\{q_j, q_{j+1}\}$로 $j$가 정해진다. 실제로 $0 \le i < j \le 3k - 1$이고 $\{q_i, q_{i+1}\} = \{q_j, q_{j+1}\}$이라 하면 $q_i \ne q_j$이므로 $q_i = q_{j+1}$이고 $q_{i+1} = q_j$이다. $i + 1 \le 3k - 1$이면 $i + 1 = j$이고 $q_i = q_{i+2}$이므로 $i + 2 = 3k$, $i = 0$, $3k = 2$가 되어 $k \ge 2$에 어긋난다. $i + 1 = 3k$이면 $i = 3k - 1 \ge j$가 되어 어긋난다. 따라서 삼각형은 $3k + 3k + 3k = 9k$개이다.

변: 삼각형의 변은 다음 다섯 종류이다($0 \le j \le 3k - 1$).
$$
\begin{aligned}
&\{3, q_j\}, \quad \{q_j, q_{j+1}\}, \quad \{q_j, o_j\}, \\
&\{q_j, o_{j+1}\}, \quad \{o_j, o_{j+1}\}
\end{aligned}
$$
$\gamma_j$의 변은 $\{3, q_j\}$, $\{3, q_{j+1}\}$, $\{q_j, q_{j+1}\}$이고, $\alpha_j$의 변은 $\{q_j, q_{j+1}\}$, $\{q_j, o_{j+1}\}$, $\{q_{j+1}, o_{j+1}\}$이며, $\beta_j$의 변은 $\{q_j, o_j\}$, $\{q_j, o_{j+1}\}$, $\{o_j, o_{j+1}\}$이다. $\{3, q_{j+1}\}$과 $\{q_{j+1}, o_{j+1}\}$은 $j + 1 \le 3k - 1$이면 번호 $j + 1$의 것이고, $j + 1 = 3k$이면 $q_{3k} = q_0$, $o_{3k} = 0 = o_0$이므로 번호 $0$의 것이다. 다섯 종류는 서로 다르다. 첫째는 $3$을 품고, 둘째는 $4$ 이상인 원소가 둘, 셋째와 넷째는 $4$ 이상인 원소가 하나와 $2$ 이하인 원소가 하나, 다섯째는 $2$ 이하인 원소만 갖는다. 셋째와 넷째는 $q_j$가 같으면 $j$가 같고 $o_j \ne o_{j+1}$이므로 다르다. 첫째, 셋째, 넷째는 $q_j$로, 둘째는 위의 논법으로 $j$가 정해지므로 각각 $3k$개이고, 다섯째는 $o_j \ne o_{j+1}$인 $\{0, 1, 2\}$의 원소 둘인 부분집합이므로 $\{0,1\}$, $\{1,2\}$, $\{0,2\}$의 셋이며 셋 모두 나온다($j = 0, 1, 2$). 따라서 변은 $4 \cdot 3k + 3 = 12k + 3$개이다.

**(1)의 (ii).** $X$와 $Y$의 단체는 각각 $\gamma_j$들, $\alpha_j$와 $\beta_j$들의 공집합이 아닌 부분집합이므로 $\Xi_k$의 단체이고, 공집합이 아닌 부분집합을 다시 품는다. 따라서 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 정의에 의해 $\Xi_k$의 부분 복합체이다. $\Xi_k$의 단체는 어느 삼각형의 부분집합이므로 $X$나 $Y$에 들고, $\Xi_k = X \cup Y$이다. $\rho \in A$이면 $\rho \subseteq \gamma_i$인 $i$와 $\rho$를 품는 $\alpha_l$이나 $\beta_l$이 있다. $\alpha_l$과 $\beta_l$은 $3$을 품지 않으므로 $3 \notin \rho$이고 $\rho \subseteq \{q_i, q_{i+1}\}$이다. 거꾸로 $\{q_i, q_{i+1}\}$의 공집합이 아닌 부분집합은 $\gamma_i$와 $\alpha_i$의 부분집합이므로 $A$에 든다. $q_{3k} = q_0$이므로 $A$의 단체는 진술의 것이다.

**(1)의 (iii).** $X$의 단체 $\rho$는 어떤 $\gamma_j$의 부분집합이고, $\rho \cup \{3\} \subseteq \gamma_j$는 공집합이 아니므로 $X$의 단체이다.

**(1)의 (iv).** $Y$의 단체는 $\alpha_j$, $\beta_j$와 (i)의 둘째부터 다섯째 종류의 변과 꼭짓점 $0, 1, 2, q_0, \dots, q_{3k-1}$이다. 원소가 $4$개 이상인 단체가 없으므로, 변 $\tau$를 진부분집합으로 품는 단체는 $\tau$를 품는 삼각형이고 꼭짓점 $\{x\}$를 진부분집합으로 품는 단체는 $x$를 품는 변과 삼각형이다. 기본 붕괴는 단체를 빼기만 한다.

첫째 무리: $\{q_j, q_{j+1}\}$을 품는 $Y$의 삼각형은 $4$ 이상인 원소가 둘인 $\alpha_i$이고, $\{q_i, q_{i+1}\} = \{q_j, q_{j+1}\}$이므로 (i)에 의해 $i = j$이다. 앞 단계는 $\alpha_i$, $\{q_i, q_{i+1}\}$($i < j$)만 뺐으므로 $\{q_j, q_{j+1}\}$과 $\alpha_j$는 남아 있고, $\{q_j, q_{j+1}\}$은 자유롭다. 둘째 무리: 첫째 무리가 끝나면 $\alpha$는 모두 빠졌고, $\{q_j, o_j\}$를 품는 남은 삼각형은 $4$ 이상인 원소가 $q_j$인 $\beta_j$뿐이다. 셋째 무리: 삼각형은 모두 빠졌다. $q_j$를 품는 $Y$의 변은 $\{q_j, q_{j+1}\}$, $\{q_{j-1}, q_j\}$(또는 $j = 0$이면 $\{q_{3k-1}, q_0\}$), $\{q_j, o_j\}$, $\{q_j, o_{j+1}\}$이고, 앞의 둘은 첫째 무리에서, 셋째는 둘째 무리에서 빠졌다. 셋째 무리의 앞 단계는 $q_i$($i < j$)를 품는 변만 뺐으므로 $\{q_j, o_{j+1}\}$은 남아 있다. 따라서 $\{q_j\}$는 자유롭고 그것을 진부분집합으로 품는 유일한 단체가 $\{q_j, o_{j+1}\}$이다. 세 무리가 끝나면 남는 것은 꼭짓점 $0, 1, 2$와 다섯째 종류의 변 $\{0,1\}$, $\{1,2\}$, $\{0,2\}$, 곧 $L$이다.

**(2).** [[boundary-map|경계 사상]]의 (4)의 (i)과 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (2)에 의해 $\partial_1(u_k) = ([1] - [0]) + ([2] - [1]) + ([0] - [2]) = 0$이다. $\partial_1$은 $R$-준동형이므로 $\partial_1(v_k) = \sum_{j=0}^{3k-1} ([q_{j+1}] - [q_j])$이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi)(망원 합)에 의해 이것은 $[q_{3k}] - [q_0] = 0$이다.

경계 사상의 (4)의 (ii)에 의해 $\partial_2([3, q_j, q_{j+1}]) = [q_j, q_{j+1}] - [3, q_{j+1}] + [3, q_j]$이다. 합을 항별로 나누고(환의 유한 합의 (6)의 (i)) 망원 합을 쓰면
$$
\begin{aligned}
\partial_2(c_k) &= v_k - \bigl([3, q_{3k}] - [3, q_0]\bigr) \\
&= v_k
\end{aligned}
$$
이다. 같은 식으로
$$
\begin{aligned}
&\partial_2([q_j, q_{j+1}, o_{j+1}] - [q_j, o_j, o_{j+1}]) \\
&\quad = [q_j, q_{j+1}] - [o_j, o_{j+1}] \\
&\qquad + [q_{j+1}, o_{j+1}] - [q_j, o_j]
\end{aligned}
$$
이다($[q_j, o_{j+1}]$이 두 번 나와 지워진다). $j$에 대해 더하면 망원 합에 의해 마지막 두 항의 합은 $[q_{3k}, o_{3k}] - [q_0, o_0] = 0$이므로 $\partial_2(y_k) = v_k - \sum_{j=0}^{3k-1} [o_j, o_{j+1}]$이다. 끝으로 $0 \le m \le k$인 정수 $m$에 대한 귀납으로 $\sum_{j=0}^{3m-1} [o_j, o_{j+1}] = m \cdot u_k$를 보인다. $m = 0$이면 빈 합이므로 양쪽이 $0$이다(환의 유한 합의 (1)). $m < k$에서 성립하면, 환의 유한 합의 (2)를 세 번 쓰고 (i)의 $o_{3m} = 0$, $o_{3m+1} = 1$, $o_{3m+2} = 2$, $o_{3m+3} = 0$(마지막은 $m + 1 \le k - 1$이면 (i)에서, $m + 1 = k$이면 $o_{3k} = 0$에서)을 넣어
$$
\begin{aligned}
&\sum_{j=0}^{3m+2} [o_j, o_{j+1}] \\
&\quad = m \cdot u_k + [0, 1] + [1, 2] + [2, 0] \\
&\quad = (m + 1) \cdot u_k
\end{aligned}
$$
이다. $m = k$로 두면 $\partial_2(y_k) = v_k - k u_k$이다. 따라서 $\partial_2(w_k) = v_k - (v_k - k u_k) = k u_k$이다.

$w_k$의 정의에서 각 삼각형은 정확히 한 항에 나오므로((1)의 (i)에서 $9k$개가 서로 다르다) 꼭짓점 열과 방향 기호의 (3)에 의해 그 계수는 $1$이나 $-1$이다. $ka = 0$이면 $\partial_2(a w_k) = a k u_k = (ka) u_k = 0$이다.

**(3)의 (i).** $A$의 그래프에서 $q_j$와 $q_{j+1}$은 인접하므로([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (1)) $j$에 대한 귀납으로 모든 $q_j$가 $q_0$의 성분 $[q_0]_{G_A}$에 들고, 그 항목의 (4)의 (i)에 의해 $A$는 연결된 복합체이다. $A$에는 삼각형이 없으므로 경계 사상의 (5)에 의해 $\partial_2$는 영 준동형이고 $B_1(A; R) = \{0\}$이다.

$z \in Z_1(A; R)$라 하자. $\varepsilon_j = \{q_j, q_{j+1}\}$로 두면 (1)의 (ii)와 (i)에 의해 $\varepsilon_0, \dots, \varepsilon_{3k-1}$은 $A$의 변 전체를 한 번씩 늘어놓은 것이다. $q_j$($1 \le j \le 3k - 1$)를 품는 변은 $\varepsilon_{j-1}$과 $\varepsilon_j$이고, $q_0$을 품는 변은 $\varepsilon_{3k-1}$과 $\varepsilon_0$이다. 경계 사상의 (2)의 (iii)을 $\tau = \{q_j\}$에 쓰면 $0 = \partial_1(z)(\{q_j\})$는 이 두 변에서의 $z$의 값에 각각 $1$이나 $-1$을 곱해 더한 것이다. 그래서 두 변 가운데 한 변에서 $z$가 $0$이면 다른 변에서도 $0$이다. 이제 $r = z(\varepsilon_0)$로 두고 $z' = z - r v_k$라 하자. $q_0 < q_1$이므로 꼭짓점 열과 방향 기호의 (1)에 의해 $[q_0, q_1] = e_{\varepsilon_0}$이고, (1)의 (i)에서 $\varepsilon_j$($j \ne 0$)는 $\varepsilon_0$과 다르므로 $v_k(\varepsilon_0) = 1$이다. 따라서 $z' \in Z_1(A; R)$이고 $z'(\varepsilon_0) = 0$이다. $j = 1, 2, \dots, 3k - 1$의 차례로 꼭짓점 $q_j$에 위의 사실을 쓰면 $z'(\varepsilon_j) = 0$이다. 따라서 $z' = 0$이고 $z = r v_k$이다. 곧 $Z_1(A; R) = \{r v_k : r \in R\}$이다. $r v_k = 0$이면 $r = r v_k(\varepsilon_0) = 0$이다. 그래서 $r$을 $r v_k + B_1(A; R)$로 보내는 함수는 전단사인 $R$-준동형이다.

**(3)의 (ii).** (1)의 (iv)와 [[elementary-collapse|기본 붕괴와 호몰로지]]의 (5)에 의해 $L$은 $Y$의 부분 복합체이고, 모든 $p$에서 포함이 주는 준동형 $J^{L,Y}_p$는 동형사상이다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)를 $V = \{0, 1, 2\}$($n = 2$)에 쓰면 (iii)에 의해 $H_2(L; R)$는 영가군이고, (i)에 의해, $r$을 $r z_V + B_1(L; R)$로 보내는 함수가 동형사상이며, 경계 사상의 (4)의 (ii)에 의해 $z_V = [1, 2] - [0, 2] + [0, 1]$이고 꼭짓점 열과 방향 기호의 (2)에 의해 이것은 $u_k$와 같은 식이다. 기본 붕괴와 호몰로지의 $J^{L,Y}_1$의 정의와 꼭짓점 열과 방향 기호의 (5)에 의해 $J^{L,Y}_1(r z_V + B_1(L; R)) = r u_k + B_1(Y; R)$이다. 두 동형사상의 합성이므로 진술의 함수는 동형사상이고([[module-homomorphism|가군 준동형과 동형사상]]의 (3)), $H_2(Y; R)$는 영가군과 동형이므로 영가군이다.

**(3)의 (iii).** (1)의 (iii)과 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (3)에 의해 $p \ne 0$이면 $H_p(X; R)$는 영가군이다.

**(4)의 (iii).** [[mayer-vietoris-sequence|마이어–비토리스 완전열]]을 $K_1 = X$, $K_2 = Y$에 쓰자. (1)의 (ii)에 의해 그 항목의 $K$는 $\Xi_k$, 교집합은 $A$이다. 그 항목의 $\mu_p$, $\nu_p$, $\delta_p$와 포함의 사슬 사상 $j^{L', M}$을 쓰고, (3)의 (i)과 (ii)의 동형사상을 각각 $\varphi_A$, $\varphi_Y$라 하자.

먼저 $\mu_1(\varphi_A(r)) = (0, -\varphi_Y(kr))$이다. 마이어–비토리스 완전열의 진술 머리의 식과 꼭짓점 열과 방향 기호의 (5)에 의해
$$
\begin{aligned}
&H_1(j^{A,Y})\bigl(r v_k + B_1(A; R)\bigr) \\
&\quad = r v_k + B_1(Y; R)
\end{aligned}
$$
이고(오른쪽의 $v_k$는 $Y$의 사슬), (2)에 의해 $r v_k - r k u_k = \partial_2(r y_k) \in B_1(Y; R)$이므로 이것은 $kr\, u_k + B_1(Y; R) = \varphi_Y(kr)$이다. 첫째 성분은 영가군 $H_1(X; R)$의 원소이므로 $0$이다.

$\varphi_Y$가 단사이므로 $\mu_1(\varphi_A(r)) = 0$인 것은 정확히 $kr = 0$일 때이다. $\varphi_A$가 전사이므로
$$
\operatorname{Ker} \mu_1 = \{\varphi_A(a) : a \in R,\ ka = 0\}
$$
이다. 한편 마이어–비토리스 완전열의 (5)의 (i)을 $p = 2$에 쓰면, $H_2(X; R)$와 $H_2(Y; R)$가 영가군이므로((3)의 (ii), (iii)) $\delta_2$는 단사이고 $\operatorname{Ran} \delta_2 = \operatorname{Ker} \mu_1$이다.

$T = \{a \in R : ka = 0\}$으로 두자. $a, b \in T$, $r \in R$이면 $k(ra + b) = r(ka) + kb = 0$이므로 $T$는 부분가군이다. $a \in T$이면 (2)에 의해 $a w_k \in Z_2(\Xi_k; R)$이다. $d = a c_k \in C_2(X; R)$, $e = -a y_k \in C_2(Y; R)$로 두면 마이어–비토리스 완전열의 $\psi_2$에 대하여 꼭짓점 열과 방향 기호의 (5)에 의해 $\psi_2(d, e) = a c_k - a y_k = a w_k$이다. (2)에 의해 $X$에서 $\partial_2(d) = a v_k$이고, $a v_k \in C_1(A; R)$를 포함으로 옮긴 것이 이것이다. 따라서 마이어–비토리스 완전열의 (3)에 의해
$$
\begin{aligned}
&\delta_2\bigl(a w_k + B_2(\Xi_k; R)\bigr) \\
&\quad = a v_k + B_1(A; R) = \varphi_A(a)
\end{aligned}
$$
이다. 진술의 함수를 $\Phi : T \to H_2(\Xi_k; R)$라 하면 $\Phi$는 $R$-준동형이고 $\delta_2 \circ \Phi = \varphi_A$($T$로 제한한 것)이다. $\Phi(a) = 0$이면 $\varphi_A(a) = 0$이고 $\varphi_A$가 단사이므로 $a = 0$이다. $\eta \in H_2(\Xi_k; R)$이면 $\delta_2(\eta) \in \operatorname{Ker} \mu_1$이므로 $\delta_2(\eta) = \varphi_A(a)$인 $a \in T$가 있고, $\delta_2(\eta) = \delta_2(\Phi(a))$이며 $\delta_2$가 단사이므로 $\eta = \Phi(a)$이다. 따라서 $\Phi$는 동형사상이다.

**(4)의 (ii).** $A$는 연결된 복합체이므로 마이어–비토리스 완전열의 (4)의 (iii)에 의해 $\nu_1$은 전사이다. $H_1(X; R)$가 영가군이고 $\varphi_Y$가 전사이므로 $H_1(X; R) \oplus H_1(Y; R)$의 원소는 모두 $(0, \varphi_Y(s))$ 꼴이고, 진술 머리의 식에 의해
$$
\begin{aligned}
&\nu_1\bigl(0, \varphi_Y(s)\bigr) \\
&\quad = s u_k + B_1(\Xi_k; R)
\end{aligned}
$$
이다. 진술의 함수를 $\Psi$라 하면 $\Psi$는 $s$를 $(0, \varphi_Y(s))$로 보내는 $R$-준동형과 $\nu_1$의 합성이므로 $R$-준동형이고, $\nu_1$이 전사이므로 $\Psi$도 전사이다. 마이어–비토리스 완전열의 (2)에 의해 $\operatorname{Ker} \nu_1 = \operatorname{Ran} \mu_1 = \{(0, -\varphi_Y(kr)) : r \in R\}$이다. 따라서 $\Psi(s) = 0$인 것은 정확히 $\varphi_Y(s) = \varphi_Y(-kr)$인 $r$가 있을 때이고, $\varphi_Y$가 단사이므로 정확히 $s \in kR$일 때이다($-kr = k(-r)$). 곧 $\operatorname{Ker} \Psi = kR$이다. $r + kR = r' + kR$이면 $r - r' \in kR$이므로 $\Psi(r) = \Psi(r')$이고, $r + kR$를 $\Psi(r)$로 보내는 함수가 잘 정의된다. [[quotient-module|몫가군]]의 연산의 정의에 의해 그것은 $R$-준동형이고, $\Psi$가 전사이므로 전사이며, $\Psi(r) = 0$이면 $r + kR$가 영원이므로 단사이다.

**(4)의 (i).** $\Xi_k$의 그래프에서 $3$은 $q_0$과, $o_j$는 $q_j$와 인접하고(변 $\{3, q_0\}$, $\{q_j, o_j\}$), (3)의 (i)에서처럼 모든 $q_j$는 $[q_0]$에 든다. $o_0, o_1, o_2$가 $0, 1, 2$이므로 모든 꼭짓점이 $[q_0]$에 들고, 단체 복합체의 그래프와 연결의 (4)의 (i)에 의해 $\Xi_k$는 연결된 복합체이다. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 $\tilde{H}_0(\Xi_k; R)$는 영가군이고, 그 항목의 (2)에 의해 단사인 $\varphi_{q_0} : R \to H_0(\Xi_k; R)$의 상이 $H_0(\Xi_k; R)$ 전체이므로 $H_0(\Xi_k; R) \cong R$이다.

**(4)의 (iv).** $p \ge 3$이거나 $p < 0$이면 원소가 $p + 1$개인 단체가 없으므로 $\Xi_k^{(p)} = \emptyset$이고, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $H_p(\Xi_k; R)$는 영가군이다.

**(5).** (i) $\mathbb{Z}$에서 $k \cdot a = 0$이면 $k \ne 0$이므로 $a = 0$이고, (4)의 (iii)의 부분가군은 $\{0\}$이다. (4)의 (ii)에 의해 $H_1(\Xi_k; \mathbb{Z}) \cong \mathbb{Z}/k\mathbb{Z}$이다. $1 \in k\mathbb{Z}$이면 $1 = km$인 정수 $m$이 있는데, $m \le 0$이면 $km \le 0$이고 $m \ge 1$이면 $km \ge k \ge 2$이므로 어긋난다. 따라서 $1 + k\mathbb{Z}$는 영원이 아니다. (ii) $k = 0$이면 $kR = \{0\}$이므로 (4)의 (ii)의 함수 $\Psi$는 핵이 $\{0\}$인 전사인 $R$-준동형이어서 동형사상이고, 모든 $a$에서 $ka = 0$이므로 (4)의 (iii)의 부분가군은 $R$ 전체이다. (iii) $k$의 역원을 $h$라 하면 모든 $r$에서 $r = k(hr) \in kR$이므로 $kR = R$이고 $R/kR$는 영가군이다. $ka = 0$이면 $a = h(ka) = 0$이다.
:::

## 예시와 반례

:::example[$k = 3$일 때의 꼭짓점과 계수 $\mathbb{Z}_4$]
$k = 3$이면 안쪽 꼭짓점은 $q_0, \dots, q_8 = 4, \dots, 12$이고, 바깥쪽 열은 $o_0, \dots, o_9 = 0, 1, 2, 0, 1, 2, 0, 1, 2, 0$입니다. (1)의 (i)에 의해 $\Xi_3$은 꼭짓점 $13$개, 변 $39$개, 삼각형 $27$개입니다. (5)의 (i)에 의해 $H_1(\Xi_3; \mathbb{Z}) \cong \mathbb{Z}/3\mathbb{Z}$이고 $H_2(\Xi_3; \mathbb{Z})$는 영가군입니다.

계수가 $k = 0$도 아니고 $k$가 가역원도 아닌 환에서도 (4)는 그대로 쓰입니다. [[ring-examples|환의 예]]의 $\mathbb{Z}_4$에서 $k = 6$이면 [[integers-modulo-n|정수를 n으로 나눈 나머지]]의 계산으로 $6 \cdot [1] = [6] = [2]$이므로 $6\mathbb{Z}_4 = \{[0], [2]\}$이고, $6a = [0]$인 $a$는 $[0]$과 $[2]$입니다. (4)에 의해 $H_1(\Xi_6; \mathbb{Z}_4) \cong \mathbb{Z}_4/\{[0], [2]\}$와 $H_2(\Xi_6; \mathbb{Z}_4) \cong \{[0], [2]\}$는 둘 다 원소가 둘입니다. $H_2$는 $[2] w_6$의 류로 생성됩니다. $\partial_2([2] w_6) = [12] u_6 = 0$이기 때문입니다.
:::

:::counterexample[$k \ge 3$이면 $\Xi_k$의 변 $\{0, 1\}$은 삼각형 $k$개에 든다]
$\{0, 1\}$을 품는 삼각형은 $\gamma_j$($3$과 원소 $4$ 이상 둘)도 $\alpha_j$($2$ 이하인 원소가 하나)도 아니고, $\{o_j, o_{j+1}\} = \{0, 1\}$인 $\beta_j$, 곧 (1)의 (i)에 의해 $o_j = 0$인 $j = 0, 3, \dots, 3k - 3$의 $\beta_j$입니다. 그래서 $k$개입니다. [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]와 [[klein-bottle-complex|클라인 병 모양 복합체]]에서는 모든 변이 삼각형 정확히 둘에 들고 꼬임이 원소 둘인 $R/2R$로 나타났지만, $\Xi_k$에서는 세 변 $\{0, 1\}$, $\{1, 2\}$, $\{0, 2\}$가 각각 삼각형 $k$개에 들고 $w_k$의 경계가 $u_k$의 $k$배가 되어 꼬임이 $R/kR$로 나타납니다. 예컨대 $k = 3$이면 $H_1(\Xi_3; \mathbb{Z})$는 원소가 셋입니다.
:::

## 확인 질문

:::check[증명에서 연결 준동형 $\delta_2$는 $a w_k$의 류를 무엇으로 보냅니까?]
$a v_k$의 류로 보냅니다. $a w_k$를 $X$ 쪽 $a c_k$와 $Y$ 쪽 $-a y_k$로 나누면, $X$ 쪽의 경계 $\partial_2(a c_k) = a v_k$가 교집합 $A$의 순환이고 마이어–비토리스 완전열의 (3)이 그 류를 $\delta_2$의 값으로 줍니다.
:::

:::check[$R = \mathbb{Z}$이고 $k = 5$이면 $u_5$의 몇 배가 $\Xi_5$의 경계입니까?]
정확히 $5$의 배수배입니다. (4)의 (ii)에 의해 $r u_5 + B_1(\Xi_5; \mathbb{Z})$가 영원인 것은 정확히 $r \in 5\mathbb{Z}$일 때입니다. 예컨대 $5 u_5 = \partial_2(w_5)$입니다.
:::
