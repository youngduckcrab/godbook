---
title: 정제
title_en: Purifications of a Density Operator
aliases: [purification, 밀도작용소의 정제, purifying register, unitary equivalence of purifications, 정제의 유일성]
kind: theorem
field: quantum-theory
msc: ["81P16", "15A18"]
level: undergrad
summary: "합친 레지스터의 상태벡터에서 한쪽을 버려 주어진 밀도작용소를 얻을 때 그 상태벡터를 정제라 한다. 정제가 있는 것은 정확히 버리는 레지스터의 원소가 밀도작용소의 계수보다 적지 않을 때이다. 모든 정제의 꼴을 구하고, 두 정제는 버리는 쪽에만 쓴 유니터리 사상으로 옮겨진다는 것을 증명한다."
requires: [density-operator, partial-trace, positive-semidefinite-complex-operator, quantum-register, rank-one-operators, quantum-state-vector, joint-register, partial-measurement-of-a-joint-register, vector-operator-correspondence, unitary-map, complex-gram-schmidt-process, rank-nullity-over-a-field, discrete-probability-space, pauli-and-hadamard-operators]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 12, Purifications, pp.349–352; Unitary equivalence of purifications, pp.356–358"
    checked: original
    note: "출처는 상태벡터들의 볼록 결합에서 정제를 만들고, 버리는 레지스터의 원소가 밀도행렬의 계수만큼 있는 것이 필요하고도 충분하다고 적는다. 두 정제가 유니터리 연산으로 옮겨진다는 것은 버리는 레지스터가 같은 경우에 슈미트 분해로 증명한다. 이 항목은 같은 고유벡터의 족으로 두 정제를 전개해 직접 증명하고, 버리는 레지스터의 크기가 다른 경우도 함께 다룬다. p.352 는 두 가지 섞음에서 얻은 한 밀도행렬의 두 정제를 적는다. '같은 밀도작용소를 준 두 가지 섞음의 정제'가 같은 발상이다."
  - ref: de-wolf-quantum-computing
    loc: "18.4절, p.160; 18장 연습문제 4, p.161"
    checked: original
    note: "p.160 은 한쪽의 줄인 상태가 같은 두 순수 상태를 다른 쪽의 유니터리 연산으로 옮기는 것을 비트 맡기기가 안전할 수 없는 까닭으로 쓴다. (3)의 (ii)에서 두 레지스터가 같은 경우이다. 연습문제는 한 벨 상태벡터가 $I/2$의 정제라는 것, 계수가 $r$인 밀도행렬에 큐비트 $\\lceil \\log r \\rceil$개 이하를 덧붙인 정제가 있다는 것, 같은 밀도행렬의 두 정제가 유니터리 행렬로 옮겨진다는 것을 묻는다. '고르게 섞인 밀도작용소의 정제'의 큐비트의 경우가 첫째 물음과 겹친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $\mathsf{I}$, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $\operatorname{Op}(\psi)$, 전치 $B^T$, $\omega_X$는 [[vector-operator-correspondence|벡터와 작용소의 대응]], 제곱근 $\sqrt{\rho}$는 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]], 밀도작용소, 순수하다는 말, 섞기는 [[density-operator|밀도작용소]], 부분대각합 $\operatorname{tr}_Y$는 [[partial-trace|부분대각합과 줄인 밀도작용소]]의 것이다. $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이다. 유니터리 사상은 [[unitary-map|유니터리 사상]]의 뜻으로, 내적을 보존하는 선형사상이고 전사가 아니어도 된다. $X$, $Y$, $Y'$은 레지스터이고 $\rho$는 $X$의 밀도작용소이다.

**정제.** $\psi \in \mathbb{C}^{X \times Y}$이고 $\operatorname{tr}_Y(\psi\psi^*) = \rho$이면 $\psi$를 $\rho$의 $X \times Y$에서의 **정제**(purification)라 한다. 정제는 상태벡터이다.

다음이 성립한다.

