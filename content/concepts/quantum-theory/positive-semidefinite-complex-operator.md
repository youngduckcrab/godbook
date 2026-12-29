---
title: 양의 준정부호 작용소
title_en: Positive Semidefinite Operators on a State Space
aliases: [positive semidefinite operator, positive semidefinite matrix, 양의 준정부호 복소행렬, 양의 준정부호 에르미트 행렬, 양의 작용소, 작용소의 제곱근, square root of a positive semidefinite operator]
kind: definition
field: quantum-theory
msc: ["15B48", "15A16"]
level: undergrad
summary: "모든 벡터에서 자기 자신과의 내적이 0 이상인 실수가 되는 작용소를 양의 준정부호라 한다. 고윳값과 분해로 쓴 판정, 합과 텐서곱과 양쪽에서 감싸기의 보존, 합이 한 벡터가 정하는 작용소의 배수인 경우, 두 작용소의 곱의 대각합, 하나뿐인 제곱근을 다룬다."
requires: [quantum-register, rank-one-operators, joint-register, complex-self-adjoint-map, complex-adjoint-map, norm-in-complex-inner-product-space, eigenvalue-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, square-root-exists, complex-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 9, Definition of density matrices, pp.257–258; Lesson 11, p.324, pp.335–336"
    checked: original
    note: "출처는 행렬 $M$에 대하여 $M^\\dagger M$ 꼴인 행렬을 양의 준정부호라 정하고, 에르미트이면서 고윳값이 모두 0 이상인 것, 모든 벡터에서 자기 자신과의 내적이 0 이상인 것과 같다는 사실을 증명 없이 적는다. p.258 은 음의 성분을 가진 양의 준정부호 행렬도 있고, 성분이 모두 양수이지만 양의 준정부호가 아닌 행렬도 있다고 적는다. '성분의 부호로는 알 수 없는 경우'는 같은 발상을 행렬 두 개로 보인 것이다. 이 항목은 내적으로 쓴 조건을 정의로 삼고 동치를 증명한다. 출처는 두 양의 준정부호 행렬의 곱의 대각합이 0 이상인 까닭을 스펙트럼 분해와 대각합의 순환성으로 설명하고, 제곱근은 하나뿐이라고 적은 뒤 스펙트럼 분해로 구한다. 하나뿐이라는 것의 증명은 이 항목에서 썼다."
  - ref: de-wolf-quantum-computing
    loc: "부록 A.5, p.196"
    checked: original
    note: "출처는 에르미트 행렬의 고윳값이 모두 0 이상이라는 조건을 정의로 삼고, $C^*C$ 꼴이라는 조건과 같다고 적는다. 또 $A$가 양의 준정부호인 것은 모든 양의 준정부호 행렬 $B$에서 $AB$의 대각합이 0 이상인 것과 같다고 증명 없이 적는다. (4)의 (iii)은 그 한쪽 방향에 등호의 경우를 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 작용소와 그 성분, 합성의 줄임 $ST$, $\mathsf{I}$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $A \otimes B$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 노름과 단위벡터는 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], $0$ 이상인 실수의 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $X$, $Y$, $Z$는 레지스터이다.

부등식은 실수 사이에만 쓴다. 복소수가 "$0$ 이상인 실수이다"라는 말은 [[complex-field|복소수체]]의 (3)의 뜻에서 실수인 복소수이고 그 실수가 $0$ 이상이라는 뜻이다.

**정의.** $A \in L(\mathbb{C}^X, \mathbb{C}^X)$가 **양의 준정부호**(positive semidefinite)인 것은 정확히 모든 $v \in \mathbb{C}^X$에서 $\langle Av, v \rangle$가 $0$ 이상인 실수일 때이다. 작용소에는 부등호를 쓰지 않는다. 실대칭행렬에도 같은 말이 쓰이지만, 이 항목의 작용소는 $\mathbb{C}^X$ 위의 $\mathbb{C}$-선형사상이다.

다음이 성립한다.

1. (판정) $A \in L(\mathbb{C}^X, \mathbb{C}^X)$에 대하여 다음 다섯은 서로 같다. 특히 양의 준정부호인 작용소는 자기수반이다.
   - (가) $A$는 양의 준정부호이다.
   - (나) $A$는 자기수반이고 $A$의 고윳값은 모두 $0$ 이상인 실수이다.
   - (다) $\mathbb{C}^X$의 정규직교 기저 족 $(b_j)_{j \in J}$와 $0$ 이상인 실수 $\lambda_j$($j \in J$)가 있어 $A = \sum_{j \in J} \lambda_j\, b_jb_j^*$이다.
   - (라) 유한집합 $K$와 $w_k \in \mathbb{C}^X$($k \in K$)가 있어 $A = \sum_{k \in K} w_kw_k^*$이다.
   - (마) 레지스터 $Y$와 $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 있어 $A = B^*B$이다.
2. (만드는 방법)
   - (i) $o$, $\mathsf{I}$, 직교사영, $u \in \mathbb{C}^X$의 $uu^*$는 양의 준정부호이다. $K$가 유한집합이고 $k \in K$마다 $A_k \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이며 $c_k$가 $0$ 이상인 실수이면 $\sum_{k \in K} c_kA_k$도 양의 준정부호이다.
   - (ii) $A \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이고 $C \in L(\mathbb{C}^X, \mathbb{C}^Z)$이면 $CAC^* \in L(\mathbb{C}^Z, \mathbb{C}^Z)$는 양의 준정부호이다. 특히 $CC^*$와 $C^*C$는 양의 준정부호이다.
   - (iii) $A \in L(\mathbb{C}^X, \mathbb{C}^X)$와 $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 양의 준정부호이면 $A \otimes B$도 양의 준정부호이다.
3. (값이 $0$인 벡터와 합) $K$가 유한집합이고 $k \in K$마다 $A_k \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이며 $S = \sum_{k \in K} A_k$라 하자.
   - (i) $A$가 양의 준정부호이고 $v \in \mathbb{C}^X$일 때 $\langle Av, v \rangle = 0$인 것은 정확히 $Av = 0$일 때이다.
   - (ii) $v \in \mathbb{C}^X$일 때 $Sv = 0$인 것은 정확히 모든 $k \in K$에서 $A_kv = 0$일 때이다.
   - (iii) $u$가 단위벡터이고 $c$가 $0$ 이상인 실수이며 $S = c\,uu^*$이면, $k \in K$마다 $0$ 이상인 실수 $c_k$가 있어 $A_k = c_k\,uu^*$이고 $\sum_{k \in K} c_k = c$이다.
4. (대각합)
   - (i) $S \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $T \in L(\mathbb{C}^Y, \mathbb{C}^X)$이면 $\operatorname{tr}(ST) = \operatorname{tr}(TS)$이다. $X$와 $Y$는 원소의 개수가 달라도 된다.
   - (ii) $A$가 양의 준정부호이면 $\operatorname{tr} A$는 $0$ 이상인 실수이고, (1)의 (다)의 꼴에서 $\operatorname{tr} A = \sum_{j \in J} \lambda_j$이다. $\operatorname{tr} A = 0$인 것은 정확히 $A = o$일 때이다.
   - (iii) $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이면 $\operatorname{tr}(AB)$는 $0$ 이상인 실수이다. $\operatorname{tr}(AB) = 0$인 것은 정확히 $AB = o$일 때이고, 이때 $BA = o$이다.
5. (제곱근) $A \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이면 $RR = A$인 양의 준정부호 작용소 $R \in L(\mathbb{C}^X, \mathbb{C}^X)$가 정확히 하나 있다. 이 $R$를 $A$의 **제곱근**(square root)이라 하고 $\sqrt{A}$로 쓴다.
   - (i) (1)의 (다)의 꼴로 어떻게 쓰든 $\sqrt{A} = \sum_{j \in J} \sqrt{\lambda_j}\, b_jb_j^*$이다. $\operatorname{Ker} \sqrt{A} = \operatorname{Ker} A$이다.
   - (ii) $c$가 $0$ 이상인 실수이면 $\sqrt{cA} = \sqrt{c}\,\sqrt{A}$이다. $P$가 직교사영이면 $\sqrt{P} = P$이다. $u \in \mathbb{C}^X$이고 $u \ne 0$이면 $\sqrt{uu^*} = \lVert u \rVert^{-1}uu^*$이다.
   - (iii) $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$도 양의 준정부호이면 $\sqrt{A \otimes B} = \sqrt{A} \otimes \sqrt{B}$이다.
:::

:::english
Registers, state spaces, operators and their entries, $\mathsf{I}$ and orthonormal basis families are as in the entry on registers and state spaces; $uv^*$ and orthogonal projections are as in the entry on the operators determined by two vectors; $A \otimes B$ is as in the entry on joint registers. $X$, $Y$, $Z$ are registers.

Inequalities are used only between real numbers. A complex number is said to be a nonnegative real number when it is a real complex number and that real number is nonnegative.

**Definition.** $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ is **positive semidefinite** exactly when $\langle Av, v \rangle$ is a nonnegative real number for every $v \in \mathbb{C}^X$. No inequality sign is used for operators. The same term is used for real symmetric matrices, but the operators of this entry are $\mathbb{C}$-linear maps on $\mathbb{C}^X$.

1. (Criteria) For $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ the following five are equivalent. In particular, a positive semidefinite operator is self-adjoint.
   - (a) $A$ is positive semidefinite.
   - (b) $A$ is self-adjoint and all its eigenvalues are nonnegative real numbers.
   - (c) There are an orthonormal basis family $(b_j)_{j \in J}$ of $\mathbb{C}^X$ and nonnegative real numbers $\lambda_j$ ($j \in J$) with $A = \sum_{j \in J} \lambda_j\, b_jb_j^*$.
   - (d) There are a finite set $K$ and $w_k \in \mathbb{C}^X$ ($k \in K$) with $A = \sum_{k \in K} w_kw_k^*$.
   - (e) There are a register $Y$ and $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$ with $A = B^*B$.
2. (Constructions)
   - (i) $o$, $\mathsf{I}$, orthogonal projections, and $uu^*$ for $u \in \mathbb{C}^X$ are positive semidefinite. If $K$ is a finite set, $A_k \in L(\mathbb{C}^X, \mathbb{C}^X)$ is positive semidefinite and $c_k$ is a nonnegative real number for each $k \in K$, then $\sum_{k \in K} c_kA_k$ is positive semidefinite.
   - (ii) If $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ is positive semidefinite and $C \in L(\mathbb{C}^X, \mathbb{C}^Z)$, then $CAC^* \in L(\mathbb{C}^Z, \mathbb{C}^Z)$ is positive semidefinite. In particular, $CC^*$ and $C^*C$ are positive semidefinite.
   - (iii) If $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ and $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ are positive semidefinite, so is $A \otimes B$.
3. (Vectors with value $0$, and sums) Let $K$ be a finite set, let $A_k \in L(\mathbb{C}^X, \mathbb{C}^X)$ be positive semidefinite for each $k \in K$, and let $S = \sum_{k \in K} A_k$.
   - (i) If $A$ is positive semidefinite and $v \in \mathbb{C}^X$, then $\langle Av, v \rangle = 0$ exactly when $Av = 0$.
   - (ii) For $v \in \mathbb{C}^X$, $Sv = 0$ exactly when $A_kv = 0$ for all $k \in K$.
   - (iii) If $u$ is a unit vector, $c$ is a nonnegative real number and $S = c\,uu^*$, then for each $k \in K$ there is a nonnegative real number $c_k$ with $A_k = c_k\,uu^*$, and $\sum_{k \in K} c_k = c$.
4. (Traces)
   - (i) If $S \in L(\mathbb{C}^X, \mathbb{C}^Y)$ and $T \in L(\mathbb{C}^Y, \mathbb{C}^X)$, then $\operatorname{tr}(ST) = \operatorname{tr}(TS)$. $X$ and $Y$ may have different numbers of elements.
   - (ii) If $A$ is positive semidefinite, then $\operatorname{tr} A$ is a nonnegative real number, and $\operatorname{tr} A = \sum_{j \in J} \lambda_j$ in the form (c) of (1). $\operatorname{tr} A = 0$ exactly when $A = o$.
   - (iii) If $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$ are positive semidefinite, then $\operatorname{tr}(AB)$ is a nonnegative real number. $\operatorname{tr}(AB) = 0$ exactly when $AB = o$, and then $BA = o$.
5. (Square roots) If $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ is positive semidefinite, there is exactly one positive semidefinite $R \in L(\mathbb{C}^X, \mathbb{C}^X)$ with $RR = A$. It is called the **square root** of $A$ and written $\sqrt{A}$.
   - (i) However $A$ is written in the form (c) of (1), $\sqrt{A} = \sum_{j \in J} \sqrt{\lambda_j}\, b_jb_j^*$. Moreover $\operatorname{Ker} \sqrt{A} = \operatorname{Ker} A$.
   - (ii) If $c$ is a nonnegative real number, $\sqrt{cA} = \sqrt{c}\,\sqrt{A}$. If $P$ is an orthogonal projection, $\sqrt{P} = P$. If $u \in \mathbb{C}^X$ and $u \ne 0$, $\sqrt{uu^*} = \lVert u \rVert^{-1}uu^*$.
   - (iii) If $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ is also positive semidefinite, $\sqrt{A \otimes B} = \sqrt{A} \otimes \sqrt{B}$.
:::

## 직관

자기수반인 작용소는 서로 수직인 방향마다 실수를 하나씩 곱하는 작용소입니다. 그 실수들이 모두 $0$ 이상이면 어떤 벡터도 자기와 반대쪽으로 보내지지 않습니다. 양의 준정부호는 이 성질을 기저 없이 내적만으로 적은 것입니다. 여러 가지 판정이 있는 까닭은 쓰임이 다르기 때문입니다. 어떤 작용소가 양의 준정부호임을 보일 때는 $B^*B$ 꼴이나 $w_kw_k^*$의 합으로 쓰는 것이 편하고, 이미 양의 준정부호인 작용소를 다룰 때는 고윳값으로 쓴 꼴이 편합니다.

수 가운데 $0$ 이상인 실수와 닮은 점이 많습니다. 더해도, $0$ 이상인 실수를 곱해도 성질이 남고, 합이 $0$이면 하나하나가 $0$이며, 제곱근이 하나씩 있습니다. (3)의 (iii)은 이 닮음을 한 걸음 더 나아간 것입니다. 양의 준정부호인 작용소를 더해서 한 방향만 남았다면 더한 것들도 모두 그 방향에만 있어야 합니다. 서로 지워질 수 없기 때문입니다.

닮지 않은 점도 있습니다. 곱 $AB$는 자기수반이 아닐 수 있어서 양의 준정부호가 아닐 수 있습니다. 그래도 $AB$의 대각합은 언제나 $0$ 이상입니다.

## 증명

:::idea
자기수반인 작용소를 $\sum_j \lambda_j\, b_jb_j^*$ 꼴로 쓰면 거의 모든 것이 실수 $\lambda_j$에 관한 말로 바뀐다. 제곱근이 하나뿐이라는 것은, 제곱이 $A$인 $R$를 자기 자신의 기저로 풀어 쓰고 $A$의 고유벡터가 $R$의 고유벡터이기도 하다는 것을 보여 얻는다.
:::

:::hint
$\langle B^*Bv, v \rangle = \lVert Bv \rVert^2$이다.
:::

:::hint
(3)의 (i)에서 $A = B^*B$로 쓴다. (iii)에서는 $u$에 수직인 벡터를 $S$에 넣어 본다.
:::

:::hint
제곱근의 유일성에서 $R = \sum_i \mu_i\, c_ic_i^*$이고 $Ab = \lambda b$이면 $(\mu_i^2 - \lambda)\langle b, c_i \rangle = 0$이다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 합친 레지스터와 텐서곱을 **J**로 줄여 쓴다.

**(1)** (가)에서 (나): 복소 자기수반사상과 에르미트 행렬의 (2)에 의해 $A$는 자기수반이다. $v \ne 0$이고 $Av = \mu v$이면 $\mu\lVert v \rVert^2 = \langle Av, v \rangle$는 $0$ 이상인 실수이고 $\lVert v \rVert^2 > 0$이므로 $\mu$도 그렇다.

(나)에서 (다): O 의 (6)에 의해 정규직교 기저 족 $(b_j)_{j \in J}$와 실수 $\lambda_j$로 $A = \sum_{j \in J} \lambda_j\, b_jb_j^*$이고 $Ab_j = \lambda_jb_j$이다. $b_j \ne 0$이므로 $\lambda_j$는 고윳값이고 $0$ 이상이다.

(다)에서 (라): $K = J$, $w_j = \sqrt{\lambda_j}\, b_j$로 두면 O 의 (1)에 의해 $w_jw_j^* = \lambda_j\, b_jb_j^*$이다.

(라)에서 (마): $K = \emptyset$이면 $A = o = o^*o$이다. $K \ne \emptyset$이면 $K$를 레지스터로 보아 $B = \sum_{k \in K} e_kw_k^* \in L(\mathbb{C}^X, \mathbb{C}^K)$라 하자. $B^* = \sum_{k \in K} w_ke_k^*$이고, O 의 (2)에 의해 $(w_ke_k^*)(e_lw_l^*) = \langle e_l, e_k \rangle\, w_kw_l^*$이므로 $B^*B = \sum_{k \in K} w_kw_k^* = A$이다.

(마)에서 (가): 모든 $v$에서 $\langle B^*Bv, v \rangle = \langle Bv, Bv \rangle = \lVert Bv \rVert^2$이다.

**(2)** (i) $o = o^*o$, $\mathsf{I} = \mathsf{I}^*\mathsf{I}$이다. $P$가 직교사영이면 O 의 (5)의 (i)에 의해 $P = P^*P$이다. $uu^*$는 (1)의 (라)의 꼴이다. $\langle \sum_{k} c_kA_kv, v \rangle = \sum_{k} c_k\langle A_kv, v \rangle$이고 오른쪽은 $0$ 이상인 실수의 합이다.

(ii) $w \in \mathbb{C}^Z$이면 $\langle CAC^*w, w \rangle = \langle A(C^*w), C^*w \rangle$이고 이것은 $0$ 이상인 실수이다. $A = \mathsf{I}$로 두면 $CC^*$에 관한 말이고, $C^*C$에 관한 말은 (1)의 (마)이다.

(iii) (1)의 (마)에 의해 $A = G^*G$, $B = H^*H$로 쓰면 J 의 (2)의 (iii), (iv)에 의해 $A \otimes B = (G \otimes H)^*(G \otimes H)$이다.

**(3)** (i) $A = B^*B$로 쓰자. $\langle Av, v \rangle = \lVert Bv \rVert^2 = 0$이면 $Bv = 0$이고 $Av = B^*(Bv) = 0$이다. 거꾸로는 분명하다.

(ii) $Sv = 0$이면 $\sum_{k \in K} \langle A_kv, v \rangle = 0$이다. 항이 모두 $0$ 이상인 실수이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 항마다 $0$이고, (i)에 의해 $A_kv = 0$이다. 거꾸로는 분명하다.

(iii) $\langle v, u \rangle = 0$이면 $Sv = c\langle v, u \rangle\, u = 0$이므로 (ii)에 의해 $A_kv = 0$이다. 임의의 $w \in \mathbb{C}^X$에서 $v = w - \langle w, u \rangle\, u$는 $\langle v, u \rangle = 0$을 만족하므로 $A_kw = \langle w, u \rangle\, A_ku$이다. 곧 $A_k = (A_ku)u^*$이다. $A_k$는 자기수반이므로 $A_k = u(A_ku)^*$이기도 하고, 이것을 $u$에 쓰면 $A_ku = \langle u, A_ku \rangle\, u$이다. $c_k = \langle u, A_ku \rangle$로 두면 $c_k = \langle A_ku, u \rangle$이므로 $0$ 이상인 실수이고 $A_k = c_k\,uu^*$이다. 더하면 $\bigl(\sum_{k \in K} c_k\bigr)uu^* = c\,uu^*$이고, 양쪽을 $u$에 써서 계수가 같음을 얻는다.

**(4)** (i) R 의 (2)의 (iii), (v)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해
$$
\begin{aligned}
\operatorname{tr}(ST) &= \sum_{y \in Y} \sum_{x \in X} S(y, x)\, T(x, y) \\
&= \sum_{x \in X} \sum_{y \in Y} T(x, y)\, S(y, x) \\
&= \operatorname{tr}(TS)
\end{aligned}
$$
이다.

(ii) O 의 (3)에 의해 $\operatorname{tr}(b_jb_j^*) = \langle b_j, b_j \rangle = 1$이므로 $\operatorname{tr} A = \sum_{j \in J} \lambda_j$이다. 이 합이 $0$이면 모든 $\lambda_j$가 $0$이고 $A = o$이다.

(iii) $A = \sum_{j \in J} \lambda_j\, b_jb_j^*$로 쓰면 (i)과 O 의 (3)에 의해
$$
\begin{aligned}
\operatorname{tr}(AB) &= \operatorname{tr}(BA) \\
&= \sum_{j \in J} \lambda_j\, \langle Bb_j, b_j \rangle
\end{aligned}
$$
이다. 항이 모두 $0$ 이상인 실수이므로 합도 그렇다. 합이 $0$이면 $j$마다 $\lambda_j = 0$이거나 $\langle Bb_j, b_j \rangle = 0$이고, 뒤의 경우 (3)의 (i)에 의해 $Bb_j = 0$이다. 어느 쪽이든 $\lambda_j\,(Bb_j)b_j^* = o$이므로 $BA = o$이고, $AB = (BA)^* = o$이다. $AB = o$이면 $\operatorname{tr}(AB) = 0$이고 $BA = (AB)^* = o$이다.

**(5)** $A = \sum_{j \in J} \lambda_j\, b_jb_j^*$를 (1)의 (다)의 꼴로 쓴 것이라 하고 $R_0 = \sum_{j \in J} \sqrt{\lambda_j}\, b_jb_j^*$라 하자. (1)에 의해 $R_0$은 양의 준정부호이고, $j \ne l$이면 $(b_jb_j^*)(b_lb_l^*) = o$이므로 $R_0R_0 = A$이다.

$R$도 양의 준정부호이고 $RR = A$라 하자. $R = \sum_{i \in I} \mu_i\, c_ic_i^*$를 (1)의 (다)의 꼴로 쓰면 $A = RR = \sum_{i \in I} \mu_i^2\, c_ic_i^*$이다. $j \in J$를 고정하고 $b = b_j$, $\lambda = \lambda_j$라 하자. $Ab = \lambda b$의 양쪽을 $c_i$들로 전개해 계수를 비교하면 모든 $i \in I$에서
$$
(\mu_i^2 - \lambda)\, \langle b, c_i \rangle = 0
$$
이다. 따라서 $\langle b, c_i \rangle \ne 0$이면 $\mu_i^2 = \lambda$이고, $\mu_i \ge 0$이므로 $\mu_i = \sqrt{\lambda}$이다. 그러므로 모든 $i$에서 $\mu_i\langle b, c_i \rangle = \sqrt{\lambda}\,\langle b, c_i \rangle$이고
$$
\begin{aligned}
Rb &= \sum_{i \in I} \mu_i\langle b, c_i \rangle\, c_i \\
&= \sqrt{\lambda} \sum_{i \in I} \langle b, c_i \rangle\, c_i = \sqrt{\lambda}\, b
\end{aligned}
$$
이다. $R$와 $R_0$은 정규직교 기저 족 $(b_j)_{j \in J}$에서 값이 같으므로 $R = R_0$이다. $R$는 하나뿐이고, 어떤 분해에서 시작해도 $R_0$은 이 $R$이다. 이것이 (i)의 첫 문장이다.

(i)의 둘째 문장: $\sqrt{A}\,v = 0$이면 $Av = \sqrt{A}(\sqrt{A}\,v) = 0$이고, $Av = 0$이면 $\lVert \sqrt{A}\,v \rVert^2 = \langle Av, v \rangle = 0$이다.

(ii), (iii) 오른쪽 작용소들은 (2)에 의해 모두 양의 준정부호이므로 제곱만 보면 된다. $(\sqrt{c}\,\sqrt{A})(\sqrt{c}\,\sqrt{A}) = cA$, $PP = P$이고, O 의 (2)에 의해 $\lVert u \rVert^{-2}(uu^*)(uu^*) = uu^*$이다. J 의 (2)의 (iii)에 의해 $(\sqrt{A} \otimes \sqrt{B})(\sqrt{A} \otimes \sqrt{B}) = A \otimes B$이다.
:::

## 예시와 반례

:::example[큐비트에서 제곱근 구하기]
$(y, x)$ 성분을 $y$행 $x$열에 적어 작용소를 행렬로 나타냅시다. $A$를 $\begin{pmatrix} 2 & i \\ -i & 2 \end{pmatrix}$라 하면 $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$과 $b_2 = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$은 정규직교 기저이고 $Ab_1 = 3b_1$, $Ab_2 = b_2$입니다. 따라서 $A = 3\,b_1b_1^* + b_2b_2^*$는 양의 준정부호이고 $\sqrt{A} = \sqrt{3}\, b_1b_1^* + b_2b_2^*$입니다. 행렬로는
$$
\tfrac{1}{2} \begin{pmatrix} \sqrt{3} + 1 & (\sqrt{3} - 1)i \\ -(\sqrt{3} - 1)i & \sqrt{3} + 1 \end{pmatrix}
$$
입니다. 성분마다 제곱근을 잡은 것이 아닙니다.
:::

:::counterexample[성분의 부호로는 알 수 없는 경우]
성분이 $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$인 $B$는 성분이 모두 양수이지만 $v = e_0 - e_1$에서 $Bv = -v$이므로 $\langle Bv, v \rangle = -2$이고, 양의 준정부호가 아닙니다. 거꾸로 성분이 $\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$인 작용소는 음수인 성분이 있지만 $vv^*$이므로 양의 준정부호입니다.
:::

:::counterexample[고윳값이 모두 0이지만 양의 준정부호가 아닌 작용소]
$N = e_0e_1^*$는 $NN = o$이므로 고윳값이 $0$뿐입니다. 그러나 $v = e_0 + ie_1$에서 $Nv = ie_0$이고 $\langle Nv, v \rangle = i$는 실수가 아닙니다. (1)의 (나)에서 자기수반이라는 조건을 뺄 수 없습니다.
:::

:::counterexample[양의 준정부호인 두 작용소의 곱]
$P = e_0e_0^*$이고 $u = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $Q = uu^*$라 합시다. $PQ$의 성분은 $\begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ 0 & 0 \end{pmatrix}$이므로 $PQ$는 자기수반이 아니고, 따라서 양의 준정부호가 아닙니다. 대각합은 $\tfrac{1}{2}$로 $0$ 이상입니다.
:::

## 확인 질문

:::check[$A$가 양의 준정부호이고 $x \in X$에서 $A(x, x) = 0$이면 $x$행과 $x$열의 다른 성분은 무엇일까요?]
모두 $0$입니다. $A(x, x) = \langle Ae_x, e_x \rangle = 0$이므로 (3)의 (i)에 의해 $Ae_x = 0$이고, 이것은 $x$열이 $0$이라는 말입니다. $A$는 자기수반이므로 $A(x, y) = \overline{A(y, x)} = 0$입니다.
:::

:::check[$\mathsf{Z}$를 $\mathsf{Z}e_0 = e_0$, $\mathsf{Z}e_1 = -e_1$인 작용소라 하면 $\mathsf{Z}\mathsf{Z} = \mathsf{I}$입니다. $\mathsf{Z}$는 $\mathsf{I}$의 제곱근일까요?]
아닙니다. 이 항목에서 제곱근은 양의 준정부호인 것만 가리킵니다. $\mathsf{Z}$는 고윳값 $-1$을 가지므로 양의 준정부호가 아닙니다. $\mathsf{I}$는 직교사영이므로 $\sqrt{\mathsf{I}} = \mathsf{I}$입니다.
:::
