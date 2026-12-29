---
title: 두 관측량의 불확정성
title_en: The Uncertainty Relation for Two Observables
aliases: [uncertainty relation, 로버트슨 부등식, Robertson inequality, 관측량의 불확정성 부등식, 하이젠베르크의 불확정성 원리]
kind: theorem
field: quantum-theory
msc: ["81P15", "15A45"]
level: undergrad
summary: "한 상태벡터에서 두 관측량의 분산의 곱이 AB − BA 의 기댓값의 절댓값의 제곱의 4분의 1 이상임을 코시–슈바르츠 부등식으로 증명한다. 교환하지 않는 두 관측량이라도 아래쪽 어림이 0 일 수 있다는 것을 예로 보인다."
requires: [observable-and-expectation, quantum-register, quantum-state-vector, complex-self-adjoint-map, eigenvalue-over-a-field, matrices-and-linear-maps-over-a-field, complex-inner-product-space, complex-cauchy-schwarz-inequality, modulus-of-complex-number, complex-conjugate, pauli-and-hadamard-operators, rank-one-operators]
proof: full
sources:
  - ref: lomonaco-rosetta-stone
    loc: "4.8절 Quantum Mechanics: Part IV. The Heisenberg uncertainty principle, pp.18–19"
    checked: original
    note: "출처는 두 관측량의 분산의 곱이 교환자의 기댓값의 절댓값의 제곱의 4분의 1 이상이라는 부등식을 하이젠베르크의 불확정성 원리라는 이름으로 증명 없이 적는다. (3)과 같은 진술이고, 증명은 이 항목에서 짰다. 출처는 교환하지 않는 두 관측량은 하나를 더 정밀하게 재면 다른 하나를 덜 정밀하게 재게 된다고 풀이한다. 반례 '교환하지 않지만 둘 다 결과가 확실한 관측량'은 (3)의 부등식만으로는 그런 결론이 모든 상태벡터에서 나오지 않음을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 합성의 줄임 $AB$, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 관측량, 기댓값 $\mathbb{E}_\psi(A)$, 분산 $\operatorname{Var}_\psi(A)$는 [[observable-and-expectation|관측량과 기댓값]]의 것이다. 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. $X$는 레지스터, $A$와 $B$는 $X$의 관측량, $\psi$는 $X$의 상태벡터이고, $\mu = \mathbb{E}_\psi(A)$, $\nu = \mathbb{E}_\psi(B)$이다.

1. (교환자의 내적) $\langle (AB - BA)\psi, \psi \rangle = 2i \operatorname{Im} \langle B\psi, A\psi \rangle$이다. 특히 이 수의 실수부는 $0$이다.
2. (더 센 부등식) $|\langle B\psi, A\psi \rangle - \mu\nu|^2 \le \operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B)$이다.
3. (불확정성 부등식)
   $$
   \begin{aligned}
   &\operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B) \\
   &\quad \ge \tfrac{1}{4} \bigl| \langle (AB - BA)\psi, \psi \rangle \bigr|^2
   \end{aligned}
   $$
   이다.
4. (오른쪽이 $0$인 경우) $AB = BA$이거나 $\psi$가 $A$의 고유벡터이거나 $B$의 고유벡터이면 $\langle (AB - BA)\psi, \psi \rangle = 0$이다.
:::

:::english
Registers, $AB$ and $\mathsf{I}$ are as in the entry on registers and state spaces; state vectors, observables, the expected value $\mathbb{E}_\psi(A)$ and the variance $\operatorname{Var}_\psi(A)$ are as in the preceding entries. $X$ is a register, $A$ and $B$ are observables of $X$, $\psi$ is a state vector of $X$, and $\mu = \mathbb{E}_\psi(A)$, $\nu = \mathbb{E}_\psi(B)$.

1. (The commutator) $\langle (AB - BA)\psi, \psi \rangle = 2i \operatorname{Im} \langle B\psi, A\psi \rangle$. In particular the real part of this number is $0$.
2. (A stronger inequality) $|\langle B\psi, A\psi \rangle - \mu\nu|^2 \le \operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B)$.
3. (Uncertainty relation) $\operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B) \ge \tfrac{1}{4} \bigl| \langle (AB - BA)\psi, \psi \rangle \bigr|^2$.
4. (When the right-hand side is $0$) If $AB = BA$, or $\psi$ is an eigenvector of $A$, or $\psi$ is an eigenvector of $B$, then $\langle (AB - BA)\psi, \psi \rangle = 0$.
:::

## 직관

분산은 $\psi$를 $A - \mu\,\mathsf{I}$로 보낸 벡터의 길이의 제곱입니다. 두 관측량에서 이런 벡터가 하나씩 나오고, 두 길이의 곱은 두 벡터의 내적의 절댓값 이상입니다. 그리고 그 내적의 허수부에 $2i$를 곱하면 $\langle (AB - BA)\psi, \psi \rangle$입니다. 불확정성 부등식은 이 두 가지를 이은 것입니다.