1. (있을 조건) $\rho$의 $X \times Y$에서의 정제가 있는 것은 정확히 $|Y| \ge \operatorname{rank} \rho$일 때이다. 특히 $|Y| \ge |X|$이면 있다.
2. (정제를 만드는 방법)
   - (i) $K$가 유한집합이고 $w_k \in \mathbb{C}^X$($k \in K$)가 $\rho = \sum_{k \in K} w_kw_k^*$를 만족하며 $(c_k)_{k \in K}$가 $\mathbb{C}^Y$의 정규직교 족이면, $\sum_{k \in K} w_k \otimes c_k$는 $\rho$의 정제이다. $w_k$들은 서로 직교하지 않아도 된다. 특히 $\rho$가 상태벡터 $\psi_k$의 밀도작용소들을 확률 $q(k)$로 섞은 것이면 $\sum_{k \in K} \sqrt{q(k)}\,\psi_k \otimes c_k$는 $\rho$의 정제이다.
   - (ii) $(b_j)_{j \in J}$가 $\mathbb{C}^X$의 정규직교 기저 족이고 $\lambda_j$가 $0$ 이상인 실수이며 $\rho = \sum_{j \in J} \lambda_j\, b_jb_j^*$라 하자. $J_+ = \{j \in J : \lambda_j > 0\}$으로 두면 $|J_+| = \operatorname{rank} \rho$이다. $\psi \in \mathbb{C}^{X \times Y}$가 $\rho$의 정제인 것은 정확히 $\mathbb{C}^Y$의 정규직교 족 $(c_j)_{j \in J_+}$가 있어
     $$
     \psi = \sum_{j \in J_+} \sqrt{\lambda_j}\, b_j \otimes c_j
     $$
     일 때이다. 이 $(c_j)_{j \in J_+}$는 $\psi$로 정해진다.
   - (iii) $\psi = |X|^{1/2}(\sqrt{\rho} \otimes \mathsf{I})\,\omega_X$는 $X \times X$에서의 $\rho$의 정제이고 $\operatorname{Op}(\psi) = \sqrt{\rho}$이다. $X \times X$의 첫째 자리를 버리면 $\rho^T$를 얻는다.
3. (두 정제의 관계) $\psi$가 $\rho$의 $X \times Y$에서의 정제라 하자.
   - (i) $U \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 유니터리 사상이면 $(\mathsf{I} \otimes U)\psi$는 $\rho$의 $X \times Y'$에서의 정제이다.
   - (ii) $|Y| \le |Y'|$이고 $\varphi$가 $\rho$의 $X \times Y'$에서의 정제이면, $\varphi = (\mathsf{I} \otimes U)\psi$인 유니터리 사상 $U \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 있다. 특히 $Y' = Y$이면 $\rho$의 $X \times Y$에서의 정제는 정확히 $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 유니터리 사상인 $(\mathsf{I} \otimes U)\psi$들이다.
4. (순수한 밀도작용소의 정제) $u$가 $X$의 상태벡터이고 $\rho = uu^*$라 하자. $\psi \in \mathbb{C}^{X \times Y}$가 $\rho$의 정제인 것은 정확히 $Y$의 상태벡터 $v$가 있어 $\psi = u \otimes v$일 때이다.
:::

:::english
Registers, state spaces, $\mathsf{I}$, orthonormal families, $uv^*$, state vectors, $\otimes$, $\operatorname{Op}(\psi)$, the transpose $B^T$, $\omega_X$, the square root $\sqrt{\rho}$, density operators, purity, mixing and the partial trace $\operatorname{tr}_Y$ are as in their entries. A unitary map is a linear map preserving inner products; it need not be surjective. $X$, $Y$, $Y'$ are registers and $\rho$ is a density operator of $X$.

**Purifications.** If $\psi \in \mathbb{C}^{X \times Y}$ and $\operatorname{tr}_Y(\psi\psi^*) = \rho$, then $\psi$ is called a **purification** of $\rho$ in $X \times Y$. A purification is a state vector.

