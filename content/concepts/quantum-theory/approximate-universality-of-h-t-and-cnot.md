---
title: H, T, CNOT 의 근사 만능성
title_en: Approximate Universality of H, T and CNOT
aliases: [approximate universality, 근사 만능성, universal gate set, Clifford+T universality, 유한한 게이트 집합]
kind: theorem
field: quantum-theory
msc: ["81P68"]
level: undergrad
summary: "𝖧, 𝖳, CNOT 세 게이트만으로 된 양자 회로가 n 큐비트의 모든 유니터리 사상을 절댓값 1 인 수를 곱하는 것까지 원하는 만큼 어림한다. 따라서 어떤 회로의 측정 결과의 확률도 이 세 게이트의 회로로 원하는 만큼 가깝게 얻는다. 회로의 크기가 오차에 어떻게 달려 있는지는 다루지 않는다."
requires: [quantum-register, joint-register, quantum-state-vector, projective-measurement, pauli-and-hadamard-operators, bell-basis, quantum-circuit, controlled-gates, one-qubit-gate-decomposition, cnot-and-one-qubit-gates-are-universal, accumulation-of-gate-errors, one-qubit-approximation-by-h-and-t, unitary-map, modulus-of-complex-number]
proof: full
sources:
  - ref: boykin-universal-quantum-computing
    loc: "2–3절, pp.3–4"
    checked: original
    note: "출처는 H, T(출처의 표기는 σz 의 1/4 제곱), CNOT 이 만능임을 두 단계로 증명한다. H 와 T 가 행렬식 1 인 한 큐비트 유니터리 가운데 조밀함을 보이고, CNOT 과 한 큐비트 게이트로 충분하다는 알려진 결과를 인용한다. 이 항목도 같은 두 단계이고, 오차가 더해지는 것을 게이트 오차의 누적으로 적는다."
  - ref: de-wolf-quantum-computing
    loc: "2.2절 Universality of various sets of elementary gates, p.16"
    checked: original
    note: "(2)번으로 이 정리의 내용을 증명 없이 적고, 게이트 수에 관한 솔로베이–키타예프 정리를 소개한다. 이 항목은 그 정리를 다루지 않는다. (3)번은 아다마르와 토폴리 게이트로 실수 성분의 유니터리만 어림하는 것이고, 'T 를 뺀 경우'의 실수 성분이라는 발상과 이어진다."
  - ref: watrous-quantum-information
    loc: "Lesson 6, Universal gate sets, pp.163–164"
    checked: original
    note: "출처가 기본으로 삼는 게이트의 모음에는 H, T, CNOT 이 들어 있고, 출처는 그 모음이 근사의 뜻에서 만능이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]], $\mathsf{H}$와 $\mathsf{T}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], 양자 회로와 회로 $c$가 정하는 작용소 $V_c$는 [[quantum-circuit|양자 회로와 게이트]], "$\varepsilon$ 안에 있다"는 [[accumulation-of-gate-errors|게이트 오차의 누적]]의 것이다. 유니터리 사상은 [[unitary-map|유니터리 사상]], $|\mu|$는 [[modulus-of-complex-number|복소수의 절댓값]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정과 사건의 확률은 [[projective-measurement|사영 측정]]의 것이다.

$n$이 자연수, $U$가 $n$ 큐비트의 유니터리 사상이고 $\varepsilon > 0$이 실수라 하자. 아래의 회로는 작업 큐비트를 쓰지 않는 $n$ 큐비트의 양자 회로이다.

1. (근사 만능성) 모든 게이트가 $\mathsf{H}$, $\mathsf{T}$, $\mathsf{CNOT}$ 가운데 하나인 회로 $c$와 $|\mu| = 1$인 복소수 $\mu$가 있어 $U$와 $\mu V_c$가 $\varepsilon$ 안에 있다. $n = 1$이면 $\mathsf{H}$와 $\mathsf{T}$만 쓴다.
2. (결과의 확률) (1)의 $c$에 대하여, $v$가 $n$ 큐비트의 상태벡터이고 $(P_a)_{a \in \Omega}$가 $\mathbb{Z}_2^n$의 사영 측정이면, 모든 사건 $E \subseteq \Omega$에서 $Uv$를 잴 때와 $V_cv$를 잴 때 $E$의 확률의 차의 절댓값은 $\varepsilon$ 이하이다.

$c$의 크기가 $\varepsilon$에 따라 얼마나 커지는지는 이 항목에서 다루지 않는다.
:::

:::english
$\mathbb{Z}_2^n$ is as in the entry on registers, $\mathsf{H}$ and $\mathsf{T}$ as in the entry on Pauli operators, $\mathsf{CNOT}$ as in the entry on the Bell basis, quantum circuits and the operator $V_c$ defined by $c$ as in the entry on quantum circuits, and "within $\varepsilon$" as in the entry on gate errors.

