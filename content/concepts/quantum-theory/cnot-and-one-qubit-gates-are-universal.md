---
title: CNOT 과 한 큐비트 게이트의 만능성
title_en: Universality of CNOT and One-Qubit Gates
aliases: [universal gate set, 만능 게이트, exact universality, 정확한 만능성, elementary gates, Gray code]
kind: theorem
field: quantum-theory
msc: ["81P68", "15A23"]
level: undergrad
summary: "n 큐비트의 모든 유니터리 사상을 CNOT 과 한 큐비트 게이트의 양자 회로가 작업 큐비트 없이 정한다. 전역 위상까지가 아니라 작용소가 정확히 같고, 회로의 크기의 상한을 n 의 식으로 적는다. 두 비트열에 작용하는 두 준위 유니터리를 한 자리만 다른 비트열의 것으로 바꾸어 증명한다."
requires: [quantum-register, pauli-and-hadamard-operators, bell-basis, quantum-circuit, controlled-gates, multiply-controlled-gates, two-level-unitary-decomposition, unitary-map, mathematical-induction]
proof: full
sources:
  - ref: barenco-elementary-gates
    loc: "8절, pp.27–28"
    checked: original
    note: "출처는 유니터리 행렬을 두 기저벡터에만 작용하는 행렬들의 곱으로 쓰고, 두 비트열을 한 자리씩 바꾸는 열로 이어 제어 게이트로 옮긴 뒤 되돌리는 과정을 개요로 적는다. (2)의 증명이 같은 발상이다. 출처는 게이트 수를 차수로만 적고, 제어 게이트를 비트 수의 제곱에 비례하는 회로로 만든다. 이 항목의 상한은 여러 큐비트로 제어하는 게이트의 (5)로 센 것이어서 더 크다."
  - ref: li-decomposition-of-unitary-matrices
    loc: "3절 Decomposition of Quantum Gates, pp.5–7, Proposition 3.1"
    checked: original
    note: "p.5 는 같은 두 단계의 방법을 적는다. Proposition 3.1 은 이웃한 두 비트열이 한 자리만 다른 순서를 미리 정해, 비트열을 옮기는 과정 없이 2ⁿ⁻¹(2ⁿ − 1) 개 이하의 제어 게이트로 쓰는 더 경제적인 결과이다. 이 항목은 그것을 쓰지 않는다."
  - ref: de-wolf-quantum-computing
    loc: "2.2절 Universality of various sets of elementary gates, p.16"
    checked: original
    note: "(1)번으로 이 정리의 내용을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트, $\mathbb{Z}_2^n$, 항등사상 $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. 자리에 놓은 작용소, 한 큐비트 게이트, 양자 회로, 크기, 회로가 정하는 작용소는 [[quantum-circuit|양자 회로와 게이트]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], $C_c(G)$는 [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]], 두 준위 유니터리와 $G^{[x, y]}$는 [[two-level-unitary-decomposition|두 준위 유니터리의 곱]]의 것이다.

$n$은 자연수이다. 이 항목에서 "회로"는 $\mathsf{CNOT}$과 한 큐비트 게이트로 된 $n$ 큐비트의 양자 회로를 뜻하고, 작업 큐비트를 쓰지 않는다. $n \ge 2$이면
$$
s_n = 4 \cdot 3^{n-1} + 2n - 8
$$
로 둔다.