1. (When one exists) $\rho$ has a purification in $X \times Y$ exactly when $|Y| \ge \operatorname{rank} \rho$. In particular it has one if $|Y| \ge |X|$.
2. (Constructing purifications)
   - (i) If $K$ is a finite set, $w_k \in \mathbb{C}^X$ ($k \in K$) satisfy $\rho = \sum_{k \in K} w_kw_k^*$ and $(c_k)_{k \in K}$ is an orthonormal family of $\mathbb{C}^Y$, then $\sum_{k \in K} w_k \otimes c_k$ is a purification of $\rho$. The $w_k$ need not be orthogonal to one another. In particular, if $\rho$ is the mixture of the density operators of state vectors $\psi_k$ with probabilities $q(k)$, then $\sum_{k \in K} \sqrt{q(k)}\,\psi_k \otimes c_k$ is a purification of $\rho$.
   - (ii) Let $(b_j)_{j \in J}$ be an orthonormal basis family of $\mathbb{C}^X$ and $\lambda_j$ nonnegative real numbers with $\rho = \sum_{j \in J} \lambda_j\, b_jb_j^*$. Put $J_+ = \{j \in J : \lambda_j > 0\}$. Then $|J_+| = \operatorname{rank} \rho$. A vector $\psi \in \mathbb{C}^{X \times Y}$ is a purification of $\rho$ exactly when there is an orthonormal family $(c_j)_{j \in J_+}$ of $\mathbb{C}^Y$ with $\psi = \sum_{j \in J_+} \sqrt{\lambda_j}\, b_j \otimes c_j$. This family is determined by $\psi$.
   - (iii) $\psi = |X|^{1/2}(\sqrt{\rho} \otimes \mathsf{I})\,\omega_X$ is a purification of $\rho$ in $X \times X$, and $\operatorname{Op}(\psi) = \sqrt{\rho}$. Discarding the first position of $X \times X$ gives $\rho^T$.
3. (How two purifications are related) Let $\psi$ be a purification of $\rho$ in $X \times Y$.
   - (i) If $U \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ is unitary, then $(\mathsf{I} \otimes U)\psi$ is a purification of $\rho$ in $X \times Y'$.
   - (ii) If $|Y| \le |Y'|$ and $\varphi$ is a purification of $\rho$ in $X \times Y'$, there is a unitary map $U \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ with $\varphi = (\mathsf{I} \otimes U)\psi$. In particular, for $Y' = Y$, the purifications of $\rho$ in $X \times Y$ are exactly the vectors $(\mathsf{I} \otimes U)\psi$ with $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ unitary.
4. (Purifications of a pure density operator) Let $u$ be a state vector of $X$ and $\rho = uu^*$. Then $\psi \in \mathbb{C}^{X \times Y}$ is a purification of $\rho$ exactly when $\psi = u \otimes v$ for some state vector $v$ of $Y$.
:::

## 직관

밀도작용소는 두 가지 까닭으로 나타났습니다. 상태벡터를 확률로만 알 때와, 합친 레지스터의 한쪽만 볼 때입니다. 이 정리의 (1)은 앞의 경우를 언제나 뒤의 경우로 적을 수 있다고 말합니다. 어떤 상태벡터 $\psi_k$를 준비했는지를 다른 레지스터에 $c_k$로 적어 두고 그 레지스터를 버리면 됩니다. 섞인 밀도작용소에 관한 물음을 상태벡터에 관한 물음으로 바꿀 수 있게 되는 것입니다.

정제에 필요한 자리의 수는 밀도작용소의 계수입니다. 섞은 상태벡터가 많더라도 서로 직교하는 고유벡터로 다시 섞으면 계수만큼이면 됩니다.

정제는 하나가 아닙니다. 버릴 레지스터에 무엇을 하든 남는 쪽은 바뀌지 않기 때문입니다. (3)은 그것이 자유의 전부라고 말합니다. $X$에서 똑같이 보이는 두 상태벡터의 차이는 모두 $Y$ 쪽에서 만들 수 있습니다.

## 증명

:::idea
$\rho$의 고유벡터의 족 $(b_j)$를 하나 정해 두고 정제를 $\psi = \sum_j b_j \otimes w_j$로 전개한다. $\operatorname{tr}_Y(\psi\psi^*)$의 계수가 $\langle w_j, w_l \rangle$이므로, 정제라는 조건은 $w_j$들이 서로 직교하고 $\lVert w_j \rVert^2 = \lambda_j$라는 말이다. 두 정제에 같은 $(b_j)$를 쓰면 차이는 $Y$ 쪽의 정규직교 족뿐이다.
:::

