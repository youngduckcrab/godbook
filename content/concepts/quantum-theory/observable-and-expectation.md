---
title: 관측량과 기댓값
title_en: Observables and Expected Values
aliases: [observable, 관측 가능량, 관측량의 기댓값, 관측량의 분산, ±1 관측량, expected value of an observable]
kind: definition
field: quantum-theory
msc: ["81P15", "81P68"]
level: undergrad
summary: "자기수반 작용소를 관측량이라 하고, 고유공간으로의 직교사영들이 이루는 사영 측정과 맞대어 고윳값을 측정의 결과로 읽는다. 결과의 기댓값과 분산을 내적과 노름으로 구하고, 제곱이 항등사상인 관측량의 두 결과의 확률을 기댓값 하나로 적는다."
requires: [pauli-and-hadamard-operators, quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, complex-self-adjoint-map, unitary-map, eigenvalue-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, norm-in-complex-inner-product-space, discrete-probability-space, expectation, variance]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, Spectral theorem, Example 1, p.187; Lesson 11, Qubit tomography using Pauli measurements, pp.345–346; Lesson 14, Hermitian matrix observables, pp.404–405; Measurements from Pauli operations, pp.405–406"
    checked: original
    note: "출처는 에르미트 행렬을 관측량이라 할 때 서로 다른 고윳값을 결과로, 고유공간으로의 사영을 측정으로 삼는다고 정하고, 스펙트럼 정리에서 그 표현이 고윳값의 순서를 빼면 하나뿐이라고 적는다. (1)의 (i), (ii)와 같은 내용이다. pp.405–406 은 파울리 행렬이 정하는 측정의 결과가 +1 과 −1 이라고 적는다. (3)과 이어진다. p.187 은 I 를 기준 기저의 사영의 합과 |+⟩, |−⟩ 의 사영의 합으로 두 가지로 적는다. 반례 '같은 계수를 묶지 않으면 표현이 하나가 아닌 경우'와 같은 예이다. p.346 은 밀도행렬 ρ 에서 파울리 행렬을 잰 기댓값을 두 확률의 차이와 대각합으로 적는다. (2)의 기댓값과 이어진다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 Measurement, Observables, p.5; 17.3절 Magic square game, 각주 6, p.149"
    checked: original
    note: "출처는 서로 다른 실수 결과를 갖는 사영 측정을 행렬 하나로 적은 것을 관측량이라 하고, 결과의 기댓값을 관측량과 φφ^* 의 합성의 대각합으로 구한다. (2)의 기댓값과 같은 수이다. p.5 는 관측량과 에르미트 행렬이 서로 대응한다고 적고 파울리 행렬을 고윳값이 ±1 인 예로 든다. 각주 6 은 결과가 ±1 인 관측량을 합이 항등행렬인 두 사영의 차이로 쓴다. (3)의 (ii), (iii)과 이어진다."
  - ref: lomonaco-rosetta-stone
    loc: "4.4절 Observables, p.13; 4.7절 Expected values, pp.17–18; 4.8절, p.18"
    checked: original
    note: "4.4절은 자기수반 작용소를 관측량이라 하고 고윳값이 실수라고 적는다. 4.7절은 측정값의 평균을 ⟨α|A|α⟩ 로 정하고 고윳값과 확률의 곱의 합과 같음을 계산한다. (2)의 첫 두 식이다. 4.8절은 관측량의 불확정성을 측정한 고윳값의 표준편차로 정하고, A 에서 기댓값을 뺀 것의 제곱의 기댓값의 제곱근으로 적는다. (2)의 분산은 그 제곱이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, $\mathsf{I}$, 합성의 줄임 $ST$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정과 결과의 확률 $p_\psi$는 [[projective-measurement|사영 측정]]의 것이다. 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 고윳값, 고유벡터, 고유공간 $\operatorname{Ker}(A - \lambda\,\mathsf{I})$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 기댓값 $\mathbb{E}$는 [[expectation|기댓값]], 분산은 [[variance|분산]]의 것이다. $X$는 레지스터이다.

