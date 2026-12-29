---
title: 슈미트 분해
title_en: Schmidt Decomposition
aliases: [Schmidt decomposition, 슈미트 계수, Schmidt coefficients, 합친 레지스터의 벡터의 표준꼴]
kind: theorem
field: quantum-theory
msc: ["81P42", "15A18", "81P68"]
level: undergrad
summary: "합친 레지스터의 모든 벡터를 두 정규직교 열의 짝마다의 텐서곱에 양수를 곱해 더한 꼴로 쓴다. 양수들의 열은 벡터로 정해지고, 벡터가 정하는 작용소와 그 수반의 곱의 양의 고윳값의 제곱근이다. 그 작용소의 어느 정규직교 고유벡터 열에서 시작해도 분해를 얻는다는 것과, 반대쪽 벡터가 어느 작용소의 고유벡터인지도 증명한다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, joint-register, vector-operator-correspondence, complex-adjoint-map, complex-self-adjoint-map, kernel-and-range-of-complex-adjoint, eigenvalue-over-a-field, rank-nullity-over-a-field, orthogonality-in-complex-inner-product-space, complex-gram-schmidt-process, maximum-of-finite-set, square-root-exists]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 12, 12.1 Purifications, Schmidt decompositions, pp.352–356"
    checked: original
    note: "출처는 분해를 확률의 제곱근과 두 정규직교 집합으로 쓰고, 한쪽 부분대각합의 스펙트럼 분해에서 시작해 증명한다. 이 항목은 부분대각합 대신 벡터가 정하는 작용소 Ψ 로 같은 길을 간다. 두 부분대각합의 자리에 ΨΨ^* 와 Ψ^TΨ̄ 가 온다. 계수가 순서만 빼고 정해진다는 것은 p.353 에, 한쪽 고유벡터를 고르면 다른 쪽이 정해진다는 것, 두 쪽의 0 아닌 고윳값이 같다는 것은 p.356 에 있다. 한쪽의 고유벡터를 골라 다른 쪽의 벡터를 얻는 출처의 단계가 (4)에 해당한다. p.353 은 계수가 정해진다는 것을 증명 없이 적고, 이 항목의 (2)는 ΨΨ^* 의 고유공간의 차원을 세어 증명한다."
  - ref: de-wolf-quantum-computing
    loc: "18.3절 Reduced density matrices and the Schmidt decomposition, pp.158–159, 식 (18.1); 18장 연습문제 3, p.161"
    checked: original
    note: "출처는 두 부분으로 된 모든 순수 상태에 분해가 있다고 적고, 한쪽의 국소 밀도행렬의 스펙트럼 분해에서 시작해 보인다(pp.158–159). 계수와 그 개수가 하나로 정해진다는 것은 p.158 에 적혀 있다. p.158 은 계수가 겹칠 때 분해가 하나가 아닌 예를 든다. 이 항목의 반례 '계수가 겹치면 벡터 열이 하나로 정해지지 않음'은 같은 발상을 복소수 성분의 기저로 보인 것이다. 연습문제 3 은 차원이 2 와 3 인 두 쪽의 상태에서 분해를 구하게 한다. 예시 '두 큐비트에서 계산하기'와 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 작용소와 그 성분, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 벡터의 텐서곱 $u \otimes v$와 맞바꿈 사상 $U_\sigma$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. 값마다의 켤레 $\overline{v}$, 작용소의 켤레 $\overline{B}$와 전치 $B^T$, 벡터가 정하는 작용소 $\operatorname{Op}(\psi)$는 [[vector-operator-correspondence|벡터와 작용소의 대응]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 고윳값, 고유벡터, 고유공간은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 상 $\operatorname{Ran}$의 차원 $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]], 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

$X$, $Y$는 레지스터, $\psi \in \mathbb{C}^{X \times Y}$이고 $\Psi = \operatorname{Op}(\psi) \in L(\mathbb{C}^Y, \mathbb{C}^X)$라 하자. $\psi$는 상태벡터가 아니어도 되고 $0$이어도 된다.