Let $n$ be a natural number, $U$ a unitary map on $n$ qubits and $\varepsilon > 0$ real. Circuits below are on $n$ qubits and use no workspace qubits.

1. (Approximate universality) There are a circuit $c$ all of whose gates are $\mathsf{H}$, $\mathsf{T}$ or $\mathsf{CNOT}$, and a complex $\mu$ with $|\mu| = 1$, such that $U$ and $\mu V_c$ are within $\varepsilon$. For $n = 1$ only $\mathsf{H}$ and $\mathsf{T}$ are used.
2. (Probabilities) For the $c$ of (1), if $v$ is a state vector of $n$ qubits and $(P_a)_{a \in \Omega}$ is a projective measurement of $\mathbb{Z}_2^n$, then for every event $E \subseteq \Omega$ the probabilities of $E$ when measuring $Uv$ and when measuring $V_cv$ differ by at most $\varepsilon$.

How the size of $c$ grows with $\varepsilon$ is not treated in this entry.
:::

## 직관

프린터는 잉크 몇 가지로 거의 모든 색을 냅니다. 정확히 같은 색은 아니어도 눈으로 구별할 수 없을 만큼 가깝게 낼 수 있습니다. 이 정리는 세 가지 게이트만 있으면 어떤 유니터리 사상도 그렇게 흉내 낼 수 있다는 것입니다.

$\mathsf{CNOT}$과 모든 한 큐비트 게이트를 허락하면 정확히 만들 수 있었습니다. 대신 게이트의 종류가 무한히 많았습니다. 종류를 셋으로 줄이면 정확함을 조금 포기해야 합니다. 두 정리를 잇는 것이 오차의 누적입니다. 게이트가 $g$개이면 하나하나를 $\varepsilon/g$ 안에서 어림하면 됩니다.

세 게이트의 몫은 서로 다릅니다. $\mathsf{CNOT}$은 큐비트를 잇고, $\mathsf{H}$는 기준 기저의 벡터를 섞고, $\mathsf{T}$는 허수가 들어가는 위상을 줍니다. 하나씩 빼면 무엇이 안 되는지를 반례에서 봅니다.

## 증명

:::idea
$U$를 $\mathsf{CNOT}$과 한 큐비트 게이트의 회로로 정확히 쓴 뒤, 한 큐비트 게이트를 하나씩 $\mathsf{H}$와 $\mathsf{T}$의 곱으로 어림한다.
:::

:::hint
게이트 $G$를 어림한 곱 $V = B_r \cdots B_1$은 같은 자리에 $B_1, \dots, B_r$을 차례로 쓰는 회로가 정한다.
:::

:::proof
이 증명에서 양자 회로와 게이트를 **Q** 로 줄여 쓴다.

**(1)** [[cnot-and-one-qubit-gates-are-universal|CNOT 과 한 큐비트 게이트의 만능성]]의 (4)에 의해 $\mathsf{CNOT}$과 한 큐비트 게이트의 회로 $c_1 = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$가 있어 $V_{c_1} = U$이다. $g = 0$이면 $c = c_1$, $\mu = 1$로 둔다. $g \ge 1$이라 하자. $t \in \{1, \dots, g\}$마다 유니터리 사상 $G'_t$와 $|\mu_t| = 1$인 $\mu_t$를 다음과 같이 잡는다. 유한 번 잡는 것이다. $G_t = \mathsf{CNOT}$이면 $G'_t = \mathsf{CNOT}$, $\mu_t = 1$이다. $G_t$가 한 큐비트 게이트이면 [[one-qubit-approximation-by-h-and-t|H 와 T 로 한 큐비트 유니터리 어림하기]]의 (6)에 의해 $\mathsf{H}$와 $\mathsf{T}$의 곱 $G'_t$와 $\mu_t$로서 $G_t$와 $\mu_tG'_t$가 $\varepsilon/g$ 안에 있는 것을 잡는다. $c' = \bigl((G'_1, J_1), \dots, (G'_g, J_g)\bigr)$로 두면 게이트 오차의 누적의 (4)에 의해 $U = V_{c_1}$과 $\mu_1 \cdots \mu_g V_{c'}$은 $g \cdot \varepsilon/g = \varepsilon$ 안에 있다.