**관측량.** 자기수반인 $A \in L(\mathbb{C}^X, \mathbb{C}^X)$를 $X$의 **관측량**(observable)이라 한다. $A$의 고윳값 전체의 집합을 $\Lambda_A$로 쓰고, $\lambda \in \Lambda_A$마다 고유공간 $\operatorname{Ker}(A - \lambda\,\mathsf{I})$로의 직교사영을 $P_\lambda$로 쓴다. 아래 (1)의 (i)에 의해 $(P_\lambda)_{\lambda \in \Lambda_A}$는 $X$의 사영 측정이고 그 결과는 실수이다. 이 측정으로 재는 것을 **$A$를 잰다**고 한다.

**기댓값과 분산.** $\psi$가 $X$의 상태벡터이면 $(\Lambda_A, p_\psi)$는 이산 확률공간이다. 이 공간에서 결과 $\lambda$에 실수 $\lambda$를 대응시키는 확률변수의 기댓값과 분산을 $\psi$에서의 $A$의 **기댓값** $\mathbb{E}_\psi(A)$와 **분산** $\operatorname{Var}_\psi(A)$라 한다.

다음이 성립한다. 아래에서 $A$는 $X$의 관측량이고 $\psi$는 $X$의 상태벡터이다.

1. (관측량과 사영 측정)
   - (i) $\Lambda_A$는 공집합이 아닌 유한집합이고 그 원소는 모두 실수이다. $(P_\lambda)_{\lambda \in \Lambda_A}$는 사영 측정이고, 모든 $P_\lambda$는 $o$가 아니며, $A = \sum_{\lambda \in \Lambda_A} \lambda P_\lambda$이다.
   - (ii) (하나뿐인 표현) $\Lambda$가 실수의 유한집합이고 $(Q_\lambda)_{\lambda \in \Lambda}$가 $X$의 사영 측정이며, 모든 $Q_\lambda$가 $o$가 아니고 $A = \sum_{\lambda \in \Lambda} \lambda Q_\lambda$이면, $\Lambda = \Lambda_A$이고 모든 $\lambda \in \Lambda_A$에서 $Q_\lambda = P_\lambda$이다. 곧 $A$를 서로 다른 실수 $\lambda_1, \dots, \lambda_k$와 $o$가 아닌 직교사영의 사영 측정으로 $\lambda_1Q_1 + \cdots + \lambda_kQ_k$라 적는 방법은 번호를 붙이는 순서만 빼고 하나이다.
   - (iii) (결과에 실수를 붙이기) $(Q_a)_{a \in S}$가 $X$의 사영 측정이고 $a \in S$마다 실수 $\mu_a$가 정해져 있으면 $B = \sum_{a \in S} \mu_aQ_a$는 관측량이다. $\Lambda_B$는 $Q_a \ne o$인 $a$의 $\mu_a$ 전체이고, $\lambda \in \Lambda_B$에 대한 직교사영은 $\mu_a = \lambda$인 $Q_a$들의 합이다. $\mathbb{E}_\psi(B) = \sum_{a \in S} \mu_a \lVert Q_a\psi \rVert^2$이다.
2. (기댓값과 분산의 계산) $\mu = \mathbb{E}_\psi(A)$로 두면
   $$
   \begin{aligned}
   \mathbb{E}_\psi(A) &= \sum_{\lambda \in \Lambda_A} \lambda \lVert P_\lambda\psi \rVert^2 \\
   &= \langle A\psi, \psi \rangle, \\
   \operatorname{Var}_\psi(A) &= \lVert (A - \mu\,\mathsf{I})\psi \rVert^2 \\
   &= \lVert A\psi \rVert^2 - \mu^2
   \end{aligned}
   $$
   이다.