**슈미트 분해.** $r \ge 0$인 정수 $r$, $\mathbb{C}^X$의 정규직교 열 $a_1, \dots, a_r$, $\mathbb{C}^Y$의 정규직교 열 $b_1, \dots, b_r$, 실수 $s_1 \ge \cdots \ge s_r > 0$이 있어
$$
\psi = \sum_{k=1}^{r} s_k\, a_k \otimes b_k
$$
일 때, 이것들을 함께 $\psi$의 **슈미트 분해**(Schmidt decomposition)라 한다. $r = 0$이면 세 열은 비어 있고 오른쪽은 $0$이다.

다음이 성립한다.

1. (존재) $\psi$는 슈미트 분해를 갖는다.
2. (계수의 열은 하나이다) $r$, $(a_k)$, $(b_k)$, $(s_k)$가 $\psi$의 슈미트 분해이면
   $$
   \begin{aligned}
   \Psi &= \sum_{k=1}^{r} s_k\, a_k(\overline{b_k})^*, \\
   \Psi\Psi^* &= \sum_{k=1}^{r} s_k^2\, a_ka_k^*
   \end{aligned}
   $$
   이다. $r = \operatorname{rank} \Psi$이고, 따라서 $r \le |X|$이고 $r \le |Y|$이다. 실수 $\mu > 0$마다 $s_k^2 = \mu$인 $k$의 개수는 $\dim_{\mathbb{C}} \operatorname{Ker}(\Psi\Psi^* - \mu\mathsf{I})$이다. 그러므로 $r$과 열 $s_1, \dots, s_r$은 $\psi$로 정해진다. 이 $s_1, \dots, s_r$을 $\psi$의 **슈미트 계수**(Schmidt coefficients)라 한다.
3. (노름) $s_1, \dots, s_r$이 $\psi$의 슈미트 계수이면 $\lVert \psi \rVert^2 = \sum_{k=1}^{r} s_k^2$이다. 따라서 $\psi$가 상태벡터인 것은 정확히 $\sum_{k=1}^{r} s_k^2 = 1$일 때이다.
4. (한쪽의 고유벡터에서 시작하기) $r = \operatorname{rank} \Psi$이고, $a_1, \dots, a_r$이 $\mathbb{C}^X$의 정규직교 열이며, 실수 $\lambda_1 \ge \cdots \ge \lambda_r > 0$이 있어 모든 $k$에서 $\Psi\Psi^*a_k = \lambda_ka_k$라 하자.
   $$
   b_k = \lambda_k^{-1/2}\;\overline{\Psi^*a_k}
   $$
   로 두면 $(a_k)$, $(b_k)$, $(\sqrt{\lambda_k})$는 $\psi$의 슈미트 분해이다. 첫째 열이 이 $a_1, \dots, a_r$인 $\psi$의 슈미트 분해는 이것 하나이다. 거꾸로 $\psi$의 모든 슈미트 분해에서 $a_1, \dots, a_r$은 $\lambda_k = s_k^2$으로 위의 조건을 만족한다.
5. (반대쪽) $\Psi^T\overline{\Psi} \in L(\mathbb{C}^Y, \mathbb{C}^Y)$의 $(y', y)$ 성분은 $\sum_{x \in X} \psi(x, y')\,\overline{\psi(x, y)}$이다. $(a_k)$, $(b_k)$, $(s_k)$가 $\psi$의 슈미트 분해이면 $(b_k)$, $(a_k)$, $(s_k)$는 $U_\sigma\psi \in \mathbb{C}^{Y \times X}$의 슈미트 분해이고
   $$
   \begin{aligned}
   \Psi^T\overline{\Psi} &= \sum_{k=1}^{r} s_k^2\, b_kb_k^*, \\
   a_k &= s_k^{-1}\,\Psi\,\overline{b_k}
   \end{aligned}
   $$
   이다. 특히 $b_k$는 $\Psi^T\overline{\Psi}$의 고윳값 $s_k^2$에 속하는 고유벡터이고, $\Psi\Psi^*$와 $\Psi^T\overline{\Psi}$는 양의 고윳값이 같으며 그 고유공간의 차원도 같다. $b_1, \dots, b_r$이 $\Psi^T\overline{\Psi}$의 고윳값 $\lambda_1 \ge \cdots \ge \lambda_r > 0$에 차례로 속하는 고유벡터로 된 정규직교 열이고 $r = \operatorname{rank} \Psi$이면, $a_k = \lambda_k^{-1/2}\,\Psi\,\overline{b_k}$로 두어 $\psi$의 슈미트 분해를 얻는다.
