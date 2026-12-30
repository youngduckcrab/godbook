---
title: 반단순환의 아이디얼과 중심
title_en: Ideals and Center of a Semisimple Ring
aliases: [단순환의 직곱의 아이디얼, 비가환환의 나머지 정리, 중심 멱등원과 등형 성분, 반단순 대수의 차원 공식, ideals of a semisimple ring, "Chinese remainder theorem for noncommutative rings", central idempotents]
kind: theorem
field: ring-theory
msc: ["16D25", "16D60", "16U70"]
level: undergrad
summary: 단순환 r 개의 직곱에서 양쪽 아이디얼은 인자 몇 개를 고른 것뿐이므로 2 의 r 제곱 개이고, 중심은 인자의 중심인 체의 직곱이다. 인자마다의 단위원은 반단순가군의 등형 성분을 잘라 낸다. 서로 다른 단순환으로 가는 전사 준동형을 합친 것이 전사라는 나머지 정리와, 닫힌 체 위에서 단순가군의 차원과 개수를 세는 식도 증명한다.
requires: [ring, simple-ring, semisimple-ring, artin-wedderburn-theorem, uniqueness-in-artin-wedderburn, matrix-rings-over-division-rings, isotypic-components, semisimple-module, simple-left-module, composition-series-of-a-left-module, burnside-theorem-on-matrix-algebras, center-and-opposite-ring, direct-product-of-rings, direct-sum-of-left-modules, ring-homomorphism, quotient-ring, first-isomorphism-theorem-for-rings, chinese-remainder-theorem-for-rings, maximal-and-prime-ideals, algebraically-closed-field, field, rank-nullity-over-a-field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 2.14 의 2, Proposition 2.16, p.27; Theorem 3.8 아래의 Exercise, p.38"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 유한차원 대수에서 반단순인 것과 차원의 제곱의 합이 대수의 차원과 같은 것이 서로 같음을 근기를 써서 증명한다. (4)의 (ii)에 해당하고, 이 항목은 근기 대신 번사이드 정리의 전사 준동형을 써서 증명한다. p.38 의 Exercise 는 복소 군대수에서 기약 표현 하나에는 항등으로, 나머지에는 0 으로 작용하는 서로 직교하는 멱등원을 만들게 한다. (2)의 c_i 와 같은 구실을 하는 원소이다. 확인 질문 '위삼각 $2 \\times 2$ 행렬의 대수는 (4)의 (ii)로 보면 반단순환인가?'의 대수와 단순가군은 Example 2.14 의 2 에서 크기가 2 인 경우이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:225"
    checked: original
    note: "반단순환이 나눗셈환 위의 행렬환의 직곱과 동형이라는 것이다. 이 항목은 이 분해에서 양쪽 아이디얼과 중심을 읽는다."
  - ref: stacks-project-brauer
    loc: "Tag 074A, brauer.tex:192–206; Tag 074D (3), brauer.tex:259–278"
    checked: original
    note: "출처는 유한차원 단순 대수의 중심이 바탕 체의 유한 확대체라는 것과 행렬환의 중심이 성분의 환의 중심이라는 것을 적는다. (2)의 (i)에서 인자 하나의 중심에 관한 부분이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$r$이 자연수이고 $B_1, \dots, B_r$이 [[simple-ring|단순환]]의 열이며 $R = \prod_{i=1}^{r} B_i$([[direct-product-of-rings|환의 직곱]]의 (8))라 하자. 양쪽 아이디얼, 중심 $Z(R)$, 멱등원, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, [[ring-homomorphism|환 준동형]]과 핵, [[quotient-ring|몫환]]을 쓴다. $x \in R$의 $i$번째 성분을 $x_i$로 쓰고, $i$번째 성분이 $1$이고 나머지 성분이 $0$인 원소를 $c_i$라 하자. $R$의 양쪽 아이디얼 $P$가 **극대 양쪽 아이디얼**인 것은 정확히 $P \ne R$이고 $P \subseteq Q$인 양쪽 아이디얼 $Q$가 $P$와 $R$뿐일 때이다. $R$이 가환환이면 이것은 [[maximal-and-prime-ideals|극대 아이디얼]]이다.

1. (양쪽 아이디얼) $J \subseteq \{1, \dots, r\}$에 대하여, $J$에 속하지 않는 모든 $i$에서 $x_i = 0$인 $x \in R$ 전체를 $R_J$라 하자. $R$의 양쪽 아이디얼은 정확히 $R_J$들이고, $J$가 다르면 $R_J$도 다르다. 따라서 $2^r$개이다. 극대 양쪽 아이디얼은 정확히 $P_i = \{x \in R : x_i = 0\}$($1 \le i \le r$)이고 $r$개이며 $R/P_i \cong B_i$이다.
2. (중심과 등형 성분)
   - (i) $Z(R) = \prod_{i=1}^{r} Z(B_i)$이고 모든 $Z(B_i)$는 [[field|체]]이다. $c_1, \dots, c_r$은 $Z(R)$에 속하는 멱등원이고 $\sum_{i=1}^{r} c_i = 1$, $i \ne j$이면 $c_ic_j = 0$이다. $B_i = M_{n_i \times n_i}(D_i)$이고 $D_i$가 나눗셈환이면 $Z(B_i) \cong Z(D_i)$이다.
   - (ii) 모든 $B_i$가 [[semisimple-ring|반단순환]]이라 하고, $S_i$를 $i$번째 성분을 읽는 준동형 $R \to B_i$로 스칼라를 제한한 단순 왼쪽 $B_i$-가군이라 하자. $R$은 반단순환이고 $S_1, \dots, S_r$은 단순 왼쪽 $R$-가군의 종류를 하나씩 모두 담는다. $M$이 유한생성 왼쪽 $R$-가군이면 모든 $i$에서 $c_iM = M_{S_i}$이다. 여기서 $M_{S_i}$는 [[isotypic-components|등형 성분과 자기준동형환]]의 $S_i$-등형 성분이다.
3. (나머지 정리) $A$가 단위원을 갖는 [[ring|환]]이라 하자.
   - (i) $I_1, \dots, I_r$이 $A$의 진아이디얼(양쪽)이고 $i \ne j$이면 $I_i + I_j = A$라 하자. $a$를 $i$번째 성분이 $a + I_i$인 원소로 보내는 환 준동형 $A \to \prod_{i=1}^{r} A/I_i$는 전사이고 그 핵은 $I_1 \cap \cdots \cap I_r$이다.
   - (ii) $\theta_i : A \to B_i$가 전사 환 준동형이고 $i \ne j$이면 $\operatorname{Ker} \theta_i \ne \operatorname{Ker} \theta_j$라 하자. $a$를 $i$번째 성분이 $\theta_i(a)$인 원소로 보내는 환 준동형 $A \to \prod_{i=1}^{r} B_i$는 전사이고 그 핵은 $\operatorname{Ker} \theta_1 \cap \cdots \cap \operatorname{Ker} \theta_r$이다.
4. (대수적으로 닫힌 체) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $A$가 유한차원 $k$-대수라 하자. $V_1, \dots, V_t$가 어느 둘도 동형이 아닌 단순 왼쪽 $A$-가군이고 모든 단순 왼쪽 $A$-가군이 이 가운데 하나와 동형이라 하자.
   - (i) $A$가 반단순환이면 $k$-대수로서 $A \cong \prod_{i=1}^{t} M_{d_i \times d_i}(k)$이고, 여기서 $d_i = \dim_k V_i = [A : V_i]$이다(중복도는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다). 또 $\sum_{i=1}^{t} d_i^2 = \dim_k A$이고 $t = \dim_k Z(A)$이다.
   - (ii) $A$가 반단순환인 것은 정확히 $\sum_{i=1}^{t} (\dim_k V_i)^2 = \dim_k A$일 때이다.
:::

:::english
Let $r$ be a natural number, $B_1, \dots, B_r$ simple rings and $R = \prod_{i=1}^{r} B_i$ ((8) of the entry on direct products of rings). Two-sided ideals, the center $Z(R)$, idempotents and the conventions on $k$-algebras are those of the entry on the center and the opposite ring, and we use ring homomorphisms, kernels and quotient rings. Write $x_i$ for the $i$th component of $x \in R$, and let $c_i$ be the element whose $i$th component is $1$ and whose other components are $0$. A two-sided ideal $P$ of $R$ is a **maximal two-sided ideal** exactly when $P \ne R$ and the only two-sided ideals $Q$ with $P \subseteq Q$ are $P$ and $R$. If $R$ is commutative, this is a maximal ideal.

1. (Two-sided ideals) For $J \subseteq \{1, \dots, r\}$ let $R_J$ be the set of all $x \in R$ with $x_i = 0$ for all $i$ not in $J$. The two-sided ideals of $R$ are exactly the $R_J$, and different $J$ give different $R_J$. Hence there are $2^r$ of them. The maximal two-sided ideals are exactly $P_i = \{x \in R : x_i = 0\}$ ($1 \le i \le r$); there are $r$ of them, and $R/P_i \cong B_i$.
2. (The center and isotypic components)
   - (i) $Z(R) = \prod_{i=1}^{r} Z(B_i)$, and every $Z(B_i)$ is a field. $c_1, \dots, c_r$ are idempotents in $Z(R)$ with $\sum_{i=1}^{r} c_i = 1$ and $c_ic_j = 0$ for $i \ne j$. If $B_i = M_{n_i \times n_i}(D_i)$ with $D_i$ a division ring, then $Z(B_i) \cong Z(D_i)$.
   - (ii) Let all $B_i$ be semisimple rings, and let $S_i$ be a simple left $B_i$-module with scalars restricted along the homomorphism $R \to B_i$ reading the $i$th component. Then $R$ is a semisimple ring and $S_1, \dots, S_r$ contain each type of simple left $R$-module exactly once. If $M$ is a finitely generated left $R$-module, then $c_iM = M_{S_i}$ for all $i$. Here $M_{S_i}$ is the $S_i$-isotypic component of the entry on isotypic components.
3. (Remainder theorem) Let $A$ be a ring with identity.
   - (i) Let $I_1, \dots, I_r$ be proper two-sided ideals of $A$ with $I_i + I_j = A$ for $i \ne j$. The ring homomorphism $A \to \prod_{i=1}^{r} A/I_i$ sending $a$ to the element with $i$th component $a + I_i$ is surjective and its kernel is $I_1 \cap \cdots \cap I_r$.
   - (ii) Let $\theta_i : A \to B_i$ be surjective ring homomorphisms with $\operatorname{Ker} \theta_i \ne \operatorname{Ker} \theta_j$ for $i \ne j$. The ring homomorphism $A \to \prod_{i=1}^{r} B_i$ sending $a$ to the element with $i$th component $\theta_i(a)$ is surjective and its kernel is $\operatorname{Ker} \theta_1 \cap \cdots \cap \operatorname{Ker} \theta_r$.
4. (Algebraically closed fields) Let $k$ be an algebraically closed field and $A$ a finite-dimensional $k$-algebra. Let $V_1, \dots, V_t$ be simple left $A$-modules, no two of them isomorphic, such that every simple left $A$-module is isomorphic to one of them.
   - (i) If $A$ is a semisimple ring, then $A \cong \prod_{i=1}^{t} M_{d_i \times d_i}(k)$ as $k$-algebras, where $d_i = \dim_k V_i = [A : V_i]$. Moreover $\sum_{i=1}^{t} d_i^2 = \dim_k A$ and $t = \dim_k Z(A)$.
   - (ii) $A$ is a semisimple ring exactly when $\sum_{i=1}^{t} (\dim_k V_i)^2 = \dim_k A$.
:::

## 직관

직곱에서는 $c_i$를 곱해 $i$번째 성분만 남길 수 있습니다. 그래서 양쪽 아이디얼은 성분마다의 아이디얼을 늘어놓은 것이고, 단순환의 아이디얼은 $\{0\}$과 전체뿐이므로 성분마다 넣을지 뺄지만 정하면 됩니다. 스위치가 $r$개 있는 셈이어서 $2^r$가지입니다. 중심도 성분마다의 중심입니다.

$c_i$는 환의 원소이면서 모든 가군을 자르는 칼입니다. $M$의 원소에 $c_i$를 곱하면 단순가군 $S_i$로 이루어진 부분만 남습니다. 등형 성분은 단순 부분가군을 모아서 정의했지만, 반단순환 위에서는 이렇게 원소 하나를 곱해 얻습니다.

(3)은 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]를 비가환환으로 옮긴 것입니다. 서로 다른 단순환으로 가는 전사 준동형이 여럿 있으면, 각각의 자리에서 원하는 값을 한꺼번에 실현하는 원소가 있습니다. (4)는 이 강의의 앞에서 부등식이던 $\sum (\dim_k V_i)^2 \le \dim_k A$가 정확히 반단순환에서 등식이 된다고 말합니다. 단순가군의 차원만 세어 보아도 반단순환인지 알 수 있습니다.

