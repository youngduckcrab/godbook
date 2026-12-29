---
title: 곱 상태벡터와 얽힌 상태벡터
title_en: Product and Entangled State Vectors
aliases: [entangled state, entanglement, 얽힘, 얽힌 상태, 곱 상태, product state, separable pure state, product state vector]
kind: definition
field: quantum-theory
msc: ["81P40", "81P42", "15A69"]
level: undergrad
summary: "합친 레지스터의 상태벡터를 두 상태벡터의 텐서곱인 것과 그렇지 않은 것으로 나눈다. 이 구분을 슈미트 계수의 개수와 성분 네 개씩의 식으로 판정하고, 곱인 경우 두 인자가 전역 위상만 빼고 정해진다는 것과, 레지스터마다 따로 쓴 유니터리 사상으로 옮길 수 있는 조건을 증명한다."
requires: [quantum-register, quantum-state-vector, joint-register, vector-operator-correspondence, schmidt-decomposition, unitary-map, rank-nullity-over-a-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, Tensor products of quantum state vectors, p.45; Entangled states, pp.46–47; Lesson 12, 12.1 Purifications, Unitary equivalence of purifications, pp.356–358"
    checked: original
    note: "출처는 p.45 에서 텐서곱으로 쓰인 상태를 곱 상태라 하고, p.46 에서 곱이 아닌 상태를 얽힌 상태라 한다. pp.356–358 은 한쪽의 부분대각합이 같은 두 상태를 슈미트 분해로 견주어 다른 쪽의 유니터리 사상으로 옮긴다. (3)의 (ii)는 같은 방법을 양쪽 유니터리 사상에 쓴 것이다. p.46 은 (|00⟩ + |11⟩)/√2 가 곱이 아님을 성분의 곱을 견주어 보인다. (1)의 (마)는 성분의 곱으로 판정하는 이 발상을 모든 상태벡터에 쓴 것이다. p.47 은 항이 넷인 곱 상태를 두 인자로 나누어 보인다. 반례 '항이 여럿이라고 얽힌 것은 아님'과 같은 발상이다."
  - ref: de-wolf-quantum-computing
    loc: "1.3절 Qubits and quantum memory, p.8; 1장 연습문제 8, p.11; 18.4절, p.160; 18장 연습문제 2, 4, p.161"
    checked: original
    note: "p.8 은 두 부분으로 된 상태가 텐서곱으로 쓰이지 않을 때 얽혔다고 정한다. 18장 연습문제 2 의 (c)는 얽힌 것과 슈미트 계수의 개수가 1 보다 큰 것이 같음을 보이라고 한다. (1)의 (다)에 해당한다. (a)는 네 항의 계수가 모두 같은 두 큐비트의 상태에서 그 개수를 묻는다. 반례 '항이 여럿이라고 얽힌 것은 아님'과 같은 발상이다. 1장 연습문제 8 은 EPR 쌍이 얽혀 있음을 보이라고 한다. p.160 은 한쪽의 국소 밀도행렬이 같은 두 상태를 슈미트 분해로 견주어 다른 쪽의 유니터리 사상으로 옮긴다. 18장 연습문제 4 도 한쪽의 밀도행렬이 같은 순수 상태들을 다룬다. (3)의 (ii)와 이어진다."
  - ref: lomonaco-rosetta-stone
    loc: "7.3절, p.34; 7.4절 Definition of quantum entanglement, p.35"
    checked: original
    note: "7.4절은 n 개의 시스템을 합친 상태가 각 시스템의 상태의 텐서곱으로 쓰이지 않을 때 얽혔다고 정한다. 이 항목은 둘로 나눈 경우를 다룬다. 7.3절은 텐서곱인 두 큐비트의 상태에 CNOT 을 써서 얽힌 상태를 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 합친 레지스터, $\otimes$, 맞바꿈 사상 $U_\sigma$, 여러 레지스터의 묶음은 [[joint-register|합친 레지스터와 텐서곱]], $\operatorname{Op}(\psi)$는 [[vector-operator-correspondence|벡터와 작용소의 대응]], 슈미트 분해와 슈미트 계수는 [[schmidt-decomposition|슈미트 분해]]의 것이다. 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다. $X$, $Y$, $X'$, $Y'$은 레지스터이다.

**곱과 얽힘.** $\psi$가 $X \times Y$의 상태벡터라 하자. $X$의 상태벡터 $u$와 $Y$의 상태벡터 $v$가 있어 $\psi = u \otimes v$이면 $\psi$를 $X$와 $Y$ 사이의 **곱 상태벡터**(product state vector)라 한다. $\psi$가 곱 상태벡터가 아니면 $\psi$는 $X$와 $Y$ 사이에서 **얽혔다**고 하고, $\psi$를 **얽힌 상태벡터**(entangled state vector)라 한다.

이 말은 합친 레지스터를 어느 둘로 나누는지에 달려 있다. 레지스터가 셋 이상이면 나누는 방법을 밝혀 말한다. 예컨대 $X_1 \times X_2 \times X_3$의 상태벡터는 $X_1 \times (X_2 \times X_3)$의 것으로도 $(X_1 \times X_2) \times X_3$의 것으로도 볼 수 있다.

다음이 성립한다.

1. (판정) $X \times Y$의 상태벡터 $\psi$에 대하여 다음 다섯은 서로 같다.
   - (가) $\psi$는 곱 상태벡터이다.
   - (나) $\psi = u \otimes v$인 $u \in \mathbb{C}^X$와 $v \in \mathbb{C}^Y$가 있다.
   - (다) $\psi$의 슈미트 계수는 하나이다. 이때 그 값은 $1$이다.
   - (라) $\operatorname{rank} \operatorname{Op}(\psi) = 1$이다.
   - (마) 모든 $x, x' \in X$와 $y, y' \in Y$에서 $\psi(x, y)\,\psi(x', y') = \psi(x, y')\,\psi(x', y)$이다.
2. (인자는 전역 위상만 빼고 정해진다) $u, u'$이 $X$의, $v, v'$이 $Y$의 상태벡터라 하자. $u \otimes v = u' \otimes v'$인 것은 정확히 $|c| = 1$인 복소수 $c$가 있어 $u' = cu$이고 $v' = \overline{c}\,v$일 때이다.
3. (레지스터마다 쓴 유니터리 사상) $\psi$가 $X \times Y$의, $\varphi$가 $X' \times Y'$의 상태벡터라 하자.
   - (i) $U \in L(\mathbb{C}^X, \mathbb{C}^{X'})$과 $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 유니터리 사상이면 $(U \otimes V)\psi$는 $X' \times Y'$의 상태벡터이고 $\psi$와 슈미트 계수의 열이 같다. 따라서 $\psi$가 얽힌 것은 정확히 $(U \otimes V)\psi$가 얽힌 것일 때이다.
   - (ii) $|X| = |X'|$이고 $|Y| = |Y'|$이라 하자. $\varphi = (U \otimes V)\psi$인 유니터리 사상 $U \in L(\mathbb{C}^X, \mathbb{C}^{X'})$과 $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 있는 것은 정확히 $\psi$와 $\varphi$의 슈미트 계수의 열이 같을 때이다.
   - (iii) $\psi$가 $X$와 $Y$ 사이에서 얽힌 것은 정확히 $U_\sigma\psi$가 $Y$와 $X$ 사이에서 얽힌 것일 때이다.
4. (얽힌 상태벡터가 있는 경우) $X \times Y$에 얽힌 상태벡터가 있는 것은 정확히 $|X| \ge 2$이고 $|Y| \ge 2$일 때이다.
:::

:::english
Registers, state spaces and $\mathsf{I}$ are as in the item on registers and state spaces; state vectors and global phase are as in the item of that name; the joint register, $\otimes$, the swap operator $U_\sigma$ and groupings of several registers are those of the item on joint registers; $\operatorname{Op}(\psi)$ is the operator determined by $\psi$; Schmidt decompositions and Schmidt coefficients are as in the item on the Schmidt decomposition. Unitary maps and $\operatorname{rank}$ have their usual meanings. $X$, $Y$, $X'$, $Y'$ are registers.

**Product and entanglement.** Let $\psi$ be a state vector of $X \times Y$. If there are a state vector $u$ of $X$ and a state vector $v$ of $Y$ with $\psi = u \otimes v$, then $\psi$ is called a **product state vector** between $X$ and $Y$. If $\psi$ is not a product state vector, we say that $\psi$ is **entangled** between $X$ and $Y$ and call $\psi$ an **entangled state vector**.

This notion depends on how the joint register is divided into two. With three or more registers the division is stated. For example, a state vector of $X_1 \times X_2 \times X_3$ can be regarded as one of $X_1 \times (X_2 \times X_3)$ and also as one of $(X_1 \times X_2) \times X_3$.

The following hold.

1. (Criteria) For a state vector $\psi$ of $X \times Y$ the following five statements are equivalent.
   - (가) $\psi$ is a product state vector.
   - (나) There are $u \in \mathbb{C}^X$ and $v \in \mathbb{C}^Y$ with $\psi = u \otimes v$.
   - (다) $\psi$ has exactly one Schmidt coefficient. Its value is then $1$.
   - (라) $\operatorname{rank} \operatorname{Op}(\psi) = 1$.
   - (마) $\psi(x, y)\,\psi(x', y') = \psi(x, y')\,\psi(x', y)$ for all $x, x' \in X$ and $y, y' \in Y$.
2. (The factors are determined up to a global phase) Let $u, u'$ be state vectors of $X$ and $v, v'$ state vectors of $Y$. Then $u \otimes v = u' \otimes v'$ exactly when there is a complex number $c$ with $|c| = 1$, $u' = cu$ and $v' = \overline{c}\,v$.
3. (Unitary maps applied to each register) Let $\psi$ be a state vector of $X \times Y$ and $\varphi$ a state vector of $X' \times Y'$.
   - (i) If $U \in L(\mathbb{C}^X, \mathbb{C}^{X'})$ and $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ are unitary, then $(U \otimes V)\psi$ is a state vector of $X' \times Y'$ with the same list of Schmidt coefficients as $\psi$. Hence $\psi$ is entangled exactly when $(U \otimes V)\psi$ is.
   - (ii) Let $|X| = |X'|$ and $|Y| = |Y'|$. There are unitary maps $U \in L(\mathbb{C}^X, \mathbb{C}^{X'})$ and $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ with $\varphi = (U \otimes V)\psi$ exactly when $\psi$ and $\varphi$ have the same list of Schmidt coefficients.
   - (iii) $\psi$ is entangled between $X$ and $Y$ exactly when $U_\sigma\psi$ is entangled between $Y$ and $X$.
4. (When entangled state vectors exist) $X \times Y$ has an entangled state vector exactly when $|X| \ge 2$ and $|Y| \ge 2$.
:::

## 직관

$\psi(x, y)$를 $x$행 $y$열의 표로 보면, 곱 상태벡터는 모든 행이 한 벡터 $v$의 상수배인 표입니다. (1)의 (마)는 이것을 $2 \times 2$ 조각마다 확인하는 식입니다. 표에서 두 행과 두 열을 골라 만든 $2 \times 2$ 행렬의 행렬식이 모두 $0$이라는 뜻입니다.

곱 상태벡터이면 각 레지스터에 자기 상태벡터가 있고, (2)에 의해 그것은 전역 위상만 빼고 하나입니다. 얽힌 상태벡터에서는 합친 레지스터의 상태벡터는 있지만 그것을 두 레지스터의 상태벡터로 나누어 적을 수 없습니다. 슈미트 계수는 레지스터마다 따로 쓴 유니터리 사상으로는 바뀌지 않습니다. 그래서 곱 상태벡터에서 시작해 레지스터마다 따로 유니터리 사상을 쓰기만 하면 얽힌 상태벡터를 얻지 못합니다.

유한군의 표현론에 나오는 [[intertwining-map|얽힘 사상]]은 두 표현 사이의 선형사상을 이르는 이름이고, 이 항목의 얽힘과는 관계가 없습니다.

## 증명

:::idea
곱인 것과 슈미트 계수가 하나인 것이 같다는 데에 나머지를 맞춘다. (마)에서는 $0$이 아닌 성분 하나를 지나는 행과 열로 두 인자를 만든다. (3)은 유니터리 사상이 정규직교 열을 정규직교 열로 보낸다는 것과, 자리의 개수가 같으면 두 정규직교 열을 유니터리 사상으로 잇는다는 것에서 나온다.
:::

:::hint
$\psi(x_0, y_0) \ne 0$인 자리를 하나 잡고, 그 행과 그 열만으로 $\psi$ 전체를 적어 보라.
:::

:::hint
$u \otimes v = u' \otimes v'$의 양쪽을 $u' \otimes v'$과 내적하면 절댓값이 $1$ 이하인 두 수의 곱이 $1$이 된다.
:::

:::hint
$\psi = \sum_k s_k\, a_k \otimes b_k$에 $U \otimes V$를 쓰면 무엇이 남는가?
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 합친 레지스터와 텐서곱을 **J**, 벡터와 작용소의 대응을 **C**, 슈미트 분해를 **D** 로 줄여 쓴다.

**(1)** (가)이면 (나)인 것은 분명하다.

(나)이면 (마)이다. 두 쪽이 모두 $u(x)u(x')v(y)v(y')$이다.

(마)이면 (라)이다. $\psi \ne 0$이므로 $\psi(x_0, y_0) \ne 0$인 $(x_0, y_0)$이 있다. $u(x) = \psi(x, y_0)$, $v(y) = \psi(x_0, y_0)^{-1}\psi(x_0, y)$로 $u \in \mathbb{C}^X$와 $v \in \mathbb{C}^Y$를 정하면, (마)에 의해 $\psi(x_0, y_0)\,\psi(x, y) = \psi(x_0, y)\,\psi(x, y_0)$이므로 $\psi = u \otimes v$이다. C 의 (2)의 (iii)에 의해 $\operatorname{Op}(\psi) = u(\overline{v})^*$의 값은 모두 $u$의 상수배이므로 $\operatorname{rank} \operatorname{Op}(\psi) \le 1$이다. $\psi \ne 0$이므로 C 의 (2)의 (i)에 의해 $\operatorname{Op}(\psi) \ne o$이고 $\operatorname{rank} \operatorname{Op}(\psi) = 1$이다.

(라)이면 (다)이다. D 의 (2)에 의해 슈미트 계수의 개수가 $\operatorname{rank} \operatorname{Op}(\psi)$이다. 계수가 $s_1$ 하나이면 D 의 (3)에 의해 $s_1^2 = 1$이고 $s_1 > 0$이므로 $s_1 = 1$이다.

(다)이면 (가)이다. D 의 (1)의 분해가 $\psi = a_1 \otimes b_1$이고 $a_1$과 $b_1$은 단위벡터, 곧 상태벡터이다.

**(2)** $u' = cu$, $v' = \overline{c}\,v$이고 $|c| = 1$이면 J 의 (1)의 (i)에 의해 $u' \otimes v' = c\,\overline{c}\,(u \otimes v) = u \otimes v$이다. 거꾸로 $u \otimes v = u' \otimes v'$이라 하자. J 의 (1)의 (iii)에 의해
$$
\begin{aligned}
1 &= \langle u' \otimes v', u' \otimes v' \rangle \\
&= \langle u \otimes v, u' \otimes v' \rangle \\
&= \langle u, u' \rangle\, \langle v, v' \rangle
\end{aligned}
$$
이다. 특히 $\langle v, v' \rangle \ne 0$이다. $y \in Y$마다 $u(x)v(y) = u'(x)v'(y)$에 $\overline{v'(y)}$를 곱해 $y$에 대하여 더하면 $\langle v, v' \rangle\, u = \langle v', v' \rangle\, u' = u'$이다. $c = \langle v, v' \rangle$라 하면 $u' = cu$이고, 노름을 견주면 $|c| = 1$이다. 이것을 넣으면 $u \otimes v = cu \otimes v' = u \otimes cv'$이고, $u \otimes (v - cv') = 0$이며 $u \ne 0$이므로 J 의 (1)의 (iii)에 의해 $v = cv'$이다. $\overline{c}\,c = 1$이므로 $v' = \overline{c}\,v$이다.

**(3)** (i) $\psi = \sum_{k=1}^{r} s_k\, a_k \otimes b_k$가 슈미트 분해라 하자. J 의 (2)의 (i)에 의해
$$
(U \otimes V)\psi = \sum_{k=1}^{r} s_k\, Ua_k \otimes Vb_k
$$
이다. 유니터리 사상은 내적을 보존하므로 $(Ua_k)$와 $(Vb_k)$는 정규직교 열이고, 이것은 슈미트 분해이다. D 의 (3)에 의해 이 벡터는 상태벡터이다. (1)에 의해 얽혔는지는 슈미트 계수의 개수로 정해지므로 마지막 문장이 나온다.

(ii) 그런 $U$, $V$가 있으면 (i)에 의해 두 열이 같다. 거꾸로 $s_1, \dots, s_r$이 $\psi = \sum_{k=1}^{r} s_k\, a_k \otimes b_k$와 $\varphi = \sum_{k=1}^{r} s_k\, a_k' \otimes b_k'$의 공통인 계수의 열이라 하자. $|X| = |X'|$이고 $|Y| = |Y'|$이므로 R 의 (3)의 (iv)에 의해 모든 $k$에서 $Ua_k = a_k'$, $Vb_k = b_k'$인 유니터리 사상 $U$, $V$가 있다. J 의 (2)의 (i)에 의해 $(U \otimes V)\psi = \varphi$이다.

(iii) D 의 (5)에 의해 $\psi$와 $U_\sigma\psi$는 슈미트 계수의 열이 같다. (1)과 D 의 (3)을 쓰면 된다.

**(4)** $|X| = 1$이거나 $|Y| = 1$이면 D 의 (2)에 의해 슈미트 계수는 $1$개 이하이고, $\psi \ne 0$이므로 정확히 $1$개이다. (1)에 의해 모든 상태벡터가 곱 상태벡터이다. $X$에 서로 다른 $x, x'$이 있고 $Y$에 서로 다른 $y, y'$이 있으면 $\psi = \tfrac{1}{\sqrt{2}}(e_x \otimes e_y + e_{x'} \otimes e_{y'})$은 슈미트 분해로 적혀 있고 계수가 두 개이다. D 의 (3)과 (1)에 의해 이것은 얽힌 상태벡터이다.
:::

## 예시와 반례

:::example[세 큐비트에서 나누는 방법에 따라 달라짐]
$\psi = \tfrac{1}{5}(3e_{000} + 4e_{101})$은 세 큐비트의 상태벡터입니다. 첫째와 나머지 둘로 나누면 $\psi = \tfrac{4}{5}\, e_1 \otimes e_{01} + \tfrac{3}{5}\, e_0 \otimes e_{00}$이고, 이것은 계수가 두 개인 슈미트 분해이므로 얽혀 있습니다. 앞의 둘과 셋째로 나누어도 $\psi = \tfrac{4}{5}\, e_{10} \otimes e_1 + \tfrac{3}{5}\, e_{00} \otimes e_0$이므로 얽혀 있습니다. 합친 레지스터와 텐서곱의 (6)의 (ii)로 둘째 자리를 맨 앞으로 옮기면 $e_0 \otimes \tfrac{1}{5}(3e_{00} + 4e_{11})$이 됩니다. 그래서 둘째와 나머지 둘로 나누면 곱 상태벡터입니다.
:::

:::example[슈미트 계수로 옮길 수 있는지 판정하기]
두 큐비트에서 $\psi = \tfrac{1}{5}(3e_{00} + 4e_{11})$과 $\varphi = \tfrac{1}{5}(4e_{01} - 3ie_{10})$의 슈미트 계수는 모두 $\tfrac{4}{5}, \tfrac{3}{5}$입니다. (3)의 (ii)에 의해 큐비트마다 쓴 유니터리 사상으로 옮길 수 있습니다. 실제로 $Ue_1 = e_0$, $Ue_0 = -ie_1$, $Ve_1 = e_1$, $Ve_0 = e_0$으로 두면 $(U \otimes V)\psi = \varphi$입니다. $\tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$은 계수가 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$이므로 $\psi$를 그렇게 옮겨 얻을 수 없습니다.
:::

:::counterexample[항이 여럿이라고 얽힌 것은 아님]
두 큐비트의 상태벡터
$$
\tfrac{1}{5}(2e_{00} + 4ie_{01} - e_{10} - 2ie_{11})
$$
은 항이 넷이지만 $2 \cdot (-2i) = 4i \cdot (-1)$이므로 (1)의 (마)에 의해 곱 상태벡터입니다. 인자로 $\tfrac{1}{\sqrt{5}}(2e_0 - e_1)$과 $\tfrac{1}{\sqrt{5}}(e_0 + 2ie_1)$을 잡을 수 있습니다.
:::

:::counterexample[기준 측정의 두 좌표가 독립이라고 곱인 것은 아님]
앞의 상태벡터에서 마지막 부호만 바꾼 $\tfrac{1}{5}(2e_{00} + 4ie_{01} - e_{10} + 2ie_{11})$을 보면, 기준 측정의 확률은 앞의 것과 같이 차례로 $\tfrac{4}{25}, \tfrac{16}{25}, \tfrac{1}{25}, \tfrac{4}{25}$입니다. 두 좌표는 독립입니다. 그러나 $2 \cdot 2i = 4i$이고 $4i \cdot (-1) = -4i$이므로 이 상태벡터는 얽혀 있습니다. 확률만으로는 성분의 위상이 보이지 않습니다.
:::

## 확인 질문

:::check[유니터리 사상이 아닌 작용소를 한쪽에 쓰고 정규화해도 얽힌 상태벡터는 얽혀 있을까요?]
언제나 그렇지는 않습니다. $\psi = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$이고 $A = e_0e_0^*$이면 $(A \otimes \mathsf{I})\psi = \tfrac{1}{\sqrt{2}}e_{00}$이고, 정규화한 $e_{00}$은 곱 상태벡터입니다. (3)의 (i)은 유니터리 사상에 관한 것입니다.
:::

:::check[$\psi$의 슈미트 계수가 $1$ 하나일 때 $\psi$의 두 인자를 하나로 정할 수 있을까요?]
(1)에 의해 $\psi = u \otimes v$이고, (2)에 의해 $u$와 $v$는 한꺼번에 $cu$와 $\overline{c}\,v$로 바꾸는 것만 빼고 정해집니다. 예컨대 $e_0 \otimes e_1 = ie_0 \otimes (-ie_1)$이므로 상태벡터 하나로는 정해지지 않습니다.
:::