여기서 말하는 두 분산은 같은 상태벡터 $\psi$에서 $A$를 잴 때의 결과와 $B$를 잴 때의 결과를 따로 본 것입니다. $A$를 잰 뒤에 이어서 $B$를 재는 이야기가 아닙니다. 물리에서는 이 부등식을, $\psi$로 기술되는 것을 여러 번 마련해 두 관측량을 따로 재면 결과가 흩어지는 정도를 둘 다 마음대로 줄일 수는 없다는 뜻으로 읽습니다. 다만 오른쪽은 $\psi$에 따라 달라지고 $0$일 때도 있으므로, 어떤 상태벡터에서 무엇을 말해 주는지는 그때마다 계산해 보아야 합니다.

## 증명

:::idea
$A_0 = A - \mu\,\mathsf{I}$, $B_0 = B - \nu\,\mathsf{I}$로 두면 $\langle B_0\psi, A_0\psi \rangle = \langle B\psi, A\psi \rangle - \mu\nu$이다. 코시–슈바르츠 부등식이 (2)이고, 허수부만 남기면 (3)이다.
:::

:::hint
$\langle AB\psi, \psi \rangle = \langle B\psi, A\psi \rangle$이고 $\langle BA\psi, \psi \rangle$는 그 켤레이다.
:::

:::hint
$\mu\nu$는 실수이므로 빼도 허수부가 바뀌지 않는다.
:::

:::proof
**(1)** $A$와 $B$는 자기수반이므로 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (1)에 의해 $\langle AB\psi, \psi \rangle = \langle B\psi, A\psi \rangle$이고 $\langle BA\psi, \psi \rangle = \langle A\psi, B\psi \rangle = \overline{\langle B\psi, A\psi \rangle}$이다. 복소수에서 그 켤레를 빼면 허수부의 $2i$배이므로([[complex-conjugate|켤레복소수]]의 (3)) 식이 나온다.

**(2)** $A_0 = A - \mu\,\mathsf{I}$, $B_0 = B - \nu\,\mathsf{I}$라 하자. $\mu$, $\nu$는 실수이고 $\langle \psi, \psi \rangle = 1$, $\langle B\psi, \psi \rangle = \nu$, $\langle \psi, A\psi \rangle = \overline{\langle A\psi, \psi \rangle} = \mu$이므로 [[complex-inner-product-space|복소 내적공간]]의 계산 법칙에 의해
$$
\begin{aligned}
&\langle B_0\psi, A_0\psi \rangle \\
&\quad = \langle B\psi, A\psi \rangle - \mu \langle B\psi, \psi \rangle \\
&\qquad - \nu \langle \psi, A\psi \rangle + \nu\mu \\
&\quad = \langle B\psi, A\psi \rangle - \mu\nu
\end{aligned}
$$
이다. [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (1)에 의해 그 절댓값의 제곱은 $\lVert B_0\psi \rVert^2 \lVert A_0\psi \rVert^2$ 이하이고, 관측량과 기댓값의 (2)에 의해 이것은 $\operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B)$이다.

**(3)** $z = \langle B\psi, A\psi \rangle - \mu\nu$라 하자. $\mu\nu$는 실수이므로 $\operatorname{Im} z = \operatorname{Im} \langle B\psi, A\psi \rangle$이고, (1)에 의해 $\bigl| \langle (AB - BA)\psi, \psi \rangle \bigr| = 2|\operatorname{Im} z|$이다. 복소수의 절댓값의 (6)에 의해 $|\operatorname{Im} z| \le |z|$이므로 (2)에 의해
$$
\begin{aligned}
&\tfrac{1}{4} \bigl| \langle (AB - BA)\psi, \psi \rangle \bigr|^2 \\
&\quad = |\operatorname{Im} z|^2 \le |z|^2 \\
&\quad \le \operatorname{Var}_\psi(A) \operatorname{Var}_\psi(B)
\end{aligned}
$$
이다.

**(4)** $AB = BA$이면 $AB - BA = o$이다. $\psi$가 $A$의 고유벡터이거나 $B$의 고유벡터이면 관측량과 기댓값의 (4)에 의해 두 분산 가운데 하나가 $0$이므로 (3)의 왼쪽이 $0$이고, 따라서 오른쪽도 $0$이다.
:::

## 예시와 반례