3. (결과가 $1$과 $-1$인 관측량) $AA = \mathsf{I}$인 관측량 $A$를 **$\pm 1$ 관측량**이라 한다.
   - (i) $A$가 $\pm 1$ 관측량인 것은 정확히 $\Lambda_A \subseteq \{1, -1\}$일 때이다. 이때 $A$는 유니터리 사상이다.
   - (ii) $A$가 $\pm 1$ 관측량이면 $P_+ = \tfrac{1}{2}(\mathsf{I} + A)$와 $P_- = \tfrac{1}{2}(\mathsf{I} - A)$는 직교사영이고, $P_+ + P_- = \mathsf{I}$, $A = P_+ - P_-$이다. 곧 $(P_+, P_-)$는 결과가 $1$, $-1$인 사영 측정이다. $\operatorname{Ran} P_+ = \operatorname{Ker}(A - \mathsf{I})$이고 $\operatorname{Ran} P_- = \operatorname{Ker}(A + \mathsf{I})$이므로, 이것은 $A$를 재는 것과 같고 고윳값이 아닌 결과가 있으면 그 직교사영이 $o$일 뿐이다. 결과가 $1$일 확률과 $-1$일 확률은 각각
     $$
     \begin{aligned}
     \lVert P_+\psi \rVert^2 &= \tfrac{1}{2}\bigl(1 + \langle A\psi, \psi \rangle\bigr), \\
     \lVert P_-\psi \rVert^2 &= \tfrac{1}{2}\bigl(1 - \langle A\psi, \psi \rangle\bigr)
     \end{aligned}
     $$
     이다. 따라서 $-1 \le \langle A\psi, \psi \rangle \le 1$이고 $\operatorname{Var}_\psi(A) = 1 - \langle A\psi, \psi \rangle^2$이다.
   - (iii) $Q$, $R$가 직교사영이고 $Q + R = \mathsf{I}$이면 $B = Q - R$는 $\pm 1$ 관측량이고, $\tfrac{1}{2}(\mathsf{I} + B) = Q$, $\tfrac{1}{2}(\mathsf{I} - B) = R$이다.
4. (분산이 $0$일 때) $\operatorname{Var}_\psi(A) = 0$인 것은 정확히 $\psi$가 $A$의 고유벡터일 때이다. 이때 $\psi$가 속하는 고윳값은 $\mathbb{E}_\psi(A)$이고, $A$를 재면 확률 $1$로 이 값이 나온다.
:::

:::english
Registers, $\mathsf{I}$ and $ST$ are as in the entry on registers and state spaces; orthogonal projections, state vectors, projective measurements and the probabilities $p_\psi$ are as in the preceding entries. $X$ is a register.

**Observables.** A self-adjoint $A \in L(\mathbb{C}^X, \mathbb{C}^X)$ is called an **observable** of $X$. Write $\Lambda_A$ for the set of all eigenvalues of $A$, and for $\lambda \in \Lambda_A$ write $P_\lambda$ for the orthogonal projection onto the eigenspace $\operatorname{Ker}(A - \lambda\,\mathsf{I})$. By (1)(i) below, $(P_\lambda)_{\lambda \in \Lambda_A}$ is a projective measurement of $X$ whose outcomes are real numbers. Measuring by it is called **measuring $A$**.

**Expected value and variance.** For a state vector $\psi$ of $X$, $(\Lambda_A, p_\psi)$ is a discrete probability space. The expected value and the variance of the random variable on it that sends the outcome $\lambda$ to the real number $\lambda$ are called the **expected value** $\mathbb{E}_\psi(A)$ and the **variance** $\operatorname{Var}_\psi(A)$ of $A$ in $\psi$.

Let $A$ be an observable of $X$ and $\psi$ a state vector of $X$.