1. ($n = 1$) 한 큐비트의 유니터리 사상 $U$는 크기가 $1$인 회로 $\bigl((U, (1))\bigr)$이 정하는 작용소이다.
2. (두 준위 유니터리) $n \ge 2$이고 $x, y \in \mathbb{Z}_2^n$이 정확히 $d$개의 자리에서 다르며 $d \ge 1$이라 하자. $T$가 $\{x, y\}$에 작용하는 두 준위 유니터리이면, $T$는 $C_c(G)_{(k_1, \dots, k_{n-1}, i)}$ 꼴의 작용소 $2d - 1$개의 곱이다. 여기서 $G$는 한 큐비트 게이트, $i$는 자리이고 $k_1 < \dots < k_{n-1}$은 $i$가 아닌 자리들이며 $c \in \mathbb{Z}_2^{n-1}$이고, 이것들은 인자마다 다를 수 있다. 따라서 크기가 $(2d - 1)s_n$ 이하인 회로가 $T$를 정한다.
3. (만능성) $n \ge 2$이고 $U$가 $n$ 큐비트의 유니터리 사상이면, 크기가
   $$
   2^{n-1}(2^n - 1)(2n - 1)\,s_n
   $$
   이하인 회로가 $U$를 정한다. 회로가 정하는 작용소는 $U$와 정확히 같다.
4. (정리) 모든 자연수 $n$에서, $n$ 큐비트의 유니터리 사상 전체의 집합은 회로가 정하는 작용소 전체의 집합과 같다.
:::

:::english
Qubits, $\mathbb{Z}_2^n$ and $\mathsf{I}$ are as in the entry on registers. Placed operators, one-qubit gates, circuits, their size and the operators they define are as in the entry on quantum circuits, $\mathsf{CNOT}$ as in the entry on the Bell basis, $C_c(G)$ as in the entry on multiply controlled gates, and two-level unitaries and $G^{[x, y]}$ as in the entry on two-level unitaries.

Let $n$ be a natural number. In this entry a "circuit" is a quantum circuit on $n$ qubits of $\mathsf{CNOT}$ and one-qubit gates, with no workspace qubits. For $n \ge 2$ put $s_n = 4 \cdot 3^{n-1} + 2n - 8$.

1. ($n = 1$) A one-qubit unitary map $U$ is defined by the circuit $\bigl((U, (1))\bigr)$ of size $1$.
2. (Two-level unitaries) Let $n \ge 2$ and let $x, y \in \mathbb{Z}_2^n$ differ in exactly $d \ge 1$ positions. If $T$ is a two-level unitary acting on $\{x, y\}$, then $T$ is a product of $2d - 1$ operators of the form $C_c(G)_{(k_1, \dots, k_{n-1}, i)}$, where $G$ is a one-qubit gate, $i$ is a position, $k_1 < \dots < k_{n-1}$ are the positions other than $i$, and $c \in \mathbb{Z}_2^{n-1}$; these may vary from factor to factor. Hence a circuit of size at most $(2d - 1)s_n$ defines $T$.
3. (Universality) If $n \ge 2$ and $U$ is a unitary map on $n$ qubits, a circuit of size at most $2^{n-1}(2^n - 1)(2n - 1)\,s_n$ defines $U$. The operator defined by the circuit equals $U$ exactly.
4. (Summary) For every natural number $n$, the set of unitary maps on $n$ qubits equals the set of operators defined by circuits.
:::

## 직관

레고로 모형을 만들 때처럼, 두 종류의 조각만으로 $n$ 큐비트의 유니터리 사상을 모두 조립할 수 있다는 정리입니다. 조각은 큐비트 하나를 돌리는 것과 두 큐비트를 잇는 $\mathsf{CNOT}$입니다. 한 큐비트 게이트는 한 종류처럼 말했지만 무한히 많습니다.

조립은 세 단계입니다. 먼저 유니터리 사상을 비트열 두 개만 만지는 것들로 나눕니다. 다음으로 두 비트열이 여러 자리에서 다르면, 한 자리씩 다른 징검다리를 놓습니다. $x$를 징검다리를 따라 $y$의 바로 옆까지 옮기고, 거기서 할 일을 하고, 왔던 길로 되돌립니다. 마지막으로 한 자리만 다른 두 비트열을 만지는 것은 나머지 자리가 모두 정해진 값일 때만 그 자리에 게이트를 쓰는 것과 같으므로, 앞에서 만든 회로가 있습니다.