## 증명

:::idea
양쪽 아이디얼 $I$에서 $x \in I$이면 $c_ix \in I$이고 $x = \sum_i c_ix$이다. (3)은 $j \ne i$마다 $I_i$를 법으로 $1$이고 $I_j$에 속하는 원소를 찾아 모두 곱한다.
:::

:::hint
$I_i + I_j = A$에서 $1 = a_j + b_j$, $a_j \in I_i$, $b_j \in I_j$이다. $j \ne i$인 $b_j$를 모두 곱한 원소는 어느 아이디얼에 속하는가?
:::

:::proof
**1의 증명.** $R_J$가 양쪽 아이디얼이고 $J$가 다르면 다르다는 것은 $c_i \in R_J$인 것이 정확히 $i \in J$일 때라는 데서 나온다. $I$가 양쪽 아이디얼이라 하자. $I_i = \{x_i : x \in I\}$는 $B_i$의 양쪽 아이디얼이므로 $\{0\}$이거나 $B_i$이다. $J$를 $I_i = B_i$인 $i$의 집합이라 하면 $I \subseteq R_J$이다. $i \in J$이면 $x_i = 1$인 $x \in I$가 있고 $c_ix = c_i \in I$이다. $y \in R_J$이면 $y = \sum_{i \in J} yc_i \in I$이므로 $I = R_J$이다. $R_J \subseteq R_{J'}$인 것은 정확히 $J \subseteq J'$일 때이므로 극대인 것은 $J$가 원소 하나를 뺀 전체일 때이고, 그것이 $P_i$이다. $P_i$는 $i$번째 성분을 읽는 전사 준동형의 핵이므로 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 $R/P_i \cong B_i$이다.

**2의 증명.** (i) 반대환 항목의 (5), 단순환의 (4), [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (5)의 (i), [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (3)이다.

(ii) $R$은 반단순환의 (3)의 (ii)에 의해 반단순환이다. $B_i$는 단순환이고 반단순환이므로 단순환의 (1)의 (마)에 의해 단순 $B_i$-가군은 $S_i$ 한 종류이고, [[simple-left-module|단순가군]]의 (6)에 의해 둘째 문장이 나온다. $M$은 [[semisimple-module|반단순가군]]이므로 등형 성분의 (1)에 의해 $M$은 $M_{S_1}, \dots, M_{S_r}$의 내부 직합이다(나오지 않는 $S_i$에서는 $M_{S_i} = \{0\}$이다). $S_i$에서 $c_i$는 $1$로, $j \ne i$이면 $c_j$는 $0$으로 작용하므로, $S_i$와 동형인 부분가군의 합인 $M_{S_i}$에서도 그렇다. $x = \sum_j x_j$, $x_j \in M_{S_j}$이면 $c_ix = x_i$이므로 $c_iM = M_{S_i}$이다.

**3의 증명.** (i) 핵은 분명하다. $i$를 정하자. $j \ne i$마다 $1 = a_j + b_j$인 $a_j \in I_i$, $b_j \in I_j$를 잡고, $b_j$($j \ne i$)를 번호의 차례로 곱한 원소를 $u_i$라 하자. $r = 1$이면 $u_i = 1$이다. $u_i$는 $j \ne i$인 모든 $I_j$에 속한다. $b_j + I_i = 1 + I_i$이므로 $u_i + I_i = 1 + I_i$이다. 따라서 $x_1, \dots, x_r \in A$에 대하여 $a = \sum_{i=1}^{r} x_iu_i$라 하면 모든 $i$에서 $a + I_i = x_i + I_i$이다.

(ii) $I_i = \operatorname{Ker} \theta_i$라 하자. $Q$가 $I_i \subseteq Q$인 양쪽 아이디얼이면 $\theta_i(Q)$는 $B_i$의 양쪽 아이디얼이므로 $\{0\}$이거나 $B_i$이고, 앞의 경우 $Q = I_i$, 뒤의 경우 $Q = A$이다. $i \ne j$이고 $I_i + I_j \ne A$이면 $I_i = I_i + I_j = I_j$가 되어 모순이다. 따라서 (i)을 쓸 수 있고, $a + I_i$를 $\theta_i(a)$로 보내는 동형사상 $A/I_i \to B_i$를 성분마다 합치면 된다.

**4의 증명.** (i) [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (2)와 (3)의 (iii)에 의해 $n_i = [A : V_i]$에 대하여 $A \cong \prod_{i=1}^{t} M_{n_i \times n_i}(k)$이고 $\dim_k A = \sum_i n_i^2$이다. [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (1)에 의해 이 직곱의 단순가군은 $k^{n_1}, \dots, k^{n_t}$이고 $A$에서의 중복도가 차례로 $n_1, \dots, n_t$이다. 이들은 순서를 빼면 $V_1, \dots, V_t$와 동형이고, $V_j \cong k^{n_i}$이면 $[A : V_j] = n_i = \dim_k V_j$이다. (2)의 (i)에 의해 $Z(A) \cong k^t$이므로 $\dim_k Z(A) = t$이다.

(ii) 반단순환이면 (i)이다. 거꾸로 등식이 성립하면 [[burnside-theorem-on-matrix-algebras|행렬대수에 관한 번사이드 정리]]의 (2)의 (i)의 전사 준동형 $A \to \prod_{i=1}^{t} L(V_i, V_i)$는 차원이 같은 두 벡터공간 사이의 전사 선형사상이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii)와 (iii)에 의해 단사이다. $L(V_i, V_i) \cong M_{d_i \times d_i}(k)$이므로 $A$는 (아르틴–웨더번 정리의 (1)에 의해) 반단순환이다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(k) \times k$]
$k$가 대수적으로 닫힌 체이고 $R = M_{2 \times 2}(k) \times k$라 하겠습니다. 양쪽 아이디얼은 $\{0\}$, $M_{2 \times 2}(k) \times \{0\}$, $\{O\} \times k$, $R$의 네 개입니다. 중심은 $(zI_2, w)$ 전체이고 $2$차원입니다. 단순가군은 $k^2$과 $k$ 두 종류이고 $2^2 + 1^2 = 5 = \dim_k R$입니다. $M = k^2 \oplus k^2 \oplus k$이면 $c_1 = (I_2, 0)$을 곱한 $c_1M$은 앞의 두 조각이고 $c_2M$은 마지막 조각입니다.
:::

:::example[닫힌 체가 아니면 중심의 차원이 종류의 수와 다를 수 있다]
$\mathbb{R}$-대수 $\mathbb{C}$는 체이므로 반단순환이고 단순가군은 한 종류이지만, 중심의 차원은 $\dim_{\mathbb{R}} \mathbb{C} = 2$입니다. 차원의 제곱의 합은 $2^2 = 4$로 $\dim_{\mathbb{R}} \mathbb{C} = 2$보다 큽니다. (4)의 식에는 $k$가 대수적으로 닫혀 있다는 것이 쓰입니다.
:::

:::counterexample[핵이 같으면 합친 준동형이 전사가 아닐 수 있다]
$k$가 체이고 $A = k$, $B_1 = B_2 = k$, $\theta_1 = \theta_2$가 항등함수라 하겠습니다. $a$를 $(a, a)$로 보내는 함수 $k \to k \times k$는 전사가 아닙니다. 두 준동형의 핵이 모두 $\{0\}$이어서 (3)의 (ii)의 가정이 성립하지 않습니다.
:::

:::counterexample[단순환이 아닌 인자가 있으면 양쪽 아이디얼이 더 많을 수 있다]
$\mathbb{Z}_4 \times \mathbb{Z}_2$는 인자가 둘이지만 양쪽 아이디얼이 $3 \cdot 2 = 6$개입니다. $\mathbb{Z}_4$의 아이디얼이 $\{[0]\}$, $\{[0], [2]\}$, $\mathbb{Z}_4$의 세 개이기 때문입니다.
:::

## 확인 질문

:::check[반단순환 $R$의 양쪽 아이디얼 $I$가 $I^2 = \{0\}$이면 $I = \{0\}$인가?]
그렇습니다. (1)에 의해 $I = R_J$이고, $i \in J$이면 $c_i \in I$이며 $c_ic_i = c_i \ne 0$입니다. 따라서 $J$가 공집합입니다.
:::

:::check[위삼각 $2 \times 2$ 행렬의 대수는 (4)의 (ii)로 보면 반단순환인가?]
아닙니다. $k$가 대수적으로 닫힌 체일 때 대각성분을 읽는 두 준동형이 $1$차원 단순가군 두 개를 줍니다. 단순가군 $V$는 이 둘뿐입니다. $kE_{1,2}$는 제곱이 $\{O\}$인 양쪽 아이디얼이고, 부분가군 $E_{1,2}V$가 $V$이면 $V = E_{1,2}E_{1,2}V = \{0\}$이 되므로 $E_{1,2}V = \{0\}$이어서 $V$는 $k \times k$ 위의 가군이기 때문입니다. $1^2 + 1^2 = 2$는 차원 $3$보다 작습니다.
:::