1. (Observables and projective measurements)
   - (i) $\Lambda_A$ is a nonempty finite set of real numbers. $(P_\lambda)_{\lambda \in \Lambda_A}$ is a projective measurement, no $P_\lambda$ is $o$, and $A = \sum_{\lambda \in \Lambda_A} \lambda P_\lambda$.
   - (ii) (Uniqueness) If $\Lambda$ is a finite set of real numbers, $(Q_\lambda)_{\lambda \in \Lambda}$ is a projective measurement of $X$ with no $Q_\lambda$ equal to $o$, and $A = \sum_{\lambda \in \Lambda} \lambda Q_\lambda$, then $\Lambda = \Lambda_A$ and $Q_\lambda = P_\lambda$ for all $\lambda \in \Lambda_A$. So there is only one way, up to the order of the numbering, to write $A$ as $\lambda_1Q_1 + \cdots + \lambda_kQ_k$ with distinct real numbers $\lambda_1, \dots, \lambda_k$ and a projective measurement by nonzero projections.
   - (iii) (Attaching real numbers to outcomes) If $(Q_a)_{a \in S}$ is a projective measurement of $X$ and $\mu_a$ is a real number for each $a \in S$, then $B = \sum_{a \in S} \mu_aQ_a$ is an observable. $\Lambda_B$ consists of the $\mu_a$ with $Q_a \ne o$, and the projection for $\lambda \in \Lambda_B$ is the sum of the $Q_a$ with $\mu_a = \lambda$. Moreover $\mathbb{E}_\psi(B) = \sum_{a \in S} \mu_a \lVert Q_a\psi \rVert^2$.
2. (Computing the expected value and the variance) With $\mu = \mathbb{E}_\psi(A)$, $\mathbb{E}_\psi(A) = \sum_{\lambda \in \Lambda_A} \lambda \lVert P_\lambda\psi \rVert^2 = \langle A\psi, \psi \rangle$ and $\operatorname{Var}_\psi(A) = \lVert (A - \mu\,\mathsf{I})\psi \rVert^2 = \lVert A\psi \rVert^2 - \mu^2$.
3. (Observables with outcomes $1$ and $-1$) An observable $A$ with $AA = \mathsf{I}$ is called a **$\pm 1$ observable**.
   - (i) $A$ is a $\pm 1$ observable exactly when $\Lambda_A \subseteq \{1, -1\}$. Then $A$ is a unitary map.
   - (ii) If $A$ is a $\pm 1$ observable, then $P_+ = \tfrac{1}{2}(\mathsf{I} + A)$ and $P_- = \tfrac{1}{2}(\mathsf{I} - A)$ are orthogonal projections with $P_+ + P_- = \mathsf{I}$ and $A = P_+ - P_-$. So $(P_+, P_-)$ is a projective measurement with outcomes $1$, $-1$. Since $\operatorname{Ran} P_+ = \operatorname{Ker}(A - \mathsf{I})$ and $\operatorname{Ran} P_- = \operatorname{Ker}(A + \mathsf{I})$, it is the same as measuring $A$, except that the projection of an outcome which is not an eigenvalue is $o$. The probabilities of the outcomes $1$ and $-1$ are $\tfrac{1}{2}(1 + \langle A\psi, \psi \rangle)$ and $\tfrac{1}{2}(1 - \langle A\psi, \psi \rangle)$. Hence $-1 \le \langle A\psi, \psi \rangle \le 1$ and $\operatorname{Var}_\psi(A) = 1 - \langle A\psi, \psi \rangle^2$.
   - (iii) If $Q$, $R$ are orthogonal projections with $Q + R = \mathsf{I}$, then $B = Q - R$ is a $\pm 1$ observable, $\tfrac{1}{2}(\mathsf{I} + B) = Q$ and $\tfrac{1}{2}(\mathsf{I} - B) = R$.
4. (Zero variance) $\operatorname{Var}_\psi(A) = 0$ exactly when $\psi$ is an eigenvector of $A$. Then $\psi$ belongs to the eigenvalue $\mathbb{E}_\psi(A)$, and measuring $A$ gives this value with probability $1$.
:::

## 직관

사영 측정의 결과에는 아무 이름이나 붙일 수 있습니다. 결과마다 실수를 붙이면 평균을 낼 수 있고, 실수와 직교사영을 곱해 더한 작용소 하나에 측정 전체를 담을 수 있습니다. 이렇게 얻는 작용소가 바로 자기수반 작용소이고, 스펙트럼 정리는 자기수반 작용소가 모두 이렇게 얻어진다고 말합니다. 작용소를 보면 고윳값이 결과이고 고유공간이 그 결과를 묻는 부분공간입니다.

