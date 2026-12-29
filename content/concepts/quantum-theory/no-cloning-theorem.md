---
title: 복제 불가능 정리
title_en: No-Cloning Theorem
aliases: [no-cloning theorem, 복제 불가, 복제 불가능성, 양자 복제, cloning of state vectors]
kind: theorem
field: quantum-theory
msc: ["81P45", "81P68"]
level: undergrad
summary: "한 유니터리 사상이 두 상태벡터를 함께 복제할 수 있는 것은 정확히 두 벡터가 직교하거나 전역 위상만 다를 때임을, 내적을 견주어 증명한다. 따라서 자리가 둘 이상인 레지스터의 모든 상태벡터를 복제하는 유니터리 사상은 없다. 정규직교 족을 복제하는 유니터리 사상이 그 밖의 어느 벡터를 복제하는지도 정한다."
requires: [quantum-register, quantum-state-vector, joint-register, bell-basis, entangled-state-vector, unitary-map, modulus-of-complex-number, norm-in-complex-inner-product-space, complex-cauchy-schwarz-inequality, complex-inner-product-space]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 3, 3.3 Limitations on quantum information, No-cloning theorem, pp.87–89"
    checked: original
    note: "출처의 정리는 모든 상태를 정확히 복제하는 유니터리 연산이 없다는 것이고, pp.87–88 에서 기준 기저의 두 벡터와 그 합의 상을 선형성으로 견주어 증명한다. 이 항목의 (2)에 해당한다. 출처의 연산은 두 시스템에만 쓰인다. 이 항목은 작업 레지스터를 더 두고 거기에 남는 벡터가 복제한 벡터에 따라 달라도 된다고 하여, 내적을 견주는 증명을 쓴다. p.88 의 둘째 언급과 p.89 의 Figure 3.16 은 CNOT 으로 기준 기저의 벡터를 복제하는 것이고, p.88 은 |+⟩ 가 그렇게 복제되지 않는다고도 적는다. 예시 '𝖢𝖭𝖮𝖳 으로 기준 기저를 복제하기'에 해당한다."
  - ref: de-wolf-quantum-computing
    loc: "1.5절 Example: quantum teleportation, p.11; 1장 연습문제 12, p.12"
    checked: original
    note: "p.11 은 모르는 큐비트를 복제할 수 없다고 적고 연습문제 12 를 가리킨다. 그 연습문제는 둘째 큐비트를 기준 기저의 벡터로 시작하는 두 큐비트의 유니터리로는 모든 큐비트를 복제할 수 없다는 것을 묻는다. (2)의 특별한 경우이다."
  - ref: lomonaco-rosetta-stone
    loc: "11절 The No-Cloning Theorem, pp.55–57"
    checked: original
    note: "출처는 보조 공간과 고정된 처음 상태를 두고, 복제한 뒤의 보조 공간의 상태가 복제한 벡터에 따라 달라도 되는 것으로 복제 장치를 정한다. 이 항목의 정의에서 작업 레지스터를 둔 것과 같은 꼴이다. 내적의 절댓값이 0 과 1 사이인 두 단위벡터에서 유니터리 사상의 앞뒤의 내적을 견주어 그런 장치가 없음을 보인다. (1)의 (i)과 같은 증명이고, 결론은 (2)에 해당한다."
  - ref: gottesman-quantum-error-correction
    loc: "1절, Theorem 1 (No-Cloning), p.2"
    checked: original
    note: "출처는 모든 상태 |ψ⟩ 를 |ψ⟩ ⊗ |ψ⟩ 로 보내는 양자 연산이 없다는 것을, 두 상태와 그 합의 상을 선형성으로 견주어 증명한다. (2)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 합친 레지스터와 $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. $X$, $W$는 레지스터이다.

**복제.** 레지스터 $X \times X \times W$를 생각한다. 첫째 $X$에는 복제할 벡터를 두고, 둘째 $X$는 사본을 적을 자리이며, $W$는 계산에 쓰고 남는 **작업 레지스터**(workspace register)이다. $\varphi$가 $X \times W$의 상태벡터이고 $U \in L(\mathbb{C}^{X \times X \times W}, \mathbb{C}^{X \times X \times W})$가 유니터리 사상이라 하자. $X$의 상태벡터 $u$에 대하여
$$
U(u \otimes \varphi) = u \otimes u \otimes g
$$
인 $W$의 상태벡터 $g$가 있으면 $U$가 $\varphi$에서 시작하여 $u$를 **복제한다**(clone)고 한다. $g$는 $u$에 따라 달라도 된다. $W$의 원소가 하나이면 작업 레지스터가 없는 것과 같다.