:::

:::english
Registers, the state space $\mathbb{C}^X$, operators and their entries, and $\mathsf{I}$ are as in the item on registers and state spaces; $uv^*$ is the operator determined by two vectors, state vectors are as in the item on state vectors and global phase, and the tensor product $u \otimes v$ of vectors and the swap operator $U_\sigma$ are those of the item on joint registers. The entrywise conjugate $\overline{v}$ of a vector, the conjugate $\overline{B}$ and transpose $B^T$ of an operator, and the operator $\operatorname{Op}(\psi)$ determined by a vector are those of the correspondence between vectors and operators. The adjoint $T^*$, eigenvalues, eigenvectors and eigenspaces, the dimension $\operatorname{rank}$ of the range $\operatorname{Ran}$, orthonormal lists and square roots have their usual meanings.

Let $X$ and $Y$ be registers, let $\psi \in \mathbb{C}^{X \times Y}$ and put $\Psi = \operatorname{Op}(\psi) \in L(\mathbb{C}^Y, \mathbb{C}^X)$. The vector $\psi$ need not be a state vector and may be $0$.

**Schmidt decomposition.** Suppose there are an integer $r \ge 0$, an orthonormal list $a_1, \dots, a_r$ in $\mathbb{C}^X$, an orthonormal list $b_1, \dots, b_r$ in $\mathbb{C}^Y$ and real numbers $s_1 \ge \cdots \ge s_r > 0$ with
$$
\psi = \sum_{k=1}^{r} s_k\, a_k \otimes b_k .
$$
These data together are called a **Schmidt decomposition** of $\psi$. If $r = 0$, the three lists are empty and the right-hand side is $0$.

The following hold.

1. (Existence) $\psi$ has a Schmidt decomposition.
2. (The list of coefficients is unique) If $r$, $(a_k)$, $(b_k)$, $(s_k)$ is a Schmidt decomposition of $\psi$, then
   $$
   \begin{aligned}
   \Psi &= \sum_{k=1}^{r} s_k\, a_k(\overline{b_k})^*, \\
   \Psi\Psi^* &= \sum_{k=1}^{r} s_k^2\, a_ka_k^* .
   \end{aligned}
   $$
   We have $r = \operatorname{rank} \Psi$, hence $r \le |X|$ and $r \le |Y|$. For every real $\mu > 0$, the number of $k$ with $s_k^2 = \mu$ is $\dim_{\mathbb{C}} \operatorname{Ker}(\Psi\Psi^* - \mu\mathsf{I})$. Therefore $r$ and the list $s_1, \dots, s_r$ are determined by $\psi$. The numbers $s_1, \dots, s_r$ are called the **Schmidt coefficients** of $\psi$.
3. (Norm) If $s_1, \dots, s_r$ are the Schmidt coefficients of $\psi$, then $\lVert \psi \rVert^2 = \sum_{k=1}^{r} s_k^2$. Hence $\psi$ is a state vector exactly when $\sum_{k=1}^{r} s_k^2 = 1$.
4. (Starting from eigenvectors on one side) Let $r = \operatorname{rank} \Psi$, let $a_1, \dots, a_r$ be an orthonormal list in $\mathbb{C}^X$, and let $\lambda_1 \ge \cdots \ge \lambda_r > 0$ be real numbers with $\Psi\Psi^*a_k = \lambda_ka_k$ for all $k$. Put
   $$
   b_k = \lambda_k^{-1/2}\;\overline{\Psi^*a_k} .
   $$
   Then $(a_k)$, $(b_k)$, $(\sqrt{\lambda_k})$ is a Schmidt decomposition of $\psi$. It is the only Schmidt decomposition of $\psi$ whose first list is this $a_1, \dots, a_r$. Conversely, in every Schmidt decomposition of $\psi$ the list $a_1, \dots, a_r$ satisfies the condition above with $\lambda_k = s_k^2$.