편리한 점은 평균을 구할 때 고윳값을 찾지 않아도 된다는 것입니다. $\langle A\psi, \psi \rangle$ 하나를 계산하면 됩니다. 분산도 $\psi$를 $A - \mu\,\mathsf{I}$로 보낸 벡터의 길이의 제곱입니다. $\psi$가 고유벡터이면 이 벡터가 $0$이므로 결과가 흔들리지 않습니다.

결과가 $1$과 $-1$ 둘뿐이면 평균 하나가 두 확률을 모두 정합니다. 둘을 더하면 $1$이고 빼면 평균이기 때문입니다.

"$A$를 잰다"는 것은 $\psi$에 $A$를 쓰는 것과 다른 일입니다. $A\psi$는 측정 뒤 상태벡터와 다를 수 있고, 노름이 $1$이 아닐 수도 있습니다.

## 증명

:::idea
$A = \sum_a \lambda_a\,b_ab_a^*$로 쓰고 $\lambda_a$가 같은 항을 묶으면 고유공간으로의 직교사영이 나온다. 표현이 하나뿐인 것은 사영 측정의 직교사영들이 서로를 지운다는 데서 나온다. 기댓값과 분산은 $\lambda$와 $(\lambda - \mu)^2$을 계수로 하는 합이다.
:::

:::hint
(1)의 (ii)에서 $Av = \lambda v$인 $v$에 $Q_\kappa$를 써 본다. $\kappa$는 $\lambda$와 다른 수이다.
:::

:::hint
$(A - \mu\,\mathsf{I})(A - \mu\,\mathsf{I})$를 $P_\lambda$의 합으로 써 본다.
:::

:::proof
사영 측정의 번호는 "사영 측정의 (1)"처럼 적고, 두 벡터가 정하는 작용소와 직교사영의 번호는 "작용소의 (5)"처럼 적는다.

**(1)** (i) 작용소의 (6)에 의해 $\mathbb{C}^X$의 정규직교 기저 족 $(b_a)_{a \in S}$와 실수 $\lambda_a$가 있어 $A = \sum_{a \in S} \lambda_a\,b_ab_a^*$이고 $Ab_a = \lambda_ab_a$이다. $\lambda \in \mathbb{C}$이고 $v = \sum_{a \in S} c_ab_a$이면
$$
(A - \lambda\,\mathsf{I})v = \sum_{a \in S} (\lambda_a - \lambda)c_ab_a
$$
이다. 이것이 $0$인 것은 정확히 $\lambda_a \ne \lambda$인 모든 $a$에서 $c_a = 0$일 때이다. 그러므로 $\operatorname{Ker}(A - \lambda\,\mathsf{I})$는 $\lambda_a = \lambda$인 $b_a$들이 정규직교 기저 족을 이루는 부분공간이다. 체 위의 고윳값과 대각화의 (1)의 (ii)에 의해 $\Lambda_A = \{\lambda_a : a \in S\}$이고, 이것은 공집합이 아닌 실수의 유한집합이다. $\lambda \in \Lambda_A$이면 작용소의 (5)의 (ii)에 의해
$$
P_\lambda = \sum_{a \in S,\, \lambda_a = \lambda} b_ab_a^*
$$
이고, 고유공간이 $\{0\}$이 아니므로 $P_\lambda \ne o$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)에 의해 $\sum_{\lambda \in \Lambda_A} P_\lambda = \sum_{a \in S} b_ab_a^* = \mathsf{I}$이고 $\sum_{\lambda \in \Lambda_A} \lambda P_\lambda = \sum_{a \in S} \lambda_a\,b_ab_a^* = A$이다.