상한은 큽니다. $n = 2$이면 $144$이고 $n = 3$이면 $4760$입니다. 이 정리가 말하는 것은 언제나 유한한 회로가 있다는 것과 그 크기를 이렇게 어림할 수 있다는 것입니다. 적은 게이트로 되는 유니터리 사상도 많습니다.

## 증명

:::idea
두 준위 유니터리의 곱으로 나눈 뒤, 작용하는 두 비트열을 $\mathsf{X}^{[u, w]}$로 감싸 한 자리만 다른 것으로 바꾼다.
:::

:::hint
$x$에서 다른 자리 하나를 바꾼 것을 $x'$이라 하면 $G^{[x, y]} = \mathsf{X}^{[x, x']}\,G^{[x', y]}\,\mathsf{X}^{[x, x']}$이다. $x'$과 $y$는 $d - 1$개의 자리에서 다르다.
:::

:::proof
이 증명에서 양자 회로와 게이트를 **Q**, 두 준위 유니터리의 곱을 **P** 로 줄여 쓴다.

**(1)** 자리가 하나뿐이므로 Q 의 (2)의 (i)에 의해 $U_{(1)} = U$이다.

**(2)** $C_c(G)_{(k_1, \dots, k_{n-1}, i)}$ 꼴의 작용소를 이 증명에서 **기본 인자**라 한다. $d$에 대한 [[mathematical-induction|수학적 귀납법]]으로 앞 문장을 보인다. P 의 (1)의 (i)에 의해 $T = G^{[x, y]}$인 한 큐비트 게이트 $G$가 있다.

$d = 1$이라 하고 다른 자리를 $i$라 하자. $x_i = 0$, $y_i = 1$이면 P 의 (5)에 의해 $T$는 기본 인자이다. $x_i = 1$, $y_i = 0$이면 P 의 (1)의 (iii)에 의해 $T = (\mathsf{X}G\mathsf{X})^{[y, x]}$이고, $\mathsf{X}G\mathsf{X}$는 한 큐비트 게이트이므로 앞의 경우와 같다.