5. (The other side) The $(y', y)$ entry of $\Psi^T\overline{\Psi} \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ is $\sum_{x \in X} \psi(x, y')\,\overline{\psi(x, y)}$. If $(a_k)$, $(b_k)$, $(s_k)$ is a Schmidt decomposition of $\psi$, then $(b_k)$, $(a_k)$, $(s_k)$ is a Schmidt decomposition of $U_\sigma\psi \in \mathbb{C}^{Y \times X}$, and
   $$
   \begin{aligned}
   \Psi^T\overline{\Psi} &= \sum_{k=1}^{r} s_k^2\, b_kb_k^*, \\
   a_k &= s_k^{-1}\,\Psi\,\overline{b_k} .
   \end{aligned}
   $$
   In particular $b_k$ is an eigenvector of $\Psi^T\overline{\Psi}$ for the eigenvalue $s_k^2$, and $\Psi\Psi^*$ and $\Psi^T\overline{\Psi}$ have the same positive eigenvalues, with eigenspaces of the same dimensions. If $b_1, \dots, b_r$ is an orthonormal list of eigenvectors of $\Psi^T\overline{\Psi}$ for the eigenvalues $\lambda_1 \ge \cdots \ge \lambda_r > 0$ in this order and $r = \operatorname{rank} \Psi$, then putting $a_k = \lambda_k^{-1/2}\,\Psi\,\overline{b_k}$ gives a Schmidt decomposition of $\psi$.
:::

## 직관

$\psi$를 기준 기저로 적으면 $|X|\,|Y|$개의 항이 나옵니다. 두 쪽의 정규직교 기저를 $\psi$에 맞추어 고르면 항을 $\min\{|X|, |Y|\}$개 이하로 줄일 수 있고, 그때 첫째 기저의 $k$번째 벡터는 둘째 기저의 $k$번째 벡터하고만 짝이 됩니다. 표 $\psi(x, y)$를 두 기저로 다시 적어 대각성분만 남긴 셈입니다.

어느 기저를 골라야 하는지는 작용소 $\Psi$가 알려 줍니다. 아무 정규직교 기저 $(a_k)$로도 $\psi = \sum_k a_k \otimes w_k$라 쓸 수 있고, 이때 $w_k$는 $\Psi^*a_k$의 켤레입니다. $w_k$들이 서로 직교하려면 $\langle \Psi\Psi^*a_k, a_l \rangle = 0$이면 되므로, $\Psi\Psi^*$의 고유벡터를 고르면 됩니다. 남은 $w_k$의 길이가 계수 $s_k$입니다.

켤레가 붙는 자리는 조심해야 합니다. $\Psi$의 분해에 나오는 것은 $b_k$가 아니라 $\overline{b_k}$이고, $\Psi^*\Psi$의 고유벡터가 되는 것도 $\overline{b_k}$입니다. $b_k$ 자신은 $\Psi^T\overline{\Psi}$의 고유벡터입니다.

## 증명

:::idea
$\Psi\Psi^*$의 양의 고윳값에 속하는 정규직교 고유벡터 $a_k$를 잡는다. 이 열은 $\operatorname{Ran} \Psi$의 정규직교 기저이므로 $\Psi = \sum_k a_k(\Psi^*a_k)^*$이고, $\Psi^*a_k$의 켤레를 정규화한 것이 $b_k$이다. 거꾸로 아무 슈미트 분해에서나 $\Psi\Psi^* = \sum_k s_k^2a_ka_k^*$이므로 계수는 고유공간의 차원으로 읽힌다.
:::

:::hint
$\Psi^*a_k$끼리의 내적을 $\Psi\Psi^*$로 적어 보라.
:::

:::hint
$\Psi\Psi^*$와 $\Psi$는 $\operatorname{rank}$가 같다. 그러면 양의 고윳값에 속하는 고유벡터만으로 $\operatorname{Ran} \Psi$를 채울 수 있다.
:::

:::hint
반대쪽은 새로 증명할 것이 없다. 맞바꿈 사상을 쓴 $U_\sigma\psi$에 앞의 결과를 쓰라.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 합친 레지스터와 텐서곱을 **J**, 벡터와 작용소의 대응을 **C** 로 줄여 쓴다. C 의 (1)의 (i)에 의해 $\langle \overline{v}, \overline{w} \rangle = \overline{\langle v, w \rangle}$이므로, 정규직교 열의 값마다의 켤레도 정규직교 열이다. C 의 (2)의 (iii)에 의해 $\operatorname{Op}(a \otimes b) = a(\overline{b})^*$이다.