(ii) $\kappa, \lambda \in \Lambda$이고 $\kappa \ne \lambda$이면 사영 측정의 (1)에 의해 $Q_\kappa Q_\lambda = o$이다. 따라서
$$
AQ_\lambda = Q_\lambda A = \lambda Q_\lambda
$$
이다. $\lambda \in \Lambda$이면 $Q_\lambda \ne o$이므로 $Q_\lambda w \ne 0$인 $w$가 있고, $AQ_\lambda w = \lambda Q_\lambda w$이므로 $\lambda \in \Lambda_A$이다. 거꾸로 $\lambda \in \Lambda_A$이고 $Av = \lambda v$라 하자. $\kappa \in \Lambda$이면 $\kappa Q_\kappa v = Q_\kappa Av = \lambda Q_\kappa v$이므로, $\kappa \ne \lambda$이면 $Q_\kappa v = 0$이다. $v = \sum_{\kappa \in \Lambda} Q_\kappa v$이므로, $\lambda \notin \Lambda$이면 $v = 0$이 되어 $\lambda$가 고윳값이라는 것에 어긋난다. 그러므로 $\lambda \in \Lambda$이고 $v = Q_\lambda v$이다. 곧 $\Lambda = \Lambda_A$이고 $\operatorname{Ker}(A - \lambda\,\mathsf{I}) \subseteq \operatorname{Ran} Q_\lambda$이다. 위의 식에 의해 반대쪽 포함도 성립하므로 $\operatorname{Ran} Q_\lambda = \operatorname{Ker}(A - \lambda\,\mathsf{I})$이고, 작용소의 (5)의 (i)에 의해 $Q_\lambda = P_\lambda$이다.

(iii) $Q_a$는 자기수반이고 $\mu_a$는 실수이므로 자기수반사상의 합과 실수배에 관한 복소 자기수반사상과 에르미트 행렬의 (6)에 의해 $B$는 자기수반이다. $\Lambda = \{\mu_a : a \in S,\ Q_a \ne o\}$로 두고 $\lambda \in \Lambda$마다 $R_\lambda = \sum_{a \in S,\, \mu_a = \lambda} Q_a$로 두자. 사영 측정의 (1)에 의해 $R_\lambda$는 직교사영이고, $Q_a \ne o$이고 $\mu_a = \lambda$인 $a$에서 $Q_aR_\lambda = Q_a \ne o$이므로 $R_\lambda \ne o$이다. $\mu_a \notin \Lambda$이면 $Q_a = o$이므로 $\sum_{\lambda \in \Lambda} R_\lambda = \sum_{a \in S} Q_a = \mathsf{I}$이고 $\sum_{\lambda \in \Lambda} \lambda R_\lambda = B$이다. $\mathsf{I} \ne o$이므로 $\Lambda$는 공집합이 아니고, $(R_\lambda)_{\lambda \in \Lambda}$는 사영 측정이다. (ii)에 의해 $\Lambda = \Lambda_B$이고 $R_\lambda$가 $B$의 직교사영이다. 기댓값의 식은 (2)에서 나온다. $\mathbb{E}_\psi(B) = \langle B\psi, \psi \rangle = \sum_{a \in S} \mu_a \langle Q_a\psi, \psi \rangle$이고 $\langle Q_a\psi, \psi \rangle = \lVert Q_a\psi \rVert^2$이기 때문이다. (2)의 증명은 (iii)을 쓰지 않는다.

**(2)** $(\Lambda_A, p_\psi)$는 사영 측정의 (2)에 의해 [[discrete-probability-space|이산 확률공간]]이고 $\Lambda_A$는 유한집합이다. 기댓값의 (3)의 (iii)에 의해 기댓값은 $\sum_{\lambda \in \Lambda_A} \lambda\,p_\psi(\lambda)$이고, $p_\psi(\lambda) = \langle P_\lambda\psi, \psi \rangle$이므로 이것은 $\langle \sum_{\lambda \in \Lambda_A} \lambda P_\lambda\psi, \psi \rangle = \langle A\psi, \psi \rangle$이다.

