---
title: 부분대각합과 줄인 밀도작용소
title_en: Partial Trace and Reduced Density Operators
aliases: [partial trace, reduced density operator, reduced density matrix, reduced state, 부분 대각합, 줄인 밀도행렬, tracing out, 레지스터 버리기]
kind: definition
field: quantum-theory
msc: ["81P16", "15A69"]
level: undergrad
summary: "합친 레지스터의 작용소에서 한쪽 레지스터의 자리를 맞추어 더해 다른 쪽의 작용소를 얻는 것이 부분대각합이다. 텐서곱에서의 값과 대각합의 짝지음이 각각 이것을 정한다는 것, 밖으로 나오는 작용소, 줄인 밀도작용소가 한쪽만 재는 확률을 준다는 것, 슈미트 분해와의 관계를 증명한다."
requires: [density-operator, positive-semidefinite-complex-operator, quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, joint-register, partial-measurement-of-a-joint-register, vector-operator-correspondence, schmidt-decomposition, entangled-state-vector, complex-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 9, Reduced states and the partial trace, pp.279–285"
    checked: original
    note: "출처는 벨 상태벡터의 예와, 버리는 레지스터를 기준 측정으로 잰 결과를 평균하는 식에서 부분대각합의 식을 얻는다. p.282 에는 텐서곱에서의 값으로 정해지는 단 하나의 선형사상이라는 설명과 레지스터가 셋 이상인 경우가 있다. 이 항목은 성분의 식을 정의로 삼는다. 벨 상태벡터 넷의 한쪽이 모두 고르게 섞인 상태라는 것은 pp.279–280 에 있고, '벨 상태벡터의 한쪽'이 그 가운데 하나이다."
  - ref: de-wolf-quantum-computing
    loc: "18.3절 Reduced density matrices and the Schmidt decomposition, pp.158–159"
    checked: original
    note: "출처는 텐서곱에서의 값을 정하고 선형으로 늘려 정의하며, 한쪽의 밀도행렬이 그 쪽에서 알 수 있는 것을 모두 담는다고 적는다. p.158 은 EPR 쌍에서 두 쪽의 줄인 밀도행렬을 구하고 그 텐서곱이 처음의 것과 다르다고 적는다. '벨 상태벡터의 한쪽'과 '줄인 밀도작용소 둘이 전체를 정하지 않는 경우'의 첫째 작용소가 같은 예이다. 슈미트 분해에서 줄인 밀도행렬을 읽는 식도 여기에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 작용소의 성분 $T(y, x)$, $\mathsf{I}$, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 합친 레지스터, $\otimes$, 맞바꿈 사상 $U_\sigma$, 여러 레지스터의 묶음은 [[joint-register|합친 레지스터와 텐서곱]], 사영 측정은 [[projective-measurement|사영 측정]], $X$만 잴 때의 확률 $p^X_\psi(a)$는 [[partial-measurement-of-a-joint-register|합친 레지스터의 한쪽만 재기]], $\operatorname{Op}(\psi)$와 전치 $B^T$, 켤레 $\overline{B}$는 [[vector-operator-correspondence|벡터와 작용소의 대응]], 슈미트 분해는 [[schmidt-decomposition|슈미트 분해]], 곱 상태벡터는 [[entangled-state-vector|곱 상태벡터와 얽힌 상태벡터]], 양의 준정부호는 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]], 밀도작용소, 순수하다는 말, 확률 $p_\rho(a)$는 [[density-operator|밀도작용소]]의 것이다. 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $X$, $X'$, $Y$, $Y'$, $Z$, $Z'$은 레지스터이다.

**부분대각합.** $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$일 때, 모든 $x \in X$, $x' \in X'$에서 $(x', x)$ 성분이
$$
(\operatorname{tr}_Y T)(x', x) = \sum_{y \in Y} T\bigl((x', y), (x, y)\bigr)
$$
인 $\operatorname{tr}_Y T \in L(\mathbb{C}^X, \mathbb{C}^{X'})$을 $T$의 $Y$에 대한 **부분대각합**(partial trace)이라 하고, $T$에서 $Y$를 **버린다**고도 한다. $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y'})$일 때는 모든 $y \in Y$, $y' \in Y'$에서 $(y', y)$ 성분이
$$
(\operatorname{tr}_X T)(y', y) = \sum_{x \in X} T\bigl((x, y'), (x, y)\bigr)
$$
인 $\operatorname{tr}_X T \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$을 $T$의 $X$에 대한 부분대각합이라 한다. $X$와 $Y$가 같은 집합이면 첨자만으로 구별되지 않으므로 첫째 자리를 버리는지 둘째 자리를 버리는지를 말로 밝힌다.

**줄인 밀도작용소.** $\rho$가 $X \times Y$의 밀도작용소일 때 $\operatorname{tr}_Y \rho$를 $\rho$의 $X$로 **줄인 밀도작용소**(reduced density operator), $\operatorname{tr}_X \rho$를 $\rho$의 $Y$로 줄인 밀도작용소라 한다. 아래 (5)에 의해 이것들은 밀도작용소이다.

다음이 성립한다. (1)–(5)는 $\operatorname{tr}_Y$에 대하여 적었고, 두 자리의 역할을 바꾼 $\operatorname{tr}_X$에 대한 말도 성립한다.

1. (텐서곱에서의 값) $\operatorname{tr}_Y : L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y}) \to L(\mathbb{C}^X, \mathbb{C}^{X'})$은 모든 $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$과 $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$에서
   $$
   \operatorname{tr}_Y(A \otimes B) = (\operatorname{tr} B)\, A
   $$
   인 선형사상이고, 이런 선형사상은 이것 하나뿐이다. $\operatorname{tr}_Y(T^*) = (\operatorname{tr}_Y T)^*$이고, $X' = X$이면 $\operatorname{tr}(\operatorname{tr}_Y T) = \operatorname{tr} T$이다.
2. (정규직교 기저로 더하기) $(c_k)_{k \in K}$가 $\mathbb{C}^Y$의 정규직교 기저 족이라 하자. $k \in K$마다 $J_ku = u \otimes c_k$인 $J_k \in L(\mathbb{C}^X, \mathbb{C}^{X \times Y})$와 $J'_kw = w \otimes c_k$인 $J'_k \in L(\mathbb{C}^{X'}, \mathbb{C}^{X' \times Y})$을 두면
   $$
   \operatorname{tr}_Y T = \sum_{k \in K} (J'_k)^*\,T\,J_k
   $$
   이다. $J_k^*(u \otimes v) = \langle v, c_k \rangle\, u$이고 $J_k^*J_k = \mathsf{I}_X$, $k \ne l$이면 $J_k^*J_l = o$이며 $\sum_{k \in K} J_kJ_k^* = \mathsf{I}_{X \times Y}$이다.
3. (밖으로 나오는 작용소)
   - (i) $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$, $C \in L(\mathbb{C}^{X'}, \mathbb{C}^{Z'})$, $E \in L(\mathbb{C}^Z, \mathbb{C}^X)$이면
     $$
     \begin{aligned}
     &\operatorname{tr}_Y\bigl((C \otimes \mathsf{I}_Y)\,T\,(E \otimes \mathsf{I}_Y)\bigr) \\
     &\quad = C\,(\operatorname{tr}_Y T)\,E
     \end{aligned}
     $$
     이다.
   - (ii) $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$이고 $D \in L(\mathbb{C}^{Y'}, \mathbb{C}^Y)$이면
     $$
     \begin{aligned}
     &\operatorname{tr}_Y\bigl((\mathsf{I}_{X'} \otimes D)\,T\bigr) \\
     &\quad = \operatorname{tr}_{Y'}\bigl(T\,(\mathsf{I}_X \otimes D)\bigr)
     \end{aligned}
     $$
     이다.
4. (대각합의 짝지음) $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y})$이면 모든 $M \in L(\mathbb{C}^X, \mathbb{C}^X)$에서
   $$
   \operatorname{tr}\bigl((M \otimes \mathsf{I}_Y)\,T\bigr) = \operatorname{tr}(M \operatorname{tr}_Y T)
   $$
   이다. $S \in L(\mathbb{C}^X, \mathbb{C}^X)$이고 모든 $M$에서 $\operatorname{tr}((M \otimes \mathsf{I}_Y)\,T) = \operatorname{tr}(MS)$이면 $S = \operatorname{tr}_Y T$이다.
5. (줄인 밀도작용소)
   - (i) $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y})$가 양의 준정부호이면 $\operatorname{tr}_Y T$도 그렇다. $\rho$가 $X \times Y$의 밀도작용소이면 $\operatorname{tr}_Y \rho$는 $X$의 밀도작용소이다.
   - (ii) $\rho$가 $X \times Y$의 밀도작용소이고 $(P_a)_{a \in A}$가 $X$의 사영 측정이면 $\operatorname{tr}((P_a \otimes \mathsf{I}_Y)\rho) = p_{\operatorname{tr}_Y \rho}(a)$이다. 특히 $\psi$가 $X \times Y$의 상태벡터이고 $\rho = \psi\psi^*$이면 $p^X_\psi(a) = p_{\operatorname{tr}_Y \rho}(a)$이다.
   - (iii) $\tau$가 $X$의, $\tau'$이 $Y$의 밀도작용소이면 $\operatorname{tr}_Y(\tau \otimes \tau') = \tau$이다. $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 유니터리 사상이고 $\rho$가 $X \times Y$의 밀도작용소이면 $\operatorname{tr}_{Y'}((\mathsf{I}_X \otimes V)\,\rho\,(\mathsf{I}_X \otimes V)^*) = \operatorname{tr}_Y \rho$이다.
6. (벡터에서 얻은 것) $\psi, \varphi \in \mathbb{C}^{X \times Y}$이고 $\Psi = \operatorname{Op}(\psi)$, $\Phi = \operatorname{Op}(\varphi)$라 하자.
   - (i) $\operatorname{tr}_Y(\psi\varphi^*) = \Psi\Phi^*$이고 $\operatorname{tr}_X(\psi\varphi^*) = \Psi^T\,\overline{\Phi}$이다.
   - (ii) $r$, $(a_k)$, $(b_k)$, $(s_k)$가 $\psi$의 슈미트 분해이면
     $$
     \begin{aligned}
     \operatorname{tr}_Y(\psi\psi^*) &= \sum_{k=1}^{r} s_k^2\, a_ka_k^*, \\
     \operatorname{tr}_X(\psi\psi^*) &= \sum_{k=1}^{r} s_k^2\, b_kb_k^*
     \end{aligned}
     $$
     이고 두 작용소의 $\operatorname{rank}$는 모두 $r$이다.
   - (iii) $\psi$가 $X \times Y$의 상태벡터일 때 $\psi$가 곱 상태벡터인 것, $\operatorname{tr}_Y(\psi\psi^*)$가 순수한 것, $\operatorname{tr}_X(\psi\psi^*)$가 순수한 것은 서로 같다. $\psi = u \otimes v$이고 $u$, $v$가 상태벡터이면 이 둘은 $uu^*$와 $vv^*$이다.
7. (레지스터가 셋인 경우) $T \in L(\mathbb{C}^{X \times Y \times Z}, \mathbb{C}^{X \times Y \times Z})$라 하자. $\operatorname{tr}_Z T$는 $(X \times Y) \times Z$로, $\operatorname{tr}_X T$는 $X \times (Y \times Z)$로 묶어 위의 정의를 쓴 것이다. 가운데를 버린 $\operatorname{tr}_Y T \in L(\mathbb{C}^{X \times Z}, \mathbb{C}^{X \times Z})$는 $((x', z'), (x, z))$ 성분이 $\sum_{y \in Y} T((x', y, z'), (x, y, z))$인 작용소로 정한다. 이것은 $Y$와 $Z$의 자리를 바꾼 뒤 마지막 자리를 버린 것과 같다.
   - (i) $\operatorname{tr}_Y(\operatorname{tr}_Z T) = \operatorname{tr}_Z(\operatorname{tr}_Y T) = \operatorname{tr}_{Y \times Z} T$이다. 곧 버리는 순서는 상관없다.
   - (ii) $A \in L(\mathbb{C}^X, \mathbb{C}^X)$, $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$, $C \in L(\mathbb{C}^Z, \mathbb{C}^Z)$이면 $\operatorname{tr}_Y(A \otimes B \otimes C) = (\operatorname{tr} B)\, A \otimes C$이다.
   - (iii) $T$가 밀도작용소이면 $\operatorname{tr}_Y T$는 $X \times Z$의 밀도작용소이다.
:::

:::english
Registers, state spaces, entries of operators, orthonormal families, $uv^*$, state vectors, joint registers, $\otimes$, the swap operator, projective measurements, $p^X_\psi(a)$, $\operatorname{Op}(\psi)$, transposes and conjugates, Schmidt decompositions, product state vectors, positive semidefinite operators and density operators are as in their entries. $X$, $X'$, $Y$, $Y'$, $Z$, $Z'$ are registers.

**Partial trace.** For $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$, the operator $\operatorname{tr}_Y T \in L(\mathbb{C}^X, \mathbb{C}^{X'})$ with entries $(\operatorname{tr}_Y T)(x', x) = \sum_{y \in Y} T((x', y), (x, y))$ is the **partial trace** of $T$ over $Y$; we also say that $Y$ is **discarded** from $T$. For $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y'})$, the operator $\operatorname{tr}_X T \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ with entries $(\operatorname{tr}_X T)(y', y) = \sum_{x \in X} T((x, y'), (x, y))$ is the partial trace of $T$ over $X$. If $X$ and $Y$ are the same set, the subscript does not tell them apart, and we say in words whether the first or the second position is discarded.

**Reduced density operators.** For a density operator $\rho$ of $X \times Y$, $\operatorname{tr}_Y \rho$ is the **reduced density operator** of $\rho$ on $X$, and $\operatorname{tr}_X \rho$ is the reduced density operator of $\rho$ on $Y$. By (5) below these are density operators.

The following hold. Statements (1)–(5) are written for $\operatorname{tr}_Y$; the statements for $\operatorname{tr}_X$ with the two positions interchanged also hold.

1. (Values on tensor products) $\operatorname{tr}_Y : L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y}) \to L(\mathbb{C}^X, \mathbb{C}^{X'})$ is a linear map with $\operatorname{tr}_Y(A \otimes B) = (\operatorname{tr} B)\, A$ for all $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$ and $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$, and it is the only such linear map. Moreover $\operatorname{tr}_Y(T^*) = (\operatorname{tr}_Y T)^*$, and $\operatorname{tr}(\operatorname{tr}_Y T) = \operatorname{tr} T$ if $X' = X$.
2. (Summing over an orthonormal basis) Let $(c_k)_{k \in K}$ be an orthonormal basis family of $\mathbb{C}^Y$. For $k \in K$ let $J_k \in L(\mathbb{C}^X, \mathbb{C}^{X \times Y})$ be given by $J_ku = u \otimes c_k$ and $J'_k \in L(\mathbb{C}^{X'}, \mathbb{C}^{X' \times Y})$ by $J'_kw = w \otimes c_k$. Then $\operatorname{tr}_Y T = \sum_{k \in K} (J'_k)^*\,T\,J_k$. Moreover $J_k^*(u \otimes v) = \langle v, c_k \rangle\, u$, $J_k^*J_k = \mathsf{I}_X$, $J_k^*J_l = o$ for $k \ne l$, and $\sum_{k \in K} J_kJ_k^* = \mathsf{I}_{X \times Y}$.
3. (Operators that come out)
   - (i) If $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$, $C \in L(\mathbb{C}^{X'}, \mathbb{C}^{Z'})$ and $E \in L(\mathbb{C}^Z, \mathbb{C}^X)$, then $\operatorname{tr}_Y((C \otimes \mathsf{I}_Y)\,T\,(E \otimes \mathsf{I}_Y)) = C\,(\operatorname{tr}_Y T)\,E$.
   - (ii) If $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$ and $D \in L(\mathbb{C}^{Y'}, \mathbb{C}^Y)$, then $\operatorname{tr}_Y((\mathsf{I}_{X'} \otimes D)\,T) = \operatorname{tr}_{Y'}(T\,(\mathsf{I}_X \otimes D))$.
4. (Pairing by the trace) If $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y})$, then $\operatorname{tr}((M \otimes \mathsf{I}_Y)\,T) = \operatorname{tr}(M \operatorname{tr}_Y T)$ for all $M \in L(\mathbb{C}^X, \mathbb{C}^X)$. If $S \in L(\mathbb{C}^X, \mathbb{C}^X)$ and $\operatorname{tr}((M \otimes \mathsf{I}_Y)\,T) = \operatorname{tr}(MS)$ for all $M$, then $S = \operatorname{tr}_Y T$.
5. (Reduced density operators)
   - (i) If $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y})$ is positive semidefinite, so is $\operatorname{tr}_Y T$. If $\rho$ is a density operator of $X \times Y$, then $\operatorname{tr}_Y \rho$ is a density operator of $X$.
   - (ii) If $\rho$ is a density operator of $X \times Y$ and $(P_a)_{a \in A}$ is a projective measurement of $X$, then $\operatorname{tr}((P_a \otimes \mathsf{I}_Y)\rho) = p_{\operatorname{tr}_Y \rho}(a)$. In particular, $p^X_\psi(a) = p_{\operatorname{tr}_Y \rho}(a)$ if $\rho = \psi\psi^*$ for a state vector $\psi$ of $X \times Y$.
   - (iii) If $\tau$ is a density operator of $X$ and $\tau'$ one of $Y$, then $\operatorname{tr}_Y(\tau \otimes \tau') = \tau$. If $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ is unitary and $\rho$ is a density operator of $X \times Y$, then $\operatorname{tr}_{Y'}((\mathsf{I}_X \otimes V)\,\rho\,(\mathsf{I}_X \otimes V)^*) = \operatorname{tr}_Y \rho$.
6. (Operators obtained from vectors) Let $\psi, \varphi \in \mathbb{C}^{X \times Y}$, $\Psi = \operatorname{Op}(\psi)$ and $\Phi = \operatorname{Op}(\varphi)$.
   - (i) $\operatorname{tr}_Y(\psi\varphi^*) = \Psi\Phi^*$ and $\operatorname{tr}_X(\psi\varphi^*) = \Psi^T\,\overline{\Phi}$.
   - (ii) If $r$, $(a_k)$, $(b_k)$, $(s_k)$ form a Schmidt decomposition of $\psi$, then $\operatorname{tr}_Y(\psi\psi^*) = \sum_{k=1}^{r} s_k^2\, a_ka_k^*$ and $\operatorname{tr}_X(\psi\psi^*) = \sum_{k=1}^{r} s_k^2\, b_kb_k^*$, and both operators have rank $r$.
   - (iii) For a state vector $\psi$ of $X \times Y$, the conditions that $\psi$ is a product state vector, that $\operatorname{tr}_Y(\psi\psi^*)$ is pure, and that $\operatorname{tr}_X(\psi\psi^*)$ is pure are equivalent. If $\psi = u \otimes v$ with state vectors $u$, $v$, these two operators are $uu^*$ and $vv^*$.
7. (Three registers) Let $T \in L(\mathbb{C}^{X \times Y \times Z}, \mathbb{C}^{X \times Y \times Z})$. $\operatorname{tr}_Z T$ is the operator defined above for the grouping $(X \times Y) \times Z$, and $\operatorname{tr}_X T$ the one for $X \times (Y \times Z)$. Discarding the middle register gives the operator $\operatorname{tr}_Y T \in L(\mathbb{C}^{X \times Z}, \mathbb{C}^{X \times Z})$ whose $((x', z'), (x, z))$ entry is $\sum_{y \in Y} T((x', y, z'), (x, y, z))$. It equals the result of interchanging the positions of $Y$ and $Z$ and then discarding the last position.
   - (i) $\operatorname{tr}_Y(\operatorname{tr}_Z T) = \operatorname{tr}_Z(\operatorname{tr}_Y T) = \operatorname{tr}_{Y \times Z} T$. That is, the order of discarding does not matter.
   - (ii) If $A \in L(\mathbb{C}^X, \mathbb{C}^X)$, $B \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ and $C \in L(\mathbb{C}^Z, \mathbb{C}^Z)$, then $\operatorname{tr}_Y(A \otimes B \otimes C) = (\operatorname{tr} B)\, A \otimes C$.
   - (iii) If $T$ is a density operator, then $\operatorname{tr}_Y T$ is a density operator of $X \times Z$.
:::

## 직관

두 레지스터의 결합분포에서 한쪽의 주변분포를 얻으려면 다른 쪽의 값을 모두 더합니다. 부분대각합은 밀도작용소에서 같은 일을 합니다. $T$의 성분에서 $Y$의 자리가 처음과 끝에서 같은 것만 모아 더하고, $X$의 자리는 그대로 둡니다. $(y, y)$끼리 더한다는 점에서 $Y$ 쪽에서만 대각합을 잡은 것입니다.

이렇게 정하는 까닭은 (4)와 (5)의 (ii)에 있습니다. $X$에만 무언가를 하고 재는 사람에게 필요한 확률은 모두 $\operatorname{tr}_Y \rho$ 하나로 계산되고, 그런 성질을 갖는 작용소는 이것뿐입니다. $Y$에서 유니터리 사상을 쓰더라도 $\operatorname{tr}_Y \rho$는 바뀌지 않습니다.

합친 레지스터의 상태벡터가 얽혀 있으면 한쪽만 볼 때 상태벡터로 적을 수 없습니다. (6)의 (iii)은 줄인 밀도작용소가 순수한지 보는 것으로 얽힘을 판정할 수 있다고 말합니다. 전체는 상태벡터 하나로 정확히 알지만 부분은 섞인 밀도작용소로만 적히는 일이 생깁니다.

거꾸로 줄인 밀도작용소 둘을 알아도 전체는 정해지지 않습니다. 주변분포 둘이 결합분포를 정하지 못하는 것과 같습니다.

## 증명

:::idea
모든 작용소는 $A \otimes B$ 꼴의 일차결합이다. 증명할 식들은 $T$에 대하여 선형이므로 $T = A \otimes B$에서만 확인하면 되고, 거기에서는 $B$의 대각합이 밖으로 나올 뿐이다.
:::

:::hint
$e_{(x', y')}e_{(x, y)}^* = e_{x'}e_x^* \otimes e_{y'}e_y^*$이다.
:::

:::hint
(4)의 유일성에서 $M = e_xe_{x'}^*$로 둔다.
:::

:::hint
(5)의 (i)은 (2)의 식에서 항마다 $CTC^*$ 꼴임을 본다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 양의 준정부호 작용소를 **N**, 합친 레지스터와 텐서곱을 **J**로 줄여 쓴다.

**텐서곱으로 충분하다.** O 의 (4)에 의해 $L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$의 원소는 $e_{(x', y')}e_{(x, y)}^*$들의 일차결합이고, J 의 (1)의 (ii)와 (2)의 (iv)에 의해 이것은 $e_{x'}e_x^* \otimes e_{y'}e_y^*$이다. 그러므로 양쪽이 $T$에 대하여 선형인 식은 모든 $T = A \otimes B$에서 성립하면 모든 $T$에서 성립한다. 이 증명에서 이것을 **(가)** 라 하자.

**(1)** 성분의 식이 $T$에 대하여 선형이므로 $\operatorname{tr}_Y$는 선형사상이다. $T = A \otimes B$이면 $(x', x)$ 성분은
$$
\sum_{y \in Y} A(x', x)\, B(y, y) = (\operatorname{tr} B)\, A(x', x)
$$
이다. 유일성은 (가)이다. R 의 (2)의 (iv)에 의해 $T^*((x, y), (x', y)) = \overline{T((x', y), (x, y))}$이므로 $y$에 대하여 더하면 $\operatorname{tr}_Y(T^*) = (\operatorname{tr}_Y T)^*$이다. $X' = X$이면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 $\sum_{x \in X} \sum_{y \in Y} T((x, y), (x, y)) = \operatorname{tr} T$이다.

**(2)** J 의 (1)의 (i)에 의해 $J_k$는 선형사상이다. 모든 $w \in \mathbb{C}^X$에서
$$
\begin{aligned}
\langle w, J_k^*(u \otimes v) \rangle &= \langle w \otimes c_k, u \otimes v \rangle \\
&= \langle w, u \rangle\, \langle c_k, v \rangle \\
&= \langle w, \langle v, c_k \rangle\, u \rangle
\end{aligned}
$$
이므로 $J_k^*(u \otimes v) = \langle v, c_k \rangle\, u$이다. 따라서 $J_k^*J_lu = \langle c_l, c_k \rangle\, u$이고 $J_k^*J_l$에 관한 두 식이 나온다. $J_kJ_k^*(u \otimes v) = u \otimes \langle v, c_k \rangle\, c_k$이고, $k$에 대하여 더하면 $v = \sum_{k \in K} \langle v, c_k \rangle\, c_k$에 의해 $u \otimes v$이다. J 의 (2)의 (i)에 의해 $\sum_{k \in K} J_kJ_k^* = \mathsf{I}_{X \times Y}$이다.

부분대각합의 식은 (가)에 의해 $T = A \otimes B$에서 보이면 된다. $(J'_k)^*(A \otimes B)J_ku = (J'_k)^*(Au \otimes Bc_k) = \langle Bc_k, c_k \rangle\, Au$이고, O 의 (4)와 (3)에 의해 $\sum_{k \in K} \langle Bc_k, c_k \rangle = \operatorname{tr}\bigl(B\sum_{k \in K} c_kc_k^*\bigr) = \operatorname{tr} B$이다. 따라서 합은 $(\operatorname{tr} B)\, A = \operatorname{tr}_Y(A \otimes B)$이다.

**(3)** 두 식 모두 $T$에 대하여 선형이므로 (가)에 의해 $T = A \otimes B$라 하자. (i) J 의 (2)의 (iii)에 의해 왼쪽은 $\operatorname{tr}_Y(CAE \otimes B) = (\operatorname{tr} B)\, CAE$이고 이것은 오른쪽이다. (ii) $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이고, 왼쪽은 $\operatorname{tr}_Y(A \otimes DB) = \operatorname{tr}(DB)\, A$, 오른쪽은 $\operatorname{tr}_{Y'}(A \otimes BD) = \operatorname{tr}(BD)\, A$이다. N 의 (4)의 (i)에 의해 둘은 같다.

**(4)** (3)의 (i)에 의해 $\operatorname{tr}_Y((M \otimes \mathsf{I}_Y)\,T) = M \operatorname{tr}_Y T$이고, 양쪽의 대각합을 잡으면 (1)의 마지막 식에 의해 첫 식이 나온다. $S$가 뒤의 조건을 만족하면 모든 $M$에서 $\operatorname{tr}(MS) = \operatorname{tr}(M \operatorname{tr}_Y T)$이다. $M = e_xe_{x'}^*$로 두면 N 의 (4)의 (i)과 O 의 (3)에 의해 $\operatorname{tr}(MS) = \operatorname{tr}(S\,e_xe_{x'}^*) = \langle Se_x, e_{x'} \rangle = S(x', x)$이다. $\operatorname{tr}_Y T$에서도 같으므로 두 작용소는 모든 성분이 같다.

**(5)** (i) $X' = X$이면 $J'_k = J_k$이므로 (2)에 의해 $\operatorname{tr}_Y T = \sum_{k \in K} J_k^*\,T\,J_k$이고, N 의 (2)의 (ii)와 (i)에 의해 양의 준정부호이다. $\operatorname{tr} \rho = 1$이면 (1)에 의해 $\operatorname{tr}(\operatorname{tr}_Y \rho) = 1$이다.

(ii) (4)를 $M = P_a$에 쓴 것이다. $\rho = \psi\psi^*$이면 밀도작용소의 (2)의 (ii)를 사영 측정 $(P_a \otimes \mathsf{I}_Y)_{a \in A}$에 써서 $\operatorname{tr}((P_a \otimes \mathsf{I}_Y)\,\psi\psi^*) = p^X_\psi(a)$를 얻는다.

(iii) 첫 식은 (1)이다. (3)의 (ii)를 $D = V^*$와 $(\mathsf{I}_X \otimes V)\rho$에 쓰면 $\operatorname{tr}_{Y'}((\mathsf{I}_X \otimes V)\,\rho\,(\mathsf{I}_X \otimes V^*)) = \operatorname{tr}_Y((\mathsf{I}_X \otimes V^*V)\,\rho) = \operatorname{tr}_Y \rho$이다.

**두 자리의 역할을 바꾼 것.** $T \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X \times Y'})$이고 $\sigma(x, y) = (y, x)$, $\sigma'(x, y') = (y', x)$라 하자. J 의 (4)의 (ii)에 의해 $U_{\sigma'}TU_\sigma^*$의 $((y', x), (y, x))$ 성분은 $T((x, y'), (x, y))$이므로, $\operatorname{tr}_X T$는 $U_{\sigma'}TU_\sigma^* \in L(\mathbb{C}^{Y \times X}, \mathbb{C}^{Y' \times X})$에서 둘째 자리 $X$를 버린 것이다. J 의 (6)의 (i)에 의해 $U_{\sigma'}(A \otimes B)U_\sigma^* = B \otimes A$이고, J 의 (4)의 (ii)에 의해 이렇게 옮기는 것은 합성, 수반, 대각합을 보존하며, N 의 (2)의 (ii)에 의해 양의 준정부호인 것을 양의 준정부호인 것으로 보낸다. 따라서 (1)–(5)를 옮긴 작용소에 쓰면 $\operatorname{tr}_X$에 대한 말을 얻는다.

**(6)** (i) $\psi\varphi^*$의 $((x', y'), (x, y))$ 성분은 $\psi(x', y')\,\overline{\varphi(x, y)}$이다. 따라서
$$
\begin{aligned}
\operatorname{tr}_Y(\psi\varphi^*)(x', x) &= \sum_{y \in Y} \Psi(x', y)\,\overline{\Phi(x, y)}, \\
\operatorname{tr}_X(\psi\varphi^*)(y', y) &= \sum_{x \in X} \Psi(x, y')\,\overline{\Phi(x, y)}
\end{aligned}
$$
이고, 이것은 $\Psi\Phi^*$와 $\Psi^T\,\overline{\Phi}$의 성분이다.

(ii) (i)에서 $\varphi = \psi$로 두면 슈미트 분해의 (2)와 (5)가 두 식을 준다. $s_k > 0$이고 $a_1, \dots, a_r$은 정규직교 열이므로 $\sum_{k=1}^{r} s_k^2\, a_ka_k^*$의 상은 $a_1, \dots, a_r$의 일차결합 전체이고 그 차원은 $r$이다. $b_k$에서도 같다.

(iii) $\psi$는 $0$이 아니므로 $r \ge 1$이다. 곱 상태벡터와 얽힌 상태벡터의 (1)에 의해 $\psi$가 곱 상태벡터인 것은 정확히 $r = 1$일 때이고, 밀도작용소의 (4)의 (i)에 의해 줄인 밀도작용소가 순수한 것은 정확히 그 $\operatorname{rank}$ $r$가 $1$일 때이다. $\psi = u \otimes v$이면 $\psi\psi^* = uu^* \otimes vv^*$이므로 (1)에 의해 마지막 말이 나온다.

**(7)** 자리를 바꾸는 전단사를 $\theta(x, y, z) = (x, z, y)$라 하면 J 의 (4)의 (ii)에 의해 $U_\theta TU_\theta^*$의 $((x', z', y), (x, z, y))$ 성분은 $T((x', y, z'), (x, y, z))$이다. 이것을 $y$에 대하여 더한 것이 $\operatorname{tr}_Y T$의 성분이므로 정의 끝의 문장이 맞다.

(i) 세 작용소의 $(x', x)$ 성분은 모두 $T((x', y, z), (x, y, z))$를 $y$와 $z$에 대하여 더한 것이고, 더하는 순서만 다르다. 아벨군 값의 유한집합 위의 합의 (9)에 의해 같다.

(ii) J 의 (6)의 (ii)에 의해 $U_\theta(A \otimes B \otimes C)U_\theta^* = (A \otimes C) \otimes B$이므로 (1)에서 나온다.

(iii) $U_\theta TU_\theta^*$는 밀도작용소의 (3)에 의해 밀도작용소이므로 (5)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[상태벡터에서 줄인 밀도작용소 구하기]
두 큐비트의 상태벡터 $\psi = \tfrac{1}{\sqrt{6}}(e_{00} + 2e_{01} + ie_{11})$에서 $\Psi$의 성분은 $\tfrac{1}{\sqrt{6}}\begin{pmatrix} 1 & 2 \\ 0 & i \end{pmatrix}$입니다. $(y, x)$ 성분을 $y$행 $x$열에 적으면 (6)의 (i)에 의해
$$
\begin{aligned}
\Psi\Psi^* &: \tfrac{1}{6}\begin{pmatrix} 5 & -2i \\ 2i & 1 \end{pmatrix}, \\
\Psi^T\,\overline{\Psi} &: \tfrac{1}{6}\begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}
\end{aligned}
$$
입니다. 앞의 것이 첫째 큐비트로, 뒤의 것이 둘째 큐비트로 줄인 밀도작용소입니다. 둘 다 대각합이 $1$이고 행렬식이 $\tfrac{1}{36}$이므로 고윳값이 같습니다. $\tfrac{1}{36} \ne 0$이어서 계수가 $2$이고, $\psi$는 얽혀 있습니다.
:::

:::example[벨 상태벡터의 한쪽]
$\beta_{00} = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$이면 $\Psi = \tfrac{1}{\sqrt{2}}\mathsf{I}$이므로 첫째 큐비트로 줄인 밀도작용소도 둘째 큐비트로 줄인 밀도작용소도 $\tfrac{1}{2}\mathsf{I}$입니다. 두 큐비트의 상태벡터는 정해져 있지만, 한 큐비트만 어떤 정규직교 기저로 재든 두 결과의 확률은 $\tfrac{1}{2}$씩입니다.
:::

:::example[세 큐비트에서 하나를 버리기]
$\psi = \tfrac{1}{\sqrt{2}}(e_{000} + e_{111})$에서 셋째 큐비트를 버리면 $\tfrac{1}{2}(e_{00}e_{00}^* + e_{11}e_{11}^*)$입니다. $e_{000}e_{111}^* = e_{00}e_{11}^* \otimes e_0e_1^*$의 부분대각합에는 $\operatorname{tr}(e_0e_1^*) = 0$이 곱해지기 때문입니다. 남은 것은 $e_{00}$과 $e_{11}$을 반씩 섞은 밀도작용소이고, $\beta_{00}$의 밀도작용소와는 다릅니다.
:::

:::counterexample[줄인 밀도작용소 둘이 전체를 정하지 않는 경우]
두 큐비트의 밀도작용소 $\beta_{00}\beta_{00}^*$, $\tfrac{1}{2}(e_{00}e_{00}^* + e_{11}e_{11}^*)$, $\tfrac{1}{4}\mathsf{I}$는 서로 다르지만 줄인 밀도작용소가 모두 $\tfrac{1}{2}\mathsf{I}$와 $\tfrac{1}{2}\mathsf{I}$입니다. 셋 가운데 줄인 밀도작용소 둘의 텐서곱과 같은 것은 $\tfrac{1}{4}\mathsf{I}$뿐입니다.
:::

:::counterexample[부분대각합은 곱을 보존하지 않는다]
두 큐비트에서 $T = \mathsf{I} \otimes e_0e_0^*$, $T' = \mathsf{I} \otimes e_1e_1^*$라 합시다. $TT' = o$이므로 둘째 자리를 버린 것도 $o$이지만, $T$와 $T'$에서 둘째 자리를 버린 것은 둘 다 $\mathsf{I}$이고 그 곱은 $\mathsf{I}$입니다. (3)의 (i)에서 밖으로 나오는 작용소가 $C \otimes \mathsf{I}$ 꼴이어야 하는 까닭입니다.
:::

## 확인 질문

:::check[$|Y| = 1$이면 $\operatorname{tr}_Y T$는 무엇일까요?]
$Y = \{y\}$이면 합에 항이 하나뿐이므로 $(\operatorname{tr}_Y T)(x', x) = T((x', y), (x, y))$입니다. $x$와 $(x, y)$를 같은 것으로 보면 $T$와 같은 작용소입니다. 버릴 것이 없는 경우입니다.
:::

:::check[$X \times Y$의 밀도작용소 $\rho$를 $X$로 줄인 것이 순수한 밀도작용소 $uu^*$이면 $\rho$는 어떤 꼴일까요?]
$\rho = uu^* \otimes \tau$ 꼴이고 $\tau = \operatorname{tr}_X \rho$입니다. $P = uu^*$로 두면 (5)의 (ii)에 의해 $\operatorname{tr}\bigl(((\mathsf{I} - P) \otimes \mathsf{I})\rho\bigr) = \operatorname{tr}((\mathsf{I} - P)P) = 0$입니다. [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (4)의 (iii)에 의해 $((\mathsf{I} - P) \otimes \mathsf{I})\rho = o$이고, 수반을 잡으면 순서를 바꾼 곱도 $o$이므로 $\rho = (P \otimes \mathsf{I})\rho(P \otimes \mathsf{I})$입니다. 여기에 $\rho$를 $A \otimes B$들의 합으로 써서 넣으면 $PAP = \langle Au, u \rangle\, P$이므로 $\rho = P \otimes \tau$인 $\tau$가 있고, $X$를 버리면 $\tau = \operatorname{tr}_X \rho$입니다.
:::
