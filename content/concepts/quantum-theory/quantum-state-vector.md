---
title: 상태벡터와 전역 위상
title_en: State Vectors and Global Phase
aliases: [state vector, quantum state vector, global phase, 전역 위상, 기준 측정, standard basis measurement, "보른 규칙", Born rule, 확률 진폭]
kind: definition
field: quantum-theory
msc: ["81P68", "81P15"]
level: undergrad
summary: "상태공간의 단위벡터를 상태벡터라 하고, 값의 절댓값의 제곱이 주는 확률을 기준 측정의 확률이라 한다. 유니터리 사상은 상태벡터를 상태벡터로 보내는 선형사상과 같다. 절댓값 1 인 스칼라배만큼 다른 두 상태벡터는 전역 위상만 다르다고 하며, 그 판정을 내적과 작용소로 적는다."
requires: [quantum-register, rank-one-operators, norm-in-complex-inner-product-space, unitary-map, discrete-probability-space, sum-over-a-finite-set, complex-cauchy-schwarz-inequality, modulus-of-complex-number, complex-inner-product-space, equivalence-relation, complex-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 1, Quantum state vectors, pp.12–16; Measuring quantum states, pp.17–18; Unitary operations, pp.18–19; Examples of unitary operations on qubits, p.21; Lesson 3, Irrelevance of global phases, pp.85–87; Lesson 9, pp.261–262"
    checked: original
    note: "pp.12–16 은 절댓값의 제곱의 합이 1 인 열벡터를 양자 상태 벡터라 한다. pp.17–18 은 기준 측정의 결과의 확률을 성분의 절댓값의 제곱으로 정한다. pp.18–19 는 유니터리 행렬이 나타내는 사상이 상태벡터를 늘 상태벡터로 보내는 선형사상과 같다고 적는다. (2)와 같은 내용이다. pp.85–87 은 절댓값 1 인 수를 곱한 만큼 다른 것을 전역 위상만 다르다고 하고, 유니터리 연산 뒤에도 그 관계가 남는다고 적는다. (3)과 겹친다. '확률은 같지만 전역 위상만 다른 것이 아닌 두 상태벡터'는 p.21 과 pp.86–87 의 예와 같은 두 벡터를 다루고, 출처도 유니터리 연산 뒤의 기준 측정으로 둘을 구별한다. pp.261–262 는 전역 위상만 다르면 밀도행렬이 같다는 것을 적는다. (3)의 (iii)의 한 방향이다. p.86 은 성분의 일부에만 위상을 곱한 차이를 상대 위상의 차이라 한다. 반례 '자리마다 다른 수를 곱하기'가 그런 경우이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.1절 Superposition, p.3; 1.2.2절 Measurement, pp.4–5; 1.2.3절 Unitary evolution, p.7; 부록 A.4, p.194"
    checked: original
    note: "1.2.1절은 상태를 기준이 되는 상태의 중첩으로, 1.2.2절은 측정의 확률을 진폭의 절댓값의 제곱으로 적는다. (1)과 이어진다. p.4 는 전역 위상을 곱해도 측정의 확률이 같다고 적는다. 1.2.3절과 부록 A.4 는 정사각행렬이 유니터리인 것과 단위벡터를 단위벡터로 보내는 것이 같다고 적는다. (2)와 같은 내용이다."
  - ref: lomonaco-rosetta-stone
    loc: "4.2절 Quantum mechanics: Part I. The state of a quantum system, p.10"
    checked: original
    note: "출처는 0 이 아닌 상수배만 다른 두 벡터가 같은 상태를 나타낸다고 하고, 그 가운데 단위벡터를 골라 쓴다. 단위벡터끼리 견주면 (3)의 (ii)에 의해 이 항목의 전역 위상만 다르다는 관계와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $\psi\psi^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 것이다. 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 이산 확률공간과 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이다. $X$, $Y$는 레지스터이다.

**상태벡터.** $\psi \in \mathbb{C}^X$가 $X$의 **상태벡터**(state vector)인 것은 정확히 $\lVert \psi \rVert = 1$일 때이다. $x \in X$에서의 값이
$$
m_\psi(x) = |\psi(x)|^2
$$
인 함수 $m_\psi : X \to \mathbb{R}$를 $\psi$의 **기준 측정**(standard basis measurement)의 확률이라 한다.

**전역 위상.** $\psi$, $\varphi$가 $X$의 상태벡터일 때, $|c| = 1$이고 $\psi = c\varphi$인 복소수 $c$가 있으면 $\psi$와 $\varphi$는 **전역 위상만 다르다**(equal up to a global phase)고 한다. $c = 1$이어도 되므로 $\psi$와 $\psi$ 자신도 전역 위상만 다르다고 한다.

다음이 성립한다. 아래에서 $\psi$, $\varphi$는 $X$의 상태벡터이다.

1. (기준 측정) $(X, m_\psi)$는 이산 확률공간이다. 모든 $x \in X$에서 $m_\psi(x) = |\langle \psi, e_x \rangle|^2$이다.
2. (유니터리 사상) $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$라 하자. $T$가 유니터리 사상인 것은 정확히 $X$의 모든 상태벡터 $\chi$에서 $T\chi$가 $Y$의 상태벡터일 때이다.
3. (전역 위상만 다르다는 것)
   - (i) 전역 위상만 다르다는 관계는 $X$의 상태벡터 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
   - (ii) $\psi = c\varphi$인 복소수 $c$가 있으면 $c = \langle \psi, \varphi \rangle$이고 $|c| = 1$이다.
   - (iii) 다음 셋은 서로 같다. (가) $\psi$와 $\varphi$는 전역 위상만 다르다. (나) $|\langle \psi, \varphi \rangle| = 1$이다. (다) $\psi\psi^* = \varphi\varphi^*$이다.
   - (iv) $\psi$와 $\varphi$가 전역 위상만 다르면 $m_\psi = m_\varphi$이다. $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 유니터리 사상이면, $T\psi$와 $T\varphi$가 전역 위상만 다른 것은 정확히 $\psi$와 $\varphi$가 전역 위상만 다를 때이다.
   - (v) $x \in X$일 때, $m_\psi(x) = 1$인 것은 정확히 $\psi$와 $e_x$가 전역 위상만 다를 때이다.
4. (정규화) $v \in \mathbb{C}^X$이고 $v \ne 0$이면 $\lVert v \rVert^{-1}v$는 $X$의 상태벡터이다. 모든 $x \in X$에서 $e_x$는 $X$의 상태벡터이다. $|X| = 1$이면 $X$의 어느 두 상태벡터도 전역 위상만 다르다.
:::

:::english
Registers, state spaces and orthonormal families are as in the entry on registers and state spaces, and $\psi\psi^*$ is as in the entry on the operators determined by two vectors. $X$, $Y$ are registers.

**State vectors.** $\psi \in \mathbb{C}^X$ is a **state vector** of $X$ exactly when $\lVert \psi \rVert = 1$. The function $m_\psi : X \to \mathbb{R}$ with $m_\psi(x) = |\psi(x)|^2$ is called the probability of the **standard basis measurement** of $\psi$.

**Global phase.** State vectors $\psi$, $\varphi$ of $X$ are **equal up to a global phase** if there is a complex number $c$ with $|c| = 1$ and $\psi = c\varphi$. The value $c = 1$ is allowed, so $\psi$ and $\psi$ itself are also said to be equal up to a global phase.

Let $\psi$, $\varphi$ be state vectors of $X$.

1. (Standard basis measurement) $(X, m_\psi)$ is a discrete probability space. For all $x \in X$, $m_\psi(x) = |\langle \psi, e_x \rangle|^2$.
2. (Unitary maps) Let $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$. Then $T$ is unitary exactly when $T\chi$ is a state vector of $Y$ for every state vector $\chi$ of $X$.
3. (Equality up to a global phase)
   - (i) Being equal up to a global phase is an equivalence relation on the set of all state vectors of $X$.
   - (ii) If there is a complex number $c$ with $\psi = c\varphi$, then $c = \langle \psi, \varphi \rangle$ and $|c| = 1$.
   - (iii) The following are equivalent. (a) $\psi$ and $\varphi$ are equal up to a global phase. (b) $|\langle \psi, \varphi \rangle| = 1$. (c) $\psi\psi^* = \varphi\varphi^*$.
   - (iv) If $\psi$ and $\varphi$ are equal up to a global phase, then $m_\psi = m_\varphi$. If $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$ is unitary, then $T\psi$ and $T\varphi$ are equal up to a global phase exactly when $\psi$ and $\varphi$ are.
   - (v) For $x \in X$, $m_\psi(x) = 1$ exactly when $\psi$ and $e_x$ are equal up to a global phase.
4. (Normalization) If $v \in \mathbb{C}^X$ and $v \ne 0$, then $\lVert v \rVert^{-1}v$ is a state vector of $X$. For all $x \in X$, $e_x$ is a state vector of $X$. If $|X| = 1$, any two state vectors of $X$ are equal up to a global phase.
:::

## 직관

상태벡터는 자리마다 복소수를 하나씩 적은 표 가운데, 절댓값의 제곱을 모두 더하면 $1$이 되는 것입니다. 그래서 그 제곱들을 그대로 확률로 읽을 수 있습니다. 물리에서는 장치를 들여다보는 일을 측정이라 하고, 기준 측정을 하면 자리 $x$가 확률 $|\psi(x)|^2$으로 나온다고 해석합니다. 이 강의에서 측정은 이런 확률을 정하는 규칙의 이름이고, 증명에 쓰는 것은 그 규칙뿐입니다.

확률만 보면 복소수의 절댓값만 중요해 보입니다. 그러나 유니터리 사상을 쓴 뒤에 재면 값의 부호나 방향이 확률을 바꿀 수 있습니다. 그러므로 자리가 둘 이상이면 상태벡터에는 기준 측정의 확률보다 많은 것이 적혀 있습니다.

반면에 표 전체에 같은 수 $c$($|c| = 1$)를 곱한 것은 유니터리 사상을 쓴 뒤에도 같은 수를 곱한 것으로 남습니다. 그래서 어떤 유니터리 사상을 쓰고 기준 측정을 해도 확률이 같습니다. 이 차이를 전역 위상이라고 합니다. "전역"은 모든 자리에 같은 수를 곱한다는 뜻입니다. 자리마다 다른 수를 곱한 것은 이런 차이가 아닐 수 있고, 아래의 둘째 반례가 그 경우입니다.

## 증명

:::idea
(1)은 노름의 제곱을 자리마다 나누어 적은 것이다. (2)는 영벡터가 아닌 벡터를 정규화해 노름을 보존하는지 본다. (3)은 코시–슈바르츠 부등식의 등호 조건과 $uu^* = vv^*$의 판정을 상태벡터에 쓴 것이다.
:::

:::hint
$|\langle \psi, \varphi \rangle| = 1 = \lVert \psi \rVert \lVert \varphi \rVert$이면 코시–슈바르츠 부등식에서 등호가 성립한다.
:::

:::proof
**(1)** 모든 $x$에서 $0 \le |\psi(x)|^2$이고, 레지스터와 상태공간의 (1)의 (i)에 의해 유한 합 $\sum_{x \in X} |\psi(x)|^2$은 $\lVert \psi \rVert^2 = 1$이다. $X$가 유한집합이므로 이산 확률공간의 (3)에 의해 $(X, m_\psi)$는 이산 확률공간이다. 레지스터와 상태공간의 (1)의 (ii)에 의해 $\psi(x) = \langle \psi, e_x \rangle$이다.

**(4)** 첫 문장은 복소 내적공간의 노름의 (4)이고, 둘째 문장은 $(e_x)_{x \in X}$가 정규직교 족이라는 것이다. $X = \{a\}$이면 $\psi = \psi(a)\, e_a$이고 $1 = \lVert \psi \rVert = |\psi(a)|$이다. $\varphi$도 같으므로 $c = \psi(a)\, \varphi(a)^{-1}$로 두면 $|c| = 1$이고 $\psi = c\varphi$이다.

**(2)** 유니터리 사상의 (1)에 의해 $T$가 유니터리 사상인 것은 정확히 모든 $v \in \mathbb{C}^X$에서 $\lVert Tv \rVert = \lVert v \rVert$일 때이다. 이것이 성립하면 $\lVert \chi \rVert = 1$일 때 $\lVert T\chi \rVert = 1$이다. 거꾸로 $T$가 상태벡터를 모두 상태벡터로 보낸다고 하자. $v = 0$이면 $\lVert Tv \rVert = 0 = \lVert v \rVert$이다. $v \ne 0$이면 (4)에 의해 $\chi = \lVert v \rVert^{-1}v$는 상태벡터이고, $v = \lVert v \rVert \chi$이므로 복소 내적공간의 노름의 (3)에 의해 $\lVert Tv \rVert = \lVert v \rVert \lVert T\chi \rVert = \lVert v \rVert$이다.

**(3)** (i) $\psi = 1\psi$이다. $\psi = c\varphi$이고 $|c| = 1$이면 $\varphi = c^{-1}\psi$이고 $|c^{-1}| = 1$이다. 또 $\varphi = d\chi$이고 $|d| = 1$이면 $\psi = (cd)\chi$이고 $|cd| = |c|\,|d| = 1$이다.

(ii) $\langle \psi, \varphi \rangle = c\, \langle \varphi, \varphi \rangle = c\, \lVert \varphi \rVert^2 = c$이고, $1 = \lVert \psi \rVert = |c|\, \lVert \varphi \rVert = |c|$이다.

(iii) (가)이면 (ii)에 의해 (나)이다. (나)이면 $|\langle \psi, \varphi \rangle| = \lVert \psi \rVert \lVert \varphi \rVert$이고 $\varphi \ne 0$이므로, [[complex-cauchy-schwarz-inequality|복소 코시–슈바르츠 부등식]]의 (3)에 의해 $\psi = \bigl(\langle \psi, \varphi \rangle \lVert \varphi \rVert^{-2}\bigr)\varphi = \langle \psi, \varphi \rangle\, \varphi$이다. 곧 $c = \langle \psi, \varphi \rangle$로 (가)이다. (가)와 (다)가 같다는 것은 두 벡터가 정하는 작용소와 직교사영의 (7)이다.

(iv) $\psi = c\varphi$이고 $|c| = 1$이면 $|\psi(x)|^2 = |c|^2|\varphi(x)|^2 = |\varphi(x)|^2$이다. $T$가 유니터리 사상이면 (2)에 의해 $T\psi$, $T\varphi$는 상태벡터이고 $\langle T\psi, T\varphi \rangle = \langle \psi, \varphi \rangle$이므로, (iii)의 (가)와 (나)가 같다는 것에서 둘째 문장이 나온다.

(v) (1)에 의해 $m_\psi(x) = |\langle \psi, e_x \rangle|^2$이고, $0$ 이상인 실수의 제곱이 $1$인 것은 정확히 그 수가 $1$일 때이다. (4)에 의해 $e_x$는 상태벡터이므로 (iii)을 $\varphi = e_x$에 쓰면 된다.
:::

## 예시와 반례

:::example[세 자리의 상태벡터]
$X = \{1, 2, 3\}$이고 $\psi = \tfrac{1}{3}(2e_1 - e_2 + 2ie_3)$이라 합시다. $\lVert \psi \rVert^2 = \tfrac{1}{9}(4 + 1 + 4) = 1$이므로 상태벡터이고, 기준 측정의 확률은 차례로 $\tfrac{4}{9}$, $\tfrac{1}{9}$, $\tfrac{4}{9}$입니다. $i\psi = \tfrac{1}{3}(2ie_1 - ie_2 - 2e_3)$은 $\psi$와 전역 위상만 다르고 확률도 같습니다.
:::

:::counterexample[확률은 같지만 전역 위상만 다른 것이 아닌 두 상태벡터]
큐비트의 상태벡터 $\psi = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\varphi = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$은 기준 측정의 확률이 모두 $\tfrac{1}{2}$로 같습니다. 그러나 $\langle \psi, \varphi \rangle = \tfrac{1}{2}(1 - 1) = 0$이므로 (3)의 (iii)에 의해 전역 위상만 다른 것이 아닙니다. (3)의 (iv)의 첫 문장의 역은 거짓입니다.

둘의 차이는 유니터리 사상을 쓴 뒤의 기준 측정에서 드러납니다. $\psi$, $\varphi$는 정규직교 기저 족을 이루므로 [[quantum-register|레지스터와 상태공간]]의 (3)의 (iii)에 의해 $T\psi = e_0$, $T\varphi = e_1$인 유니터리 사상 $T$가 있습니다. $T$를 쓴 뒤에 기준 측정을 하면 $\psi$에서는 $0$이, $\varphi$에서는 $1$이 확률 $1$로 나옵니다.
:::

:::counterexample[자리마다 다른 수를 곱하기]
$\psi = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$에서 $e_1$의 계수에만 $i$를 곱한 $\varphi = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$도 상태벡터이고 기준 측정의 확률이 같습니다. $\langle \psi, \varphi \rangle = \tfrac{1}{2}(1 - i)$의 절댓값은 $\tfrac{1}{\sqrt{2}}$이므로 전역 위상만 다른 것이 아니고, 직교하지도 않습니다.
:::

## 확인 질문

:::check[두 상태벡터 $\psi$, $\varphi$의 합 $\psi + \varphi$도 상태벡터일까요?]
대개 아닙니다. $\varphi = -\psi$이면 합은 $0$이어서 정규화할 수도 없습니다. $\lVert \psi + \varphi \rVert^2 = 2 + 2\operatorname{Re}\langle \psi, \varphi \rangle$이므로, 합이 상태벡터인 것은 정확히 $\operatorname{Re}\langle \psi, \varphi \rangle = -\tfrac{1}{2}$일 때입니다.
:::

:::check[$\psi$와 $\varphi$가 전역 위상만 다르고 $\chi$가 또 다른 상태벡터일 때, $\psi + \chi$와 $\varphi + \chi$는 절댓값 $1$인 스칼라배만큼만 다를까요?]
그렇지 않습니다. $\psi = e_0$, $\varphi = -e_0$, $\chi = e_1$이면 두 합은 $e_0 + e_1$과 $-e_0 + e_1$이고, 어느 하나도 다른 하나의 스칼라배가 아닙니다. 전역 위상은 벡터 전체에 곱할 때만 무시할 수 있습니다.
:::