분산은 [[variance|분산]]의 (1)의 (ii)에 의해 있고, 정의와 기댓값의 (3)의 (iii)에 의해 $\sum_{\lambda \in \Lambda_A} (\lambda - \mu)^2p_\psi(\lambda)$이다. $A_0 = A - \mu\,\mathsf{I} = \sum_{\lambda \in \Lambda_A} (\lambda - \mu)P_\lambda$는 자기수반이고, 서로 다른 $P_\lambda$의 합성이 $o$이므로 $A_0A_0 = \sum_{\lambda \in \Lambda_A} (\lambda - \mu)^2P_\lambda$이다. 따라서
$$
\begin{aligned}
\lVert A_0\psi \rVert^2 &= \langle A_0A_0\psi, \psi \rangle \\
&= \sum_{\lambda \in \Lambda_A} (\lambda - \mu)^2 \langle P_\lambda\psi, \psi \rangle
\end{aligned}
$$
이고 이것이 분산이다. 또 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (5)에 의해 $\lVert A\psi - \mu\psi \rVert^2 = \lVert A\psi \rVert^2 + \mu^2 - 2\mu \operatorname{Re} \langle A\psi, \psi \rangle = \lVert A\psi \rVert^2 - \mu^2$이다.

**(3)** (i) $AA = \mathsf{I}$이고 $\lambda \in \Lambda_A$, $Av = \lambda v$, $v \ne 0$이면 $v = AAv = \lambda^2v$이므로 $\lambda^2 = 1$이고 $\lambda \in \{1, -1\}$이다. 거꾸로 $\Lambda_A \subseteq \{1, -1\}$이면 $AA = \sum_{\lambda \in \Lambda_A} \lambda^2P_\lambda = \sum_{\lambda \in \Lambda_A} P_\lambda = \mathsf{I}$이다. 이때 $A^*A = AA = \mathsf{I}$이므로 유니터리 사상의 (5)에 의해 $A$는 유니터리 사상이다.

(ii) $P_+$와 $P_-$는 자기수반이고 $P_+P_+ = \tfrac{1}{4}(\mathsf{I} + 2A + AA) = P_+$, $P_-P_- = \tfrac{1}{4}(\mathsf{I} - 2A + AA) = P_-$이다. 작용소의 (5)의 (i)에 의해 둘은 직교사영이고, 합은 $\mathsf{I}$, 차는 $A$이다. 같은 (i)에 의해 $v \in \operatorname{Ran} P_+$인 것은 정확히 $P_+v = v$일 때, 곧 $Av = v$일 때이고, 마찬가지로 $v \in \operatorname{Ran} P_-$인 것은 정확히 $Av = -v$일 때이다. 확률은 $\lVert P_\pm\psi \rVert^2 = \langle P_\pm\psi, \psi \rangle = \tfrac{1}{2}(1 \pm \langle A\psi, \psi \rangle)$이고, 확률은 $0$ 이상이므로 $-1 \le \langle A\psi, \psi \rangle \le 1$이다. $A$는 유니터리 사상이므로 $\lVert A\psi \rVert = 1$이고, 분산의 식은 (2)에서 나온다.

(iii) 사영 측정의 (1)에 의해 $QR = RQ = o$이므로 $BB = QQ + RR = Q + R = \mathsf{I}$이다. $B$는 자기수반이고, $\mathsf{I} + B = 2Q$, $\mathsf{I} - B = 2R$이다.

**(4)** (2)에 의해 $\operatorname{Var}_\psi(A) = 0$인 것은 정확히 $A\psi = \mu\psi$일 때이다. $\psi \ne 0$이므로 이때 $\psi$는 $\mu$에 속하는 고유벡터이다. 거꾸로 $\psi$가 고윳값 $\lambda$에 속하는 고유벡터이면 $\mu = \langle \lambda\psi, \psi \rangle = \lambda$이므로 $A\psi = \mu\psi$이다. 이때 $\psi$는 $\mu$에 대한 고유공간의 원소이므로 $P_\mu\psi = \psi$이고 $p_\psi(\mu) = 1$이다.
:::

## 예시와 반례