:::hint
$\operatorname{tr}_Y\bigl((b \otimes w)(b' \otimes w')^*\bigr) = \langle w, w' \rangle\, bb'^*$이다.
:::

:::hint
(3)의 (ii)에서는 두 정규직교 족을 저마다 정규직교 기저로 늘린다.
:::

:::proof
이 증명에서 합친 레지스터와 텐서곱을 **J**, 부분대각합과 줄인 밀도작용소를 **T**로 줄여 쓴다. J 의 (2)의 (iv), T 의 (1), 두 벡터가 정하는 작용소와 직교사영의 (3)에 의해, $b, b' \in \mathbb{C}^X$와 $w, w' \in \mathbb{C}^Y$에서
$$
\begin{aligned}
&\operatorname{tr}_Y\bigl((b \otimes w)(b' \otimes w')^*\bigr) \\
&\quad = \operatorname{tr}_Y(bb'^* \otimes ww'^*) \\
&\quad = \langle w, w' \rangle\, bb'^*
\end{aligned}
$$
이다. 이것을 **(가)** 라 하자.

**정제는 상태벡터이다.** T 의 (1)에 의해 $\lVert \psi \rVert^2 = \operatorname{tr}(\psi\psi^*) = \operatorname{tr}(\operatorname{tr}_Y(\psi\psi^*)) = \operatorname{tr} \rho = 1$이다.

**(2)의 (i)** $\psi = \sum_{k \in K} w_k \otimes c_k$이면 (가)에 의해 $\operatorname{tr}_Y(\psi\psi^*) = \sum_{k \in K} \sum_{l \in K} \langle c_k, c_l \rangle\, w_kw_l^* = \sum_{k \in K} w_kw_k^* = \rho$이다. 뒤의 문장은 $w_k = \sqrt{q(k)}\,\psi_k$로 둔 것이다.

**(2)의 (ii)** $j \in J_+$이면 $b_j = \rho(\lambda_j^{-1}b_j) \in \operatorname{Ran} \rho$이고, $\operatorname{Ran} \rho$의 원소는 모두 $b_j$($j \in J_+$)의 일차결합이다. 따라서 $(b_j)_{j \in J_+}$는 $\operatorname{Ran} \rho$의 정규직교 기저 족이고 $|J_+| = \operatorname{rank} \rho$이다.