다음이 성립한다.

1. (두 상태벡터의 복제) $u$, $v$가 $X$의 상태벡터라 하자.
   - (i) $X \times W$의 상태벡터 $\varphi$와 유니터리 사상 $U$가 있어 $U$가 $\varphi$에서 시작하여 $u$와 $v$를 모두 복제하면, $\langle u, v \rangle = 0$이거나 $|\langle u, v \rangle| = 1$이다.
   - (ii) 거꾸로 $\langle u, v \rangle = 0$이거나 $|\langle u, v \rangle| = 1$이면, 모든 레지스터 $W$와 $X \times W$의 모든 상태벡터 $\varphi$에 대하여, $\varphi$에서 시작하여 $u$와 $v$를 모두 복제하는 유니터리 사상 $U$가 있다.
2. (복제 불가능) $|X| \ge 2$이면, 레지스터 $W$, $X \times W$의 상태벡터 $\varphi$, 유니터리 사상 $U$를 어떻게 잡아도 $U$가 $\varphi$에서 시작하여 $X$의 모든 상태벡터를 복제하는 일은 없다. 더 자세히, $x, x' \in X$이고 $x \ne x'$이면 $U$는 두 상태벡터 $e_x$와 $\tfrac{1}{\sqrt{2}}(e_x + e_{x'})$ 가운데 적어도 하나를 복제하지 않는다.
3. (정규직교 족의 복제) $(b_k)_{k \in K}$가 $\mathbb{C}^X$의 정규직교 족이라 하자.
   - (i) 모든 레지스터 $W$와 $X \times W$의 모든 상태벡터 $\varphi$에 대하여, $\varphi$에서 시작하여 모든 $b_k$($k \in K$)를 복제하는 유니터리 사상 $U$가 있다.
   - (ii) $U$가 (i)과 같고 $u = \sum_{k \in K} c_kb_k$($c_k \in \mathbb{C}$)가 $X$의 상태벡터이면, $U$가 $\varphi$에서 시작하여 $u$를 복제하는 것은 정확히 $u$와 전역 위상만 다른 $b_k$가 있을 때이다.
4. ($|X| = 1$인 경우) $|X| = 1$이면 모든 레지스터 $W$와 $X \times W$의 모든 상태벡터 $\varphi$에 대하여, 항등사상 $\mathsf{I}$가 $\varphi$에서 시작하여 $X$의 모든 상태벡터를 복제한다.
:::

:::english
Registers, state spaces and orthonormal families are as in the item on registers and state spaces; state vectors and global phase are as in the item on state vectors; joint registers and $\otimes$ are as in the item on joint registers; unitary maps and the modulus of a complex number have their usual meaning. $X$ and $W$ are registers.

**Cloning.** Consider the register $X \times X \times W$. The first $X$ holds the vector to be cloned, the second $X$ is the place for the copy, and $W$ is a **workspace register** that is used in the computation and left over. Let $\varphi$ be a state vector of $X \times W$ and let $U \in L(\mathbb{C}^{X \times X \times W}, \mathbb{C}^{X \times X \times W})$ be a unitary map. For a state vector $u$ of $X$, we say that $U$, starting from $\varphi$, **clones** $u$ if there is a state vector $g$ of $W$ with
$$
U(u \otimes \varphi) = u \otimes u \otimes g .
$$
Here $g$ may depend on $u$. If $W$ has a single element, this is the same as having no workspace register.

The following hold.

1. (Cloning two state vectors) Let $u$, $v$ be state vectors of $X$.
   - (i) If there are a state vector $\varphi$ of $X \times W$ and a unitary map $U$ such that $U$, starting from $\varphi$, clones both $u$ and $v$, then $\langle u, v \rangle = 0$ or $|\langle u, v \rangle| = 1$.
   - (ii) Conversely, if $\langle u, v \rangle = 0$ or $|\langle u, v \rangle| = 1$, then for every register $W$ and every state vector $\varphi$ of $X \times W$ there is a unitary map $U$ which, starting from $\varphi$, clones both $u$ and $v$.
2. (No cloning) If $|X| \ge 2$, then for no choice of a register $W$, a state vector $\varphi$ of $X \times W$ and a unitary map $U$ does $U$, starting from $\varphi$, clone all state vectors of $X$. In more detail, if $x, x' \in X$ and $x \ne x'$, then $U$ fails to clone at least one of the two state vectors $e_x$ and $\tfrac{1}{\sqrt{2}}(e_x + e_{x'})$.
3. (Cloning an orthonormal family) Let $(b_k)_{k \in K}$ be an orthonormal family in $\mathbb{C}^X$.
   - (i) For every register $W$ and every state vector $\varphi$ of $X \times W$ there is a unitary map $U$ which, starting from $\varphi$, clones every $b_k$ ($k \in K$).
   - (ii) If $U$ is as in (i) and $u = \sum_{k \in K} c_kb_k$ ($c_k \in \mathbb{C}$) is a state vector of $X$, then $U$, starting from $\varphi$, clones $u$ if and only if there is a $b_k$ equal to $u$ up to a global phase.
4. (The case $|X| = 1$) If $|X| = 1$, then for every register $W$ and every state vector $\varphi$ of $X \times W$ the identity $\mathsf{I}$, starting from $\varphi$, clones all state vectors of $X$.
:::

## 직관

유니터리 사상은 두 벡터 사이의 내적을 바꾸지 않습니다. 그런데 $u$와 $v$를 하나씩 더 만들면 두 결과 $u \otimes u$와 $v \otimes v$의 내적은 $\langle u, v \rangle^2$이 됩니다. $0$보다 크고 $1$보다 작은 수는 제곱하면 더 작아지므로, 비스듬한 두 벡터를 함께 복제하면 내적의 절댓값이 줄어들어야 합니다. 작업 레지스터에 남는 벡터까지 셈에 넣어도 이 절댓값이 도로 커지지는 않습니다.

직교하는 벡터들은 내적이 $0$이라 이 방해를 받지 않습니다. 보통의 문서를 베낄 수 있는 것은 이 경우에 해당합니다. 글자마다 기준 기저의 벡터를 하나씩 맡기면 서로 직교하기 때문입니다. 복제할 수 없다는 말은 어느 한 벡터를 복제할 수 없다는 뜻이 아니라, 무엇인지 모르는 벡터를 모두 처리하는 한 가지 방법이 없다는 뜻입니다.

## 증명

:::idea
한 유니터리 사상이 $u$와 $v$를 모두 복제한다고 하고 두 식의 양쪽의 내적을 구해 견준다. 거꾸로 복제하는 사상은 정규직교 족을 정규직교 족으로 보내는 유니터리 사상으로 만든다.
:::

:::hint
$U(u \otimes \varphi)$와 $U(v \otimes \varphi)$의 내적을 두 가지로 구하면 어떤 식이 나오는가?
:::

:::hint
$0 \le t \le 1$인 실수 $t$가 $t \le t^2$을 만족하면 $t$는 무엇인가?
:::

:::hint
$|\langle u, v \rangle| = 1$이면 $v = cu$이다. $u \otimes u \otimes g$를 써서 $v \otimes v \otimes g'$ 꼴을 만들려면 $g'$은 무엇이어야 하는가?
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 상태벡터와 전역 위상을 **S**, 합친 레지스터와 텐서곱을 **J** 로 줄여 쓴다. $X \times (X \times W)$와 $(X \times X) \times W$는 J 의 (5)의 (iv)에 따라 같은 것으로 본다.

먼저 다음을 보이고 이것을 (P)라 하자. $U$가 $\varphi$에서 시작하여 $u$를 복제하고 $|c| = 1$이면 $U$는 $\varphi$에서 시작하여 $cu$도 복제한다. 실제로 $U(u \otimes \varphi) = u \otimes u \otimes g$이면
$$
\begin{aligned}
U(cu \otimes \varphi) &= c\,(u \otimes u \otimes g) \\
&= cu \otimes cu \otimes \overline{c}\,g
\end{aligned}
$$
이다. $c \cdot c \cdot \overline{c} = c$이기 때문이다. $\overline{c}\,g$는 $W$의 상태벡터이다.

**(1)** (i) $U(u \otimes \varphi) = u \otimes u \otimes g$이고 $U(v \otimes \varphi) = v \otimes v \otimes h$라 하자. $U$는 내적을 보존하고 $\langle \varphi, \varphi \rangle = 1$이므로 J 의 (1)의 (iii)에 의해
$$
\begin{aligned}
\langle u, v \rangle &= \langle u \otimes \varphi, v \otimes \varphi \rangle \\
&= \langle u \otimes u \otimes g, v \otimes v \otimes h \rangle \\
&= \langle u, v \rangle^2\, \langle g, h \rangle
\end{aligned}
$$
이다. $t = |\langle u, v \rangle|$로 두면 $t = t^2\,|\langle g, h \rangle|$이다. [[complex-cauchy-schwarz-inequality|복소 코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle g, h \rangle| \le \lVert g \rVert \lVert h \rVert = 1$이고 $t \le 1$이다. 따라서 $t \le t^2$, 곧 $t(1 - t) \le 0$이다. $t \ge 0$이고 $1 - t \ge 0$이므로 $t(1 - t) = 0$이고, $t = 0$이거나 $t = 1$이다.

(ii) 먼저 $\langle u, v \rangle = 0$이라 하자. $u, v$는 정규직교 족이므로 (3)의 (i)에서 얻는 $U$가 $u$와 $v$를 모두 복제한다. ((3)의 (i)의 증명은 (1)을 쓰지 않는다.) 다음으로 $|\langle u, v \rangle| = 1$이라 하자. S 의 (3)의 (iii)에 의해 $|c| = 1$이고 $v = cu$인 복소수 $c$가 있다. 원소가 하나인 정규직교 족 $u$에 (3)의 (i)을 써서 $u$를 복제하는 $U$를 얻으면, (P)에 의해 $U$는 $v$도 복제한다.

**(3)** (i) $W$의 상태벡터 $g$를 하나 잡는다. S 의 (4)에 의해 $w \in W$를 하나 골라 $g = e_w$로 두면 된다. J 의 (1)의 (iii)에 의해 $k, l \in K$이면
$$
\begin{aligned}
\langle b_k \otimes \varphi, b_l \otimes \varphi \rangle &= \langle b_k, b_l \rangle, \\
\langle b_k \otimes b_k \otimes g, b_l \otimes b_l \otimes g \rangle &= \langle b_k, b_l \rangle^2
\end{aligned}
$$
이고, 두 값은 모두 $k = l$일 때 $1$, $k \ne l$일 때 $0$이다. 곧 $(b_k \otimes \varphi)_{k \in K}$와 $(b_k \otimes b_k \otimes g)_{k \in K}$는 $\mathbb{C}^{X \times X \times W}$의 정규직교 족이다. R 의 (3)의 (iv)에 의해 앞의 것을 뒤의 것으로 보내는 유니터리 사상 $U$가 있다.

(ii) $|c| = 1$이고 $u = cb_k$이면 (P)에 의해 $U$는 $u$를 복제한다. 거꾸로 $U$가 $u$를 복제한다고 하자. $\sum_{k \in K} |c_k|^2 = \lVert u \rVert^2 = 1$이므로 $c_k \ne 0$인 $k$가 있다. $U$는 $u$와 $b_k$를 모두 복제하고 $\langle u, b_k \rangle = c_k \ne 0$이므로, (1)의 (i)에 의해 $|\langle u, b_k \rangle| = 1$이다. S 의 (3)의 (iii)에 의해 $u$와 $b_k$는 전역 위상만 다르다.

**(2)** $|X| \ge 2$이므로 서로 다른 $x, x' \in X$가 있다. $u = e_x$, $v = \tfrac{1}{\sqrt{2}}(e_x + e_{x'})$으로 두면 둘은 상태벡터이고 $\langle u, v \rangle = \tfrac{1}{\sqrt{2}}$이다. 이것은 $0$도 아니고 절댓값이 $1$도 아니므로, (1)의 (i)에 의해 둘을 모두 복제하는 $U$는 없다.

**(4)** $X = \{x\}$라 하자. J 의 (1)의 (ii)에 의해 $\varphi = e_x \otimes g$인 $g \in \mathbb{C}^W$가 있고, J 의 (1)의 (iii)에 의해 $\lVert g \rVert = \lVert \varphi \rVert = 1$이다. $\mathsf{I}(e_x \otimes \varphi) = e_x \otimes e_x \otimes g$이므로 $\mathsf{I}$는 $e_x$를 복제한다. S 의 (4)에 의해 $X$의 상태벡터는 모두 $e_x$와 전역 위상만 다르므로 (P)에 의해 $\mathsf{I}$가 모두 복제한다.
:::

## 예시와 반례

:::example[𝖢𝖭𝖮𝖳 으로 기준 기저를 복제하기]
$X = \mathbb{Z}_2$, $W = \{0\}$이라 하고 $\varphi = e_0 \otimes e_0$, $U = \mathsf{CNOT} \otimes \mathsf{I}_W$로 둡니다. [[bell-basis|벨 상태벡터]]의 정의에 의해 $\mathsf{CNOT}(e_a \otimes e_0) = e_a \otimes e_a$이므로 $U$는 $e_0$과 $e_1$을 모두 복제합니다. 같은 $U$를 $u = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$에 쓰면
$$
U(u \otimes \varphi) = \beta_{00} \otimes e_0
$$
입니다. $u \otimes u$가 나오지 않습니다. $\beta_{00}$은 얽힌 상태벡터이고 $u \otimes u$는 [[entangled-state-vector|곱 상태벡터]]입니다. (3)의 (ii)가 말하는 대로 $U$가 복제하는 것은 $e_0$과 $e_1$, 그리고 이들과 전역 위상만 다른 벡터뿐입니다.
:::

:::example[아다마르 작용소로 얻은 기저를 복제하기]
$b_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$도 정규직교 족이므로 (3)의 (i)에 의해 둘을 함께 복제하는 유니터리 사상이 있습니다. 그 사상은 $e_0$을 복제하지 못합니다. $\langle e_0, b_0 \rangle = \tfrac{1}{\sqrt{2}}$이기 때문입니다. $e_0, e_1$을 복제하는 사상도 있고 $b_0, b_1$을 복제하는 사상도 있지만, 네 벡터를 모두 복제하는 사상은 없습니다.
:::

:::counterexample[남는 벡터를 하나로 정해 둘 때]
복제의 정의에서 $g$가 $u$와 상관없이 하나여야 한다고 바꾸면 (1)의 (ii)가 거짓이 됩니다. $v = -u$는 $u$와 전역 위상만 다릅니다. $U(u \otimes \varphi) = u \otimes u \otimes g$이면 선형성에 의해 $U(-u \otimes \varphi) = -(u \otimes u \otimes g)$인데, $v \otimes v \otimes g = u \otimes u \otimes g$이므로 두 벡터가 다릅니다. 이 차이는 부호, 곧 전역 위상뿐입니다. $g$가 달라도 된다고 정해 두면 이런 차이를 $g$가 떠맡습니다.
:::

## 확인 질문

:::check[사본을 셋 만드는 것, 곧 모든 상태벡터 $u$에서 $u \otimes \varphi$를 $u \otimes u \otimes u \otimes g$로 보내는 유니터리 사상은 있을까요?]
$|X| \ge 2$이면 없습니다. 셋째 사본의 자리 $X$를 작업 레지스터에 넣어 $W' = X \times W$로 보면, 이 사상은 남는 벡터가 $u \otimes g$인 복제입니다. 정의에서 남는 벡터는 $u$에 따라 달라도 되므로 (2)가 그대로 적용됩니다.
:::

:::check[$\langle u, v \rangle = \tfrac{1}{2}$인 두 상태벡터를 함께 복제한다면 남는 두 벡터 $g$, $h$의 내적은 얼마여야 할까요?]
증명의 식에서 $\tfrac{1}{2} = \tfrac{1}{4}\langle g, h \rangle$이므로 $\langle g, h \rangle = 2$여야 합니다. 상태벡터 둘의 내적은 절댓값이 $1$ 이하이므로 그런 $g$, $h$는 없습니다.
:::