한 큐비트의 $G'_t$가 $B_r \cdots B_1$(각 $B_j$는 $\mathsf{H}$이거나 $\mathsf{T}$)이면, 이것은 한 큐비트의 회로 $\bigl((B_1, (1)), \dots, (B_r, (1))\bigr)$가 정하는 작용소이다. Q 의 (6)의 (iv)에 의해 $c'$의 게이트를 이런 회로로 바꾸면 $V_{c'}$을 정하고 모든 게이트가 $\mathsf{H}$, $\mathsf{T}$, $\mathsf{CNOT}$인 회로 $c$를 얻는다. $\mu = \mu_1 \cdots \mu_g$로 둔다. $n = 1$이면 자리가 하나뿐이어서 두 큐비트의 게이트 $\mathsf{CNOT}$은 쓰이지 않는다.

**(2)** 게이트 오차의 누적의 (5)이다.
:::

## 예시와 반례

:::example[정확히 만들어지는 제어된 S]
[[controlled-gates|제어 게이트]]의 $C(\mathsf{S})$는 세 게이트로 정확히 됩니다.
$$
\begin{aligned}
C(\mathsf{S}) &= (\mathsf{T} \otimes \mathsf{T})\,\mathsf{CNOT} \\
&\qquad (\mathsf{I} \otimes \mathsf{T}^7)\,\mathsf{CNOT}
\end{aligned}
$$
$e_{(a, b)}$에 곱해지는 수를 봅시다. $a$, $b$와 $a + b$를 $2$로 나눈 나머지 $r$을 정수로 읽으면, $\mathsf{T}^7 = \mathsf{T}^{-1}$이 $\zeta^{-r}$을, $\mathsf{T} \otimes \mathsf{T}$가 $\zeta^{a+b}$를 곱합니다. $a + b - r = 2ab$이므로 곱해진 수는 $\zeta^{2ab} = i^{ab}$입니다. 게이트는 모두 $11$개입니다.
:::

:::counterexample[T 를 뺀 경우]
$\mathsf{H}$와 $\mathsf{CNOT}$의 성분은 실수이므로 두 게이트의 회로 $c$에서 $V_c$의 성분도 실수입니다. $\mathsf{S}_{(1)}$과 $\mu V_c$가 $\varepsilon$ 안에 있다고 합시다($|\mu| = 1$). $x = 00 \cdots 0$, $y = 10 \cdots 0$으로 두고 $p = \mu V_c(x, x)$, $q = \mu V_c(y, y)$라 하면, 벡터의 한 성분의 절댓값은 노름 이하이므로 $|1 - p| \le \varepsilon$, $|i - q| \le \varepsilon$이고 $|p| \le 1$입니다. 그러면
$$
\begin{aligned}
&|{-i} - p\,\overline{q}| \\
&\quad \le |1 - p|\,|{-i}| + |p|\,|{-i} - \overline{q}| \\
&\quad \le 2\varepsilon
\end{aligned}
$$
입니다. $p\,\overline{q} = V_c(x, x)\,V_c(y, y)$는 실수이므로 왼쪽은 $1$ 이상이고 $\varepsilon \ge 1/2$입니다. 그러므로 $\mathsf{H}$와 $\mathsf{CNOT}$만으로는 $\mathsf{S}_{(1)}$을 $1/2$보다 가깝게 어림할 수 없습니다.
:::

:::counterexample[H 를 뺀 경우]
$\mathsf{T}$와 $\mathsf{CNOT}$의 회로는 기준 기저의 벡터를 기준 기저의 벡터에 절댓값이 $1$인 수를 곱한 것으로 보냅니다. $\mathsf{H}_{(1)}e_{0 \cdots 0}$은 두 자리에서 값이 $\tfrac{1}{\sqrt{2}}$입니다. $\mu V_ce_{0 \cdots 0}$은 한 자리에서만 $0$이 아니므로 그 두 자리 가운데 적어도 하나에서 값이 $0$이고, 차의 노름은 $\tfrac{1}{\sqrt{2}}$ 이상입니다.
:::

## 확인 질문

:::check[$U$가 $50$개의 $\mathsf{CNOT}$과 $100$개의 한 큐비트 게이트로 된 회로로 쓰인다면, (1)의 증명에서 한 큐비트 게이트를 얼마나 가깝게 어림하면 충분할까요?]
증명은 게이트 $150$개에 똑같이 $\varepsilon/150$을 줍니다. $\mathsf{CNOT}$에는 오차가 없으므로 한 큐비트 게이트마다 $\varepsilon/100$이어도 충분합니다.
:::

:::check[(1)에서 $\mu$를 언제나 $1$로 잡을 수 있다고 이 증명이 말해 줄까요?]
아닙니다. 증명은 $\mu$를 $\mu_1 \cdots \mu_g$로 얻을 뿐입니다. 다만 (2)에서 보듯 $\mu$는 측정 결과의 확률에 영향을 주지 않습니다.
:::