**(4)의 앞부분.** $\lambda_k > 0$이므로 $b_k$가 정해지고 $\overline{b_k} = \lambda_k^{-1/2}\Psi^*a_k$이다. 수반사상의 정의에 의해
$$
\begin{aligned}
\langle \overline{b_k}, \overline{b_l} \rangle &= (\lambda_k\lambda_l)^{-1/2}\langle \Psi^*a_k, \Psi^*a_l \rangle \\
&= (\lambda_k\lambda_l)^{-1/2}\langle \Psi\Psi^*a_k, a_l \rangle \\
&= (\lambda_k\lambda_l)^{-1/2}\lambda_k\langle a_k, a_l \rangle
\end{aligned}
$$
이다. 이 값은 $k = l$이면 $1$이고 $k \ne l$이면 $0$이므로 $\overline{b_1}, \dots, \overline{b_r}$은 정규직교 열이고, $b_1, \dots, b_r$도 그렇다.

$a_k = \lambda_k^{-1}\Psi(\Psi^*a_k) \in \operatorname{Ran} \Psi$이다. $\dim_{\mathbb{C}} \operatorname{Ran} \Psi = r$이므로 길이 $r$인 정규직교 열 $a_1, \dots, a_r$은 $\operatorname{Ran} \Psi$의 정규직교 기저이다([[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (7)을 $\operatorname{Ran} \Psi$에서 쓰면 이 열로 시작하는 정규직교 기저가 있고, 그 길이는 $r$이다). 따라서 $v \in \mathbb{C}^Y$이면
$$
\begin{aligned}
\Psi v &= \sum_{k=1}^{r} \langle \Psi v, a_k \rangle\, a_k \\
&= \sum_{k=1}^{r} \langle v, \Psi^*a_k \rangle\, a_k
\end{aligned}
$$
이다. 곧 $\Psi = \sum_{k=1}^{r} a_k(\Psi^*a_k)^* = \sum_{k=1}^{r} \sqrt{\lambda_k}\, a_k(\overline{b_k})^*$이다. 오른쪽은 $\sum_{k=1}^{r} \sqrt{\lambda_k}\, a_k \otimes b_k$의 작용소이고, C 의 (2)의 (i)에 의해 작용소가 같은 두 벡터는 같다. $\sqrt{\lambda_1} \ge \cdots \ge \sqrt{\lambda_r} > 0$은 제곱근의 존재의 (1), (2)에서 나온다. $r = 0$이면 $\Psi = o$, $\psi = 0$이고 주장은 비어 있는 열에 관한 것이다.

**(1)** (4)의 앞부분에 의해 조건을 만족하는 열 $a_1, \dots, a_r$이 있음을 보이면 된다. $\Psi\Psi^*$는 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (7)에 의해 자기수반이므로, O 의 (6)에 의해 $\mathbb{C}^X$의 정규직교 기저 족 $(c_j)_{j \in J}$와 실수 $\mu_j$로 $\Psi\Psi^* = \sum_{j \in J} \mu_j\, c_jc_j^*$이고 $\Psi\Psi^*c_j = \mu_jc_j$이다. $\mu_j = \langle \Psi\Psi^*c_j, c_j \rangle = \lVert \Psi^*c_j \rVert^2 \ge 0$이다. $J_+ = \{j \in J : \mu_j > 0\}$이라 하자. $\operatorname{Ran}(\Psi\Psi^*)$의 원소는 모두 $c_j$($j \in J_+$)의 일차결합이고, $j \in J_+$이면 $c_j = \mu_j^{-1}\Psi\Psi^*c_j$는 $\operatorname{Ran}(\Psi\Psi^*)$에 속한다. 그러므로 $(c_j)_{j \in J_+}$는 $\operatorname{Ran}(\Psi\Psi^*)$의 정규직교 기저 족이고, R 의 (1)의 (iii)과 [[kernel-and-range-of-complex-adjoint|복소 수반사상의 핵과 상]]의 (7)에 의해
$$
\begin{aligned}
|J_+| &= \operatorname{rank}(\Psi\Psi^*) \\
&= \operatorname{rank} \Psi = r
\end{aligned}
$$
이다. $J_+$의 나열 $h$ 가운데 $\mu_{h(1)} \ge \cdots \ge \mu_{h(r)}$인 것이 있다. 이것은 원소의 개수에 대한 귀납법으로 보인다. $J_+$가 공집합이면 할 일이 없다. 공집합이 아니면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 수의 집합 $\{\mu_j : j \in J_+\}$에 최댓값이 있으므로 그 값을 갖는 $j_0$을 첫째에 놓고, 원소가 하나 적은 $J_+ - \{j_0\}$을 귀납 가정으로 뒤에 늘어놓는다. $a_k = c_{h(k)}$, $\lambda_k = \mu_{h(k)}$가 (4)의 조건을 만족한다.

**(2)** 첫 식은 $\operatorname{Op}$가 선형이고 $\operatorname{Op}(a_k \otimes b_k) = a_k(\overline{b_k})^*$라는 데서 나온다. O 의 (1), (2)에 의해 $\Psi^* = \sum_{l=1}^{r} s_l\,\overline{b_l}\,a_l^*$이고
$$
\begin{aligned}
\Psi\Psi^* &= \sum_{k=1}^{r}\sum_{l=1}^{r} s_ks_l\,\langle \overline{b_l}, \overline{b_k} \rangle\, a_ka_l^* \\
&= \sum_{k=1}^{r} s_k^2\, a_ka_k^*
\end{aligned}
$$
이다. 첫 식에 의해 $\Psi$의 값은 모두 $a_1, \dots, a_r$의 일차결합이고, $\Psi\,\overline{b_k} = s_ka_k$이고 $s_k \ne 0$이므로 $a_k \in \operatorname{Ran} \Psi$이다. 따라서 $a_1, \dots, a_r$은 $\operatorname{Ran} \Psi$의 정규직교 기저이고 $r = \operatorname{rank} \Psi$이다. $\mathbb{C}^X$와 $\mathbb{C}^Y$에 길이 $r$인 정규직교 열이 있으므로 R 의 (1)의 (iii)에 의해 $r \le |X|$, $r \le |Y|$이다.

$\mu > 0$이고 $K_\mu = \{k : s_k^2 = \mu\}$라 하자. $k \in K_\mu$이면 $\Psi\Psi^*a_k = s_k^2a_k = \mu a_k$이다. 거꾸로 $\Psi\Psi^*v = \mu v$이면
$$
v = \mu^{-1}\sum_{k=1}^{r} s_k^2\,\langle v, a_k \rangle\, a_k
$$
이다. 양쪽을 $a_k$와 내적하면 $\mu\langle v, a_k \rangle = s_k^2\langle v, a_k \rangle$이므로 $k \notin K_\mu$이면 $\langle v, a_k \rangle = 0$이고, $v$는 $a_k$($k \in K_\mu$)의 일차결합이다. 그러므로 $(a_k)_{k \in K_\mu}$는 $\operatorname{Ker}(\Psi\Psi^* - \mu\mathsf{I})$의 정규직교 기저 족이고, R 의 (1)의 (iii)에 의해 $|K_\mu|$는 이 공간의 차원이다.

$s_1', \dots, s_{r'}'$도 $\psi$의 슈미트 분해의 계수의 열이라 하자. $r' = \operatorname{rank} \Psi = r$이다. 두 열이 다르다고 하면 $s_k \ne s_k'$인 $k$가 있고, 두 열의 역할이 같으므로 $s_k > s_k'$이라 해도 된다. $t = s_k$라 하자. $s_j \ge t$인 $j$는 $1, \dots, k$를 포함하므로 $k$개 이상이다. $j \ge k$이면 $s_j' \le s_k' < t$이므로 $s_j' \ge t$인 $j$는 $k - 1$개 이하이다. 한편 앞 문단에 의해 $\mu > 0$마다 $s_j^2 = \mu$인 $j$의 개수와 $(s_j')^2 = \mu$인 $j$의 개수는 같다. 두 열에 나오는 수의 제곱 가운데 $t^2$ 이상인 것들에 대하여 이 개수를 더하면 $s_j \ge t$인 $j$의 개수와 $s_j' \ge t$인 $j$의 개수가 같다. 이것은 모순이다.