$d \ge 2$이고 $d - 1$에서 성립한다고 하자. $x$와 $y$가 다른 자리 하나에서만 $x$를 바꾼 것을 $x'$이라 하자. $x'$과 $y$는 정확히 $d - 1$개의 자리에서 다르므로 $x' \ne y$이고, $x$, $x'$, $y$는 서로 다르다. P 의 (1)의 (iii)에 의해
$$
T = \mathsf{X}^{[x, x']}\,G^{[x', y]}\,\mathsf{X}^{[x, x']}
$$
이다. $d = 1$인 경우에 의해 $\mathsf{X}^{[x, x']}$은 기본 인자이고, 귀납 가정에 의해 $G^{[x', y]}$는 기본 인자 $2(d-1) - 1$개의 곱이다. 모두 $2d - 1$개이다.

$c \in \mathbb{Z}_2^{n-1}$에서 $0$인 성분은 $n - 1$개 이하이므로, 여러 큐비트로 제어하는 게이트의 (5)를 $k = n - 1$로 쓰면 기본 인자 하나는 크기가 $4 \cdot 3^{n-1} - 6 + 2(n - 1) = s_n$ 이하인 회로가 정한다. Q 의 (6)의 (i)에 의해 회로를 이으면 뒤 문장이 나온다.

**(3)** $|\mathbb{Z}_2^n| = 2^n \ge 2$이므로 P 의 (3)에 의해 $U$는 두 준위 유니터리 $2^n(2^n - 1)/2 = 2^{n-1}(2^n - 1)$개의 곱이다. 두 비트열이 다른 자리의 개수 $d$는 $n$ 이하이므로 (2)에 의해 각 인자는 크기가 $(2n - 1)s_n$ 이하인 회로가 정한다. Q 의 (6)의 (i)에 의해 이 회로들을 이으면 된다.

**(4)** 회로가 정하는 작용소는 Q 의 (6)의 (i)에 의해 유니터리 사상이다. 거꾸로는 (1)과 (3)이다.
:::

## 예시와 반례

:::example[세 자리가 다른 두 비트열]
$n = 3$, $x = 000$, $y = 111$이고 $G$가 한 큐비트 게이트라 합시다. $000$, $100$, $110$, $111$로 이으면
$$
\begin{aligned}
G^{[000, 111]} &= \mathsf{X}^{[000, 100]}\,\mathsf{X}^{[100, 110]} \\
&\qquad G^{[110, 111]} \\
&\qquad \mathsf{X}^{[100, 110]}\,\mathsf{X}^{[000, 100]}
\end{aligned}
$$
입니다. 가운데는 첫째와 둘째 큐비트가 $1$일 때 셋째에 $G$를 쓰는 $C^2(G)$입니다. 오른쪽부터 읽으면 $e_{000}$은 $e_{100}$, $e_{110}$으로 옮겨 가 $G$를 거친 뒤 돌아옵니다. 인자는 $2 \cdot 3 - 1 = 5$개입니다.
:::

:::example[맞바꿈 사상을 두 준위 유니터리로 보기]
두 큐비트의 맞바꿈 사상은 $e_{01}$과 $e_{10}$만 맞바꾸므로 $\mathsf{X}^{[01, 10]}$입니다. $01$, $11$, $10$으로 이으면 $\mathsf{X}^{[01, 11]}\mathsf{X}^{[11, 10]}\mathsf{X}^{[01, 11]}$이고, $\mathsf{X}^{[01, 11]} = \mathsf{CNOT}_{(2, 1)}$, $\mathsf{X}^{[11, 10]} = \mathsf{CNOT}_{(1, 2)}$입니다. 그래서 $\mathsf{CNOT}$ 세 개로 된 회로가 나옵니다. (2)의 상한은 $3s_2 = 24$이지만 이 경우에는 $3$이면 됩니다.
:::

:::counterexample[한 큐비트 게이트만 쓰는 경우]
$\mathsf{CNOT}$ 없이 한 큐비트 게이트만 쓰면 회로가 정하는 작용소는 $A_1 \otimes \cdots \otimes A_n$ 꼴입니다. 자리가 다른 게이트끼리 교환하므로 자리마다 모을 수 있기 때문입니다. 벨 기저의 (1)의 (iii)에 의해 $\mathsf{CNOT}$은 $A \otimes B$ 꼴이 아니므로, $n = 2$일 때 이런 회로로는 $\mathsf{CNOT}$을 만들 수 없습니다.
:::

:::counterexample[CNOT 만 쓰는 경우]
$\mathsf{CNOT}$만 쓰는 회로가 정하는 작용소는 기준 기저의 벡터를 기준 기저의 벡터로 보냅니다. $e_{0 \cdots 0}$은 언제나 그대로입니다. 그러므로 $\mathsf{X}_{(1)}$도 $\mathsf{H}_{(1)}$도 만들 수 없습니다.
:::

## 확인 질문

:::check[$n = 2$일 때 (3)의 상한은 얼마일까요?]
$s_2 = 4 \cdot 3 + 4 - 8 = 8$이므로 $2 \cdot 3 \cdot 3 \cdot 8 = 144$입니다.
:::

:::check[$U$ 대신 $-U$를 만들려면 새 회로를 처음부터 찾아야 할까요?]
아닙니다. $U$의 회로 뒤에 첫째 큐비트에 쓰는 $-\mathsf{I}$를 하나 이어 적으면 됩니다. $-\mathsf{I}$도 한 큐비트 게이트이고 $(-\mathsf{I})_{(1)} = -\mathsf{I}$입니다. 이처럼 절댓값이 $1$인 수를 곱하는 것도 게이트 하나로 되므로 "정확히 같다"고 말할 수 있습니다.
:::