:::example[같은 상태벡터에서 두 관측량의 기댓값]
큐비트의 상태벡터 $\psi = \tfrac{1}{5}(3e_0 + 4e_1)$을 봅시다. [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)에 의해 $\mathsf{X}$와 $\mathsf{Z}$는 $\pm 1$ 관측량입니다. $\langle \mathsf{Z}\psi, \psi \rangle = \tfrac{9}{25} - \tfrac{16}{25} = -\tfrac{7}{25}$입니다. (3)에 의해 결과 $1$의 확률은 $\tfrac{1}{2} \cdot \tfrac{18}{25} = \tfrac{9}{25}$이고 분산은 $1 - \tfrac{49}{625} = \tfrac{576}{625}$입니다. $\mathsf{X}\psi = \tfrac{1}{5}(4e_0 + 3e_1)$이므로 $\langle \mathsf{X}\psi, \psi \rangle = \tfrac{24}{25}$이고 $\mathsf{X}$의 분산은 $1 - \tfrac{576}{625} = \tfrac{49}{625}$입니다.
:::

:::example[고유공간의 차원이 둘인 관측량]
$X = \{1, 2, 3\}$이고 $A = 2\,e_1e_1^* + 2\,e_2e_2^* + 5\,e_3e_3^*$라 합시다. $\Lambda_A = \{2, 5\}$이고 $P_2 = e_1e_1^* + e_2e_2^*$, $P_5 = e_3e_3^*$입니다. $\psi = \tfrac{1}{\sqrt{3}}(e_1 + e_2 + e_3)$에서 $A$를 재면 확률 $\tfrac{2}{3}$로 $2$, 확률 $\tfrac{1}{3}$로 $5$가 나오고 기댓값은 $3$입니다. $3$은 $A$의 고윳값이 아니므로 결과로 나오지 않습니다. 결과가 $2$이면 측정 뒤 상태벡터는 $\tfrac{1}{\sqrt{2}}(e_1 + e_2)$입니다. $(e_1, e_2, e_3)$으로 재면 결과 $1$과 $2$가 갈라지지만, $A$를 재면 둘이 갈라지지 않습니다.
:::

:::counterexample[같은 계수를 묶지 않으면 표현이 하나가 아닌 경우]
큐비트에서 $b_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이면 $\mathsf{I} = e_0e_0^* + e_1e_1^* = b_0b_0^* + b_1b_1^*$입니다. 두 표현은 모두 실수 $1$을 두 번 쓴 것이고 직교사영이 서로 다릅니다. (1)의 (ii)에서 실수들이 서로 다르다는 조건을 빼면 이렇게 표현이 여럿일 수 있습니다. 조건을 지킨 표현은 $\mathsf{I} = 1 \cdot \mathsf{I}$ 하나입니다.
:::

:::counterexample[평균으로 읽을 수 없는 내적]
파울리 작용소와 아다마르 작용소의 $\mathsf{S}$는 유니터리 사상이지만 자기수반이 아닙니다. $\langle \mathsf{S}e_1, e_1 \rangle = i$는 실수가 아니므로 확률변수의 평균으로 읽을 수 없습니다.
:::

## 확인 질문

:::check[모든 상태벡터에서 기댓값이 $0$인 관측량은 $o$뿐일까요?]
그렇습니다. $\lambda \in \Lambda_A$이고 $\psi$가 $\lambda$에 속하는 고유벡터인 상태벡터이면 기댓값은 $\lambda$이므로 $\lambda = 0$입니다. 따라서 $\Lambda_A = \{0\}$이고 $A = 0 \cdot P_0 = o$입니다.
:::

:::check[$\mathsf{I}$는 $\pm 1$ 관측량일까요?]
그렇습니다. $\mathsf{I}\,\mathsf{I} = \mathsf{I}$이기 때문입니다. $P_+ = \mathsf{I}$, $P_- = o$이고, 어떤 상태벡터에서도 확률 $1$로 결과 $1$이 나옵니다. 고윳값 전체의 집합은 $\{1\}$입니다.
:::