**(3)** J 의 (1)의 (iii)에 의해 $\langle a_k \otimes b_k, a_l \otimes b_l \rangle = \langle a_k, a_l \rangle\langle b_k, b_l \rangle$은 $k = l$이면 $1$이고 $k \ne l$이면 $0$이다. 따라서 $\langle \psi, \psi \rangle = \sum_{k=1}^{r} s_k^2$이다. 노름은 $0$ 이상이므로 노름이 $1$인 것과 그 제곱이 $1$인 것은 같다.

**(4)의 나머지.** $(a_k)$, $(b_k')$, $(s_k)$가 $\psi$의 슈미트 분해라 하자. (2)의 둘째 식에 의해 $\Psi\Psi^*a_k = s_k^2a_k$이고 $r = \operatorname{rank} \Psi$이므로 마지막 문장이 나온다. $a_1, \dots, a_r$이 처음에 준 열이면 $\lambda_ka_k = s_k^2a_k$이고 $a_k \ne 0$이므로 $s_k = \sqrt{\lambda_k}$이다. (2)의 첫 식의 수반을 취하면 $\Psi^*a_k = \sum_{l=1}^{r} s_l\langle a_k, a_l \rangle\,\overline{b_l'} = s_k\overline{b_k'}$이므로 $b_k' = s_k^{-1}\,\overline{\Psi^*a_k} = b_k$이다.

**(5)** $\Phi = \operatorname{Op}(U_\sigma\psi)$라 하면 C 의 (3)에 의해 $\Phi = \Psi^T$이다. C 의 (1)의 (iv)에 의해 $\Phi^* = \overline{\Phi^T} = \overline{\Psi}$이므로 $\Phi\Phi^* = \Psi^T\overline{\Psi}$이고, 그 $(y', y)$ 성분은 R 의 (2)의 (iii)에 의해 $\sum_{x \in X} \psi(x, y')\,\overline{\psi(x, y)}$이다. J 의 (6)의 (i)에 의해 $U_\sigma\psi = \sum_{k=1}^{r} s_k\, b_k \otimes a_k$이고 이것은 슈미트 분해이다. 여기에 (2)를 쓰면 $\Psi^T\overline{\Psi}$의 식을 얻고, 양의 고윳값 $\mu$의 고유공간의 차원은 $\Psi\Psi^*$에서와 같이 $s_k^2 = \mu$인 $k$의 개수이다. (2)의 첫 식에서 $\Psi\,\overline{b_k} = s_ka_k$이다.

마지막 문장은 (4)를 $U_\sigma\psi$에 쓴 것이다. (2)에 의해 $\operatorname{rank} \Phi$는 $U_\sigma\psi$의 슈미트 계수의 개수 $r = \operatorname{rank} \Psi$이고, C 의 (1)의 (ii)에 의해 $\overline{\Phi^*b_k} = \overline{\overline{\Psi}\,b_k} = \Psi\,\overline{b_k}$이다. (4)가 주는 분해 $U_\sigma\psi = \sum_{k=1}^{r} \sqrt{\lambda_k}\, b_k \otimes a_k$의 두 자리를 다시 맞바꾸면 $\psi = \sum_{k=1}^{r} \sqrt{\lambda_k}\, a_k \otimes b_k$이다.
:::

## 예시와 반례

:::example[두 큐비트에서 계산하기]
$\psi = \tfrac{1}{\sqrt{13}}(e_{00} + 2ie_{01} + 2e_{10} - 2ie_{11})$이라 합시다. $\Psi$와 $\Psi\Psi^*$의 행렬은
$$
\begin{aligned}
\Psi &: \frac{1}{\sqrt{13}}\begin{pmatrix} 1 & 2i \\ 2 & -2i \end{pmatrix}, \\
\Psi\Psi^* &: \frac{1}{13}\begin{pmatrix} 5 & -2 \\ -2 & 8 \end{pmatrix}
\end{aligned}
$$
입니다. $\Psi\Psi^*$의 고윳값은 $\tfrac{9}{13}$, $\tfrac{4}{13}$이고, 고유벡터로 $a_1 = \tfrac{1}{\sqrt{5}}(e_0 - 2e_1)$, $a_2 = \tfrac{1}{\sqrt{5}}(2e_0 + e_1)$을 잡을 수 있습니다. (4)의 식으로 계산하면 $b_1 = \tfrac{1}{\sqrt{5}}(-e_0 + 2ie_1)$, $b_2 = \tfrac{1}{\sqrt{5}}(2e_0 + ie_1)$이고
$$
\psi = \tfrac{3}{\sqrt{13}}\, a_1 \otimes b_1 + \tfrac{2}{\sqrt{13}}\, a_2 \otimes b_2
$$
입니다. 네 항이 두 항으로 줄었고, 계수의 제곱의 합은 $1$입니다.
:::

:::example[텐서곱의 슈미트 분해]
$u \in \mathbb{C}^X$와 $v \in \mathbb{C}^Y$가 모두 $0$이 아니면 $u \otimes v$의 슈미트 분해로
$$
\lVert u \rVert\,\lVert v \rVert\, \bigl(\lVert u \rVert^{-1}u\bigr) \otimes \bigl(\lVert v \rVert^{-1}v\bigr)
$$
를 잡을 수 있습니다. 슈미트 계수는 $\lVert u \rVert\,\lVert v \rVert$ 하나입니다.
:::

:::counterexample[계수가 겹치면 벡터 열이 하나로 정해지지 않음]
$\omega = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$은 이미 슈미트 분해로 적혀 있고 계수는 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$입니다. $c_0 = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$, $c_1 = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$로 두면 벡터와 작용소의 대응의 (4)의 (iii)에 의해
$$
\omega = \tfrac{1}{\sqrt{2}}\, c_0 \otimes \overline{c_0} + \tfrac{1}{\sqrt{2}}\, c_1 \otimes \overline{c_1}
$$
이기도 합니다. $\Psi\Psi^* = \tfrac{1}{2}\mathsf{I}$이므로 (4)에 의해 $\mathbb{C}^{\mathbb{Z}_2}$의 어느 정규직교 기저에서 시작해도 됩니다. 계수가 모두 달라도 벡터는 하나로 정해지지 않습니다. $|c| = 1$이면 $a_k$를 $ca_k$로, $b_k$를 $\overline{c}\,b_k$로 함께 바꾸어도 되기 때문입니다.
:::

:::counterexample[둘째 쪽 벡터는 켤레를 빠뜨린 작용소의 고유벡터가 아닐 수 있음]
첫 예의 $\psi$에서 $\Psi^*\Psi$와 $\Psi^T\overline{\Psi}$의 행렬은 차례로
$$
\frac{1}{13}\begin{pmatrix} 5 & -2i \\ 2i & 8 \end{pmatrix}, \quad
\frac{1}{13}\begin{pmatrix} 5 & 2i \\ -2i & 8 \end{pmatrix}
$$
입니다. $\Psi^T\overline{\Psi}\,b_1 = \tfrac{9}{13}b_1$이지만 $\Psi^*\Psi\,b_1 = \tfrac{1}{13\sqrt{5}}(-e_0 + 14ie_1)$은 $b_1$의 상수배가 아닙니다. $\Psi^*\Psi$의 고유벡터는 $\overline{b_1}$입니다.
:::

## 확인 질문

:::check[자리가 3개인 레지스터와 5개인 레지스터를 합친 벡터의 슈미트 계수는 몇 개까지 될 수 있을까요?]
(2)에 의해 $3$개 이하입니다. $X = \{1, 2, 3\}$, $Y = \{1, 2, 3, 4, 5\}$일 때 $e_{(1,1)} + e_{(2,2)} + e_{(3,3)}$의 슈미트 계수는 $1, 1, 1$이므로 $3$개인 벡터가 있습니다.
:::

:::check[두 작용소 $\Psi\Psi^*$와 $\Psi^T\overline{\Psi}$는 $0$의 고유공간의 차원도 같을까요?]
$|X| = |Y|$일 때만 같습니다. 두 작용소는 (2)와 (5)에 의해 상의 차원이 모두 $r$이므로, 핵의 차원은 차례로 $|X| - r$과 $|Y| - r$입니다. (여기서 핵이 $\{0\}$이면 $0$은 고윳값이 아니고 차원을 $0$으로 봅니다.)
:::