그런 $(c_j)_{j \in J_+}$가 있으면 $w_j = \sqrt{\lambda_j}\,b_j$로 두어 (i)을 쓴다. 거꾸로 $\psi$가 정제라 하자. 일부 레지스터의 측정의 (1)의 (ii)에 의해 $\psi = \sum_{j \in J} b_j \otimes w_j$인 $w_j \in \mathbb{C}^Y$가 정확히 한 벌 있다([[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]). (가)에 의해
$$
\sum_{j \in J} \sum_{l \in J} \langle w_j, w_l \rangle\, b_jb_l^* = \sum_{j \in J} \lambda_j\, b_jb_j^*
$$
이다. 양쪽을 $b_l$에 쓰고 $b_j$와 내적을 잡으면, $\langle w_j, w_l \rangle$는 $j = l$이면 $\lambda_j$이고 $j \ne l$이면 $0$이다. $j \notin J_+$이면 $\lVert w_j \rVert^2 = 0$이므로 $w_j = 0$이고, $j \in J_+$에서 $c_j = \lambda_j^{-1/2}w_j$로 두면 $(c_j)_{j \in J_+}$는 정규직교 족이며 원하는 식이 성립한다. 전개의 $w_j$가 한 벌뿐이므로 $c_j$도 $\psi$로 정해진다.

**(1)** [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (1)의 (다)에 의해 (2)의 (ii)와 같은 $(b_j)_{j \in J}$와 $\lambda_j$가 있다. 정제가 있으면 $\mathbb{C}^Y$에 원소가 $\operatorname{rank} \rho$개인 정규직교 족이 있으므로 레지스터와 상태공간의 (1)의 (iii)에 의해 $\operatorname{rank} \rho \le |Y|$이다. 거꾸로 $\operatorname{rank} \rho \le |Y|$이면 단사 $\eta : J_+ \to Y$가 있고, $c_j = e_{\eta(j)}$는 정규직교 족이므로 (2)의 (ii)가 정제를 준다. $\operatorname{rank} \rho \le |X|$이므로 마지막 문장이 나온다.

**(2)의 (iii)** 벡터와 작용소의 대응의 (4)의 (ii)에 의해 $\operatorname{Op}(\psi) = \sqrt{\rho}$이다. $\sqrt{\rho}$는 자기수반이고 $\sqrt{\rho}\sqrt{\rho} = \rho$이므로 T 의 (6)의 (i)에 의해 둘째 자리를 버린 것은 $\sqrt{\rho}\,(\sqrt{\rho})^* = \rho$이다. 첫째 자리를 버린 것은 $(\sqrt{\rho})^T\,\overline{\sqrt{\rho}}$이다. 벡터와 작용소의 대응의 (1)의 (iv)에 의해 $\overline{\sqrt{\rho}} = ((\sqrt{\rho})^*)^T = (\sqrt{\rho})^T$이고, (1)의 (iii)에 의해 $(\sqrt{\rho})^T(\sqrt{\rho})^T = (\sqrt{\rho}\sqrt{\rho})^T = \rho^T$이다.

**(3)** (i) $\varphi = (\mathsf{I} \otimes U)\psi$이면 $\varphi\varphi^* = (\mathsf{I} \otimes U)\,\psi\psi^*(\mathsf{I} \otimes U)^*$이므로 T 의 (5)의 (iii)에 의해 $\operatorname{tr}_{Y'}(\varphi\varphi^*) = \operatorname{tr}_Y(\psi\psi^*) = \rho$이다.

(ii) (2)의 (ii)의 $(b_j)_{j \in J}$와 $\lambda_j$를 한 벌 정해 두 정제에 함께 쓴다. $\mathbb{C}^Y$의 정규직교 족 $(c_j)_{j \in J_+}$와 $\mathbb{C}^{Y'}$의 정규직교 족 $(c'_j)_{j \in J_+}$가 있어
$$
\begin{aligned}
\psi &= \sum_{j \in J_+} \sqrt{\lambda_j}\, b_j \otimes c_j, \\
\varphi &= \sum_{j \in J_+} \sqrt{\lambda_j}\, b_j \otimes c'_j
\end{aligned}
$$
이다. $r = |J_+|$라 하고 $J_+$의 나열을 하나 정해 두 족을 정규직교 열로 본다. [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (7)에 의해 앞의 열에 벡터 $y_1, \dots, y_{|Y| - r}$을, 뒤의 열에 $y'_1, \dots, y'_{|Y'| - r}$을 이어 붙여 $\mathbb{C}^Y$와 $\mathbb{C}^{Y'}$의 정규직교 기저를 얻는다. $|Y| - r \le |Y'| - r$이므로, $j \in J_+$에서 $Uc_j = c'_j$이고 $1 \le m \le |Y| - r$에서 $Uy_m = y'_m$인 $U \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 있다. 기저의 상이 정규직교 족이므로 레지스터와 상태공간의 (3)의 (iii)에 의해 $U$는 유니터리 사상이다. J 의 (2)의 (i)에 의해 $(\mathsf{I} \otimes U)\psi = \varphi$이다. 특히 뒤의 문장은 (i)과 합친 것이다.

**(4)** $u$를 포함하는 $\mathbb{C}^X$의 정규직교 기저를 잡으면 $\rho = uu^*$는 (2)의 (ii)의 꼴이고, $J_+$의 원소는 $u$의 자리 하나이며 그 $\lambda_j$는 $1$이다. 따라서 $\rho$의 정제는 정확히 단위벡터 $v \in \mathbb{C}^Y$에 대한 $u \otimes v$이다.
:::

## 예시와 반례

:::example[같은 밀도작용소를 준 두 가지 섞음의 정제]
큐비트에서 $v_+ = \tfrac{1}{2}(\sqrt{3}\,e_0 + e_1)$, $v_- = \tfrac{1}{2}(\sqrt{3}\,e_0 - e_1)$이라 합시다. $\rho = \tfrac{3}{4}\,e_0e_0^* + \tfrac{1}{4}\,e_1e_1^*$는 $v_+$와 $v_-$를 반씩 섞은 것이기도 합니다. (2)의 (i)로 두 정제
$$
\begin{aligned}
\psi &= \tfrac{\sqrt{3}}{2}\, e_0 \otimes e_0 + \tfrac{1}{2}\, e_1 \otimes e_1, \\
\varphi &= \tfrac{1}{\sqrt{2}}(v_+ \otimes e_0 + v_- \otimes e_1)
\end{aligned}
$$
을 얻습니다. $\varphi$를 $e_0$과 $e_1$로 전개하면 $\tfrac{\sqrt{3}}{2}\,e_0 \otimes \tfrac{1}{\sqrt{2}}(e_0 + e_1) + \tfrac{1}{2}\,e_1 \otimes \tfrac{1}{\sqrt{2}}(e_0 - e_1)$입니다. 곧 $\mathsf{H}$가 [[pauli-and-hadamard-operators|아다마르 작용소]]일 때 $\varphi = (\mathsf{I} \otimes \mathsf{H})\psi$입니다. (3)의 (ii)가 말하는 $U$가 여기서는 $\mathsf{H}$입니다.
:::

:::example[고르게 섞인 밀도작용소의 정제]
$\rho = |X|^{-1}\mathsf{I}$이면 $\sqrt{\rho} = |X|^{-1/2}\mathsf{I}$이므로 (2)의 (iii)의 정제는 $\omega_X$입니다. (3)에 의해 $X \times X$에서의 정제는 모두 $(\mathsf{I} \otimes U)\omega_X$ 꼴입니다. 큐비트에서는 $\tfrac{1}{2}\mathsf{I}$의 정제가 모두 $\tfrac{1}{\sqrt{2}}(e_0 \otimes Ue_0 + e_1 \otimes Ue_1)$ 꼴이라는 말입니다.
:::

:::counterexample[버리는 레지스터가 너무 작은 경우]
큐비트의 $\rho = \tfrac{1}{2}\mathsf{I}$는 계수가 $2$입니다. $|Y| = 1$이면 $X \times Y$의 상태벡터는 모두 $u \otimes v$ 꼴이고 $Y$를 버리면 순수한 $uu^*$가 되므로, $\rho$의 정제가 없습니다.
:::

:::counterexample[순수하지 않은 두 밀도작용소]
두 큐비트의 밀도작용소 $\tau = \tfrac{1}{4}\mathsf{I}$와 $\tau' = \omega\omega^*$($\omega = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$)에서 둘째 자리를 버리면 둘 다 $\tfrac{1}{2}\mathsf{I}$입니다. 그러나 둘째 큐비트에 어떤 유니터리 사상 $U$를 써도 $(\mathsf{I} \otimes U)\,\tau\,(\mathsf{I} \otimes U)^* = \tau$이므로 $\tau'$이 되지 않습니다. (3)은 두 상태벡터를 견주는 말입니다.
:::

## 확인 질문

:::check[$X \times Y$의 두 상태벡터 $\psi$, $\varphi$에서 $Y$를 버린 밀도작용소가 다르면, $Y$ 쪽에만 유니터리 사상을 써서 $\psi$를 $\varphi$로 옮길 수 있을까요?]
없습니다. $\varphi = (\mathsf{I} \otimes U)\psi$이면 (3)의 (i)에 의해 $Y$를 버린 밀도작용소가 같습니다. 그러므로 $Y$ 쪽의 유니터리 사상으로 옮길 수 있는 것은 정확히 $X$로 줄인 밀도작용소가 같을 때입니다.
:::

:::check[$X = Y$가 큐비트이고 $\rho = e_0e_0^*$일 때 (2)의 (iii)의 정제는 무엇일까요?]
$\rho$는 직교사영이므로 $\sqrt{\rho} = \rho$이고, $\psi = \sqrt{2}\,(e_0e_0^* \otimes \mathsf{I})\,\omega = e_0 \otimes e_0$입니다. (4)가 말하는 대로 $e_0 \otimes v$ 꼴입니다.
:::