:::example[파울리 작용소 𝖷 와 𝖸 의 불확정성]
[[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (2)에 의해 $\mathsf{X}\mathsf{Y} - \mathsf{Y}\mathsf{X} = 2i\,\mathsf{Z}$이므로, 큐비트의 모든 상태벡터에서 $\operatorname{Var}_\psi(\mathsf{X}) \operatorname{Var}_\psi(\mathsf{Y}) \ge \langle \mathsf{Z}\psi, \psi \rangle^2$입니다. $\psi = e_0$이면 $\langle \mathsf{X}e_0, e_0 \rangle = \langle \mathsf{Y}e_0, e_0 \rangle = 0$이므로 두 분산은 모두 $1$이고 오른쪽도 $1$이어서 등호가 성립합니다. $\psi = \mathsf{H}e_0$이면 $\mathsf{X}\psi = \psi$여서 $\operatorname{Var}_\psi(\mathsf{X}) = 0$이고, 오른쪽도 $0$입니다. 이때 $\langle \mathsf{Y}\psi, \psi \rangle = 0$이므로 $\operatorname{Var}_\psi(\mathsf{Y}) = 1$입니다.
:::

:::example[불확정성 부등식보다 (2)가 더 많이 알려 주는 상태벡터]
$\psi = \tfrac{1}{\sqrt{2}}\bigl(e_0 + \tfrac{1}{\sqrt{2}}(1 + i)e_1\bigr)$이면 $\langle \mathsf{X}\psi, \psi \rangle = \langle \mathsf{Y}\psi, \psi \rangle = \tfrac{1}{\sqrt{2}}$이고 $\langle \mathsf{Z}\psi, \psi \rangle = 0$입니다. 두 분산은 모두 $1 - \tfrac{1}{2} = \tfrac{1}{2}$이어서 곱은 $\tfrac{1}{4}$이고, (3)의 오른쪽은 $0$입니다. 한편 $\langle \mathsf{Y}\psi, \mathsf{X}\psi \rangle = \langle \mathsf{X}\mathsf{Y}\psi, \psi \rangle = i \langle \mathsf{Z}\psi, \psi \rangle = 0$이므로 (2)의 왼쪽은 $\bigl(\tfrac{1}{2}\bigr)^2 = \tfrac{1}{4}$입니다. 여기서는 (2)에서 등호가 성립합니다.
:::

:::counterexample[교환하지만 두 분산이 모두 0이 아닌 관측량]
$A = B = \mathsf{Z}$이고 $\psi = \mathsf{H}e_0$이면 $AB = BA$이므로 (3)의 오른쪽은 $0$입니다. 그러나 $\langle \mathsf{Z}\psi, \psi \rangle = 0$이므로 두 분산은 모두 $1$입니다. 오른쪽이 $0$이라는 것은 분산이 작다는 뜻이 아니라 부등식이 알려 주는 것이 없다는 뜻입니다.
:::

:::counterexample[교환하지 않지만 둘 다 결과가 확실한 관측량]
$X = \{1, 2, 3\}$이고 $A = e_1e_2^* + e_2e_1^*$, $B = e_1e_1^*$라 합시다. $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 것이고, $A$와 $B$는 자기수반입니다. $ABe_1 = Ae_1 = e_2$이고 $BAe_1 = Be_2 = 0$이므로 $AB \ne BA$입니다. 그런데 $Ae_3 = Be_3 = 0$이므로 $\psi = e_3$에서는 두 분산이 모두 $0$이고 어느 쪽을 재도 확률 $1$로 $0$이 나옵니다. 두 관측량이 교환하지 않는다는 것만으로는 모든 상태벡터에서 한쪽이 흩어진다고 할 수 없습니다.
:::

## 확인 질문

:::check[큐비트의 상태벡터 가운데 $\operatorname{Var}_\psi(\mathsf{X}) = \operatorname{Var}_\psi(\mathsf{Z}) = 0$인 것이 있을까요?]
없습니다. 두 분산이 $0$이면 [[observable-and-expectation|관측량과 기댓값]]의 (4)와 (3)에 의해 $\mathsf{X}\psi = s\psi$, $\mathsf{Z}\psi = t\psi$이고 $s, t \in \{1, -1\}$입니다. 그러면 $\mathsf{X}\mathsf{Z}\psi = st\psi = \mathsf{Z}\mathsf{X}\psi$인데 $\mathsf{X}\mathsf{Z} = -\mathsf{Z}\mathsf{X}$이므로 $st\psi = -st\psi$이고 $\psi = 0$이 되어 어긋납니다.
:::

:::check[$A$의 분산이 $0$이면 $B$의 분산에 대해 (3)은 무엇을 말해 줄까요?]
아무것도 말해 주지 않습니다. 왼쪽이 $0$이므로 오른쪽도 $0$이라는 것만 나오고, $B$의 분산은 $0$일 수도 있고 클 수도 있습니다. 앞의 예에서 $\psi = \mathsf{H}e_0$일 때 $\mathsf{X}$의 분산은 $0$이고 $\mathsf{Y}$의 분산은 $1$이었습니다.
:::
