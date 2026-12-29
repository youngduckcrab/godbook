---
title: 위상 추정
title_en: Phase Estimation
aliases: [phase estimation, quantum phase estimation, 양자 위상 추정, 고윳값 추정, eigenvalue estimation]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "유니터리 사상 U 의 고유벡터가 주어졌을 때 그 고윳값의 편각을 재는 방법을 다룬다. 결과의 확률을 식으로 구하고, 참값에 가장 가까운 결과가 나올 확률이 4/π² 이상임을 증명한다. 고유벡터의 일차결합을 넣으면 확률이 어떻게 섞이는지와, 제어된 거듭제곱으로 된 회로도 보인다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, joint-register, partial-measurement-of-a-joint-register, pauli-and-hadamard-operators, quantum-circuit, controlled-gates, quantum-fourier-transform, quantum-fourier-transform-circuit, unitary-map, complex-adjoint-map, eigenvalue-over-a-field, complex-finite-sum, modulus-of-complex-number, addition-law-of-complex-exponential, polar-form, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, trigonometric-values-and-pi-estimates, mean-value-theorem, floor-function, division-theorem]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.2절, General procedure and analysis, A special case, Bounding the probabilities, pp.209–213; 7.3절, p.226"
    checked: original
    note: "회로(p.210 그림 7.14)와 확률의 식(p.211)이 같다. 제어된 U 를 모두 2^m − 1 번 쓴다는 셈((7)의 (iii))은 p.209, 위상이 눈금과 꼭 맞는 경우((3)의 (i))는 pp.210–211 에 있다. (4)와 (5)의 어림은 pp.212–213 의 두 사실에 해당한다. 출처는 원의 호와 현의 길이를 그림으로 비교하고, 이 항목은 사인의 어림으로 바꾸어 아래쪽 어림을 평균값 정리로 증명한다. (5)의 마지막 문장이 p.213 의 1/4 이다. 출처는 레지스터를 m 큐비트로 두고 0 ≤ θ < 1 로 잡으며, 여기서는 (1)–(6)을 ℤ_N 과 모든 실수 θ 에 대하여 적는다. 고유벡터의 일차결합을 넣는 (6)은 p.226 에 위수 찾기의 경우로 있다. 예시 '눈금이 넷이고 θ 가 1/3 인 경우'와 확인 질문 '$U = \\mathsf{T}$, $w = e_1$, $N = 4$이면 결과 $0$과 $1$의 확률에 대해 무엇을 말할 수 있을까요?'처럼 N = 4 인 경우의 확률을 출처는 p.200 의 그림 7.10 으로 보인다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "5절 A Scenario for Estimating Arbitrary Phases, pp.10–11; 6절 The Order-Finding Problem, p.13"
    checked: original
    note: "p.11 의 식 (5.2)–(5.4)가 (4)의 4/π² 의 어림이다. 고유벡터의 일차결합을 넣어도 고유벡터를 골라 넣은 것과 같은 확률이 나온다는 설명이 p.13 에 위수 찾기의 경우로 있고, (6)과 같은 내용이다."
  - ref: de-wolf-quantum-computing
    loc: "4.6절 Application: phase estimation, pp.33–34"
    checked: original
    note: "절차와 회로, 제어된 U 를 모두 2ⁿ − 1 번 쓴다는 셈((7)의 (iii))이 있다. 위상이 정확히 적히지 않는 경우의 계산은 생략한다고 적는다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/examples/QPE.v:879 QPE_semantics_simplified; examples/shor/QPEGeneral.v:56 sin_PIx_ge_2x, :105 QPE_semantics_full"
    checked: original
    note: "위상이 정확히 적히는 경우에 결과가 하나로 정해진다는 것((3)의 (i))과, 가장 가까운 결과가 나올 확률이 4/π² 이상이라는 것((4)의 (i))을 큐비트의 레지스터에서 형식 증명한다. 뒤의 것은 이 항목처럼 사인의 어림을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, $e_x$, 작용소, 줄임 $ST$, $\mathsf{I}$, 정규직교 족, 전단사가 주는 $U_\theta$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사건의 확률은 [[projective-measurement|사영 측정]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 한쪽 레지스터만 재는 것은 [[partial-measurement-of-a-joint-register|합친 레지스터의 부분 측정]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. $\mathbb{Z}_N$의 $e_j = e_{[j]}$와 $\mathsf{F}_N$은 [[quantum-fourier-transform|양자 푸리에 변환]], 비트열을 이진수로 읽는 $\operatorname{val}$과 $\beta$, $\mathsf{Q}_m$은 [[quantum-fourier-transform-circuit|푸리에 변환의 회로]], $C(U)$는 [[controlled-gates|제어 게이트]], 양자 회로와 $V_c$, 자리에 놓은 작용소는 [[quantum-circuit|양자 회로와 게이트]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다.

$N$이 자연수, $Y$가 레지스터이고 $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 유니터리 사상이라 하자. $Y$는 큐비트들로 되어 있지 않아도 된다.

**거듭제곱을 고르는 사상.** $\mathbb{C}^{\mathbb{Z}_N \times Y}$의 작용소
$$
\Lambda_N(U) = \sum_{x=0}^{N-1} e_xe_x^* \otimes U^x
$$
를 둔다. 곧 $0 \le x \le N - 1$인 정수 $x$와 $v \in \mathbb{C}^Y$에서 $\Lambda_N(U)(e_x \otimes v) = e_x \otimes U^xv$이다. $x$는 이 범위의 정수로 읽는다.

**위상 추정.** 작용소
$$
\begin{aligned}
&E_N(U) \\
&\quad = (\mathsf{F}_N^* \otimes \mathsf{I})\, \Lambda_N(U)\, (\mathsf{F}_N \otimes \mathsf{I})
\end{aligned}
$$
를 $U$의 **위상 추정 사상**이라 한다. $v$가 $Y$의 상태벡터일 때 $E_N(U)(e_0 \otimes v)$에서 $\mathbb{Z}_N$을 기준 측정으로 재는 것을 $v$로 하는 **위상 추정**(phase estimation)이라 하고, $k$를 $0 \le k \le N - 1$인 정수라 할 때 $[k]$가 나오는 것을 "결과가 $k$이다"라고 한다.

**위상이 정하는 벡터와 확률.** 실수 $\theta$와 정수 $k$에 대하여
$$
\begin{aligned}
h_\theta([k]) &= \frac{1}{N} \sum_{x=0}^{N-1} \exp\bigl( 2\pi ix ( \theta - \tfrac{k}{N} ) \bigr), \\
q_\theta(k) &= |h_\theta([k])|^2
\end{aligned}
$$
으로 둔다. $k$를 $k + N$으로 바꾸어도 첫 식의 오른쪽이 같으므로 $h_\theta \in \mathbb{C}^{\mathbb{Z}_N}$이 정해진다.

다음이 성립한다. 아래에서 $\theta$는 실수이고 $k$는 정수이다.

1. (유니터리) $\Lambda_N(U)$와 $E_N(U)$는 유니터리 사상이다.
2. (고유벡터) $U$의 고윳값은 $0 \le \theta < 1$인 실수 $\theta$ 하나로 $\exp(2\pi i\theta)$로 쓰인다. $\theta$가 실수이고 $w$가 $Uw = \exp(2\pi i\theta)w$인 $Y$의 상태벡터이면
   $$
   E_N(U)(e_0 \otimes w) = h_\theta \otimes w
   $$
   이고, $w$로 하는 위상 추정에서 결과가 $k$일 확률은 $q_\theta(k)$이다. 모든 실수 $\theta$에서 $h_\theta$는 $\mathbb{Z}_N$의 상태벡터이고, 따라서 $\sum_{k=0}^{N-1} q_\theta(k) = 1$이다.
3. (확률의 값) $s = \theta - \tfrac{k}{N}$이라 하자.
   - (i) $s$가 정수이면 $q_\theta(k) = 1$이다. 따라서 $\theta = \tfrac{j}{N}$인 정수 $j$가 있으면 $h_\theta = e_j$이다.
   - (ii) $s$가 정수가 아니면 $\sin(\pi s) \ne 0$이고
     $$
     q_\theta(k) = \frac{(\sin(\pi Ns))^2}{N^2 (\sin(\pi s))^2}
     $$
     이다.
4. (가까운 결과)
   - (i) $\bigl| \theta - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$인 정수 $z$가 있으면
     $$
     q_\theta(k) \ge \frac{4}{\pi^2}
     $$
     이다.
   - (ii) 모든 실수 $\theta$에 대하여 (i)의 조건을 만족하는 정수 $k$, $z$가 $0 \le k \le N - 1$에서 있다.
5. (먼 결과) $z$가 정수이고 $\delta = \bigl| \theta - \tfrac{k}{N} - z \bigr|$가 $0 < \delta \le \tfrac{1}{2}$을 만족하면 $q_\theta(k) \le \tfrac{1}{4N^2\delta^2}$이다. 특히 모든 정수 $z$에서 $\bigl| \theta - \tfrac{k}{N} - z \bigr| \ge \tfrac{1}{N}$이면 $q_\theta(k) \le \tfrac{1}{4}$이다.
6. (고유벡터의 일차결합) $K$가 유한집합이고 $(w_c)_{c \in K}$가 $\mathbb{C}^Y$의 정규직교 족이며 $c \in K$마다 $\theta_c$가 $Uw_c = \exp(2\pi i\theta_c)w_c$인 실수라 하자. $v = \sum_{c \in K} \alpha_cw_c$가 $Y$의 상태벡터라 하자($\alpha_c \in \mathbb{C}$).
   - (i) $E_N(U)(e_0 \otimes v) = \sum_{c \in K} \alpha_c\, h_{\theta_c} \otimes w_c$이고, $v$로 하는 위상 추정에서 결과가 $k$일 확률은 $\sum_{c \in K} |\alpha_c|^2\, q_{\theta_c}(k)$이다.
   - (ii) $K' \subseteq K$, $S \subseteq \{0, 1, \dots, N - 1\}$이고, 모든 $c \in K'$에 대하여 $\bigl| \theta_c - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$인 $k \in S$와 정수 $z$가 있다고 하자. 그러면 결과가 $S$에 속할 확률은 $\tfrac{4}{\pi^2} \sum_{c \in K'} |\alpha_c|^2$ 이상이다.
7. (회로) $m$이 자연수이고 $N = 2^m$이라 하자. $m$ 큐비트와 $Y$를 합친 $\mathbb{Z}_2^m \times Y$에서 다음을 차례로 쓰는 양자 회로를 $c$라 하자. $1 \le l \le m$인 자리 $(l)$마다 $\mathsf{H}$를 놓고, $1 \le l \le m$인 $l$마다 $C(U^{2^{m-l}})$을 자리 $(l, m + 1)$에 놓고, 앞의 $m$개의 자리에 $\mathsf{Q}_m^*$를 정하는 푸리에 변환의 회로의 (4)의 (ii)의 회로를 놓는다.
   - (i) 자리에 놓은 $m$개의 $C(U^{2^{m-l}})$의 곱은 모든 $x \in \mathbb{Z}_2^m$, $v \in \mathbb{C}^Y$에서 $e_x \otimes v$를 $e_x \otimes U^{\operatorname{val}(x)}v$로 보낸다.
   - (ii) 모든 $v \in \mathbb{C}^Y$에서 $(U_\beta \otimes \mathsf{I})V_c(e_0 \otimes v) = E_N(U)(e_0 \otimes v)$이다. 따라서 $v$가 상태벡터일 때 $V_c(e_0 \otimes v)$에서 앞의 $m$ 큐비트를 기준 측정으로 재어 $x$를 얻을 확률은 $v$로 하는 위상 추정에서 결과가 $\operatorname{val}(x)$일 확률이다.
   - (iii) $c$의 크기는 $2m + \tfrac{m(m+1)}{2} + \lfloor \tfrac{m}{2} \rfloor$이다. $C(U^{2^{m-l}})$을 $C(U)$ $2^{m-l}$개로 바꾸면 $C(U)$를 모두 $2^m - 1$번 쓴다.
:::

:::english
Registers, $\otimes$, state vectors, measurement of one of two joined registers, $\mathsf{F}_N$ and $e_j = e_{[j]}$ in $\mathbb{Z}_N$, $\operatorname{val}$, $\beta$, $\mathsf{Q}_m$, $C(U)$ and circuits $c$ with their operators $V_c$ are as in the entries on these notions. Let $N$ be a positive integer, $Y$ a register (not necessarily made of qubits) and $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ unitary.

**Selecting a power.** $\Lambda_N(U) = \sum_{x=0}^{N-1} e_xe_x^* \otimes U^x$, so that $\Lambda_N(U)(e_x \otimes v) = e_x \otimes U^xv$ for integers $0 \le x \le N - 1$.

**Phase estimation.** Put $E_N(U) = (\mathsf{F}_N^* \otimes \mathsf{I})\, \Lambda_N(U)\, (\mathsf{F}_N \otimes \mathsf{I})$. For a state vector $v$ of $Y$, measuring $\mathbb{Z}_N$ in the standard basis in $E_N(U)(e_0 \otimes v)$ is **phase estimation** with $v$; for $0 \le k \le N - 1$ we say that the outcome is $k$ when $[k]$ is obtained.

**Vectors and probabilities given by a phase.** For real $\theta$ and integers $k$ put $h_\theta([k]) = \frac{1}{N} \sum_{x=0}^{N-1} \exp\bigl( 2\pi ix ( \theta - \tfrac{k}{N} ) \bigr)$ and $q_\theta(k) = |h_\theta([k])|^2$.

1. (Unitarity) $\Lambda_N(U)$ and $E_N(U)$ are unitary.
2. (Eigenvectors) Every eigenvalue of $U$ is $\exp(2\pi i\theta)$ for exactly one real $\theta$ with $0 \le \theta < 1$. If $\theta$ is real and $w$ is a state vector of $Y$ with $Uw = \exp(2\pi i\theta)w$, then $E_N(U)(e_0 \otimes w) = h_\theta \otimes w$, and phase estimation with $w$ has outcome $k$ with probability $q_\theta(k)$. For every real $\theta$, $h_\theta$ is a state vector of $\mathbb{Z}_N$, so $\sum_{k=0}^{N-1} q_\theta(k) = 1$.
3. (Values) Let $s = \theta - \tfrac{k}{N}$.
   - (i) If $s$ is an integer, then $q_\theta(k) = 1$. Hence $h_\theta = e_j$ if $\theta = \tfrac{j}{N}$ with an integer $j$.
   - (ii) If $s$ is not an integer, then $\sin(\pi s) \ne 0$ and $q_\theta(k) = \dfrac{(\sin(\pi Ns))^2}{N^2(\sin(\pi s))^2}$.
4. (Near outcomes)
   - (i) If $\bigl| \theta - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$ for some integer $z$, then $q_\theta(k) \ge \tfrac{4}{\pi^2}$.
   - (ii) For every real $\theta$ there are integers $k$, $z$ with $0 \le k \le N - 1$ satisfying the condition in (i).
5. (Far outcomes) If $z$ is an integer and $\delta = \bigl| \theta - \tfrac{k}{N} - z \bigr|$ satisfies $0 < \delta \le \tfrac{1}{2}$, then $q_\theta(k) \le \tfrac{1}{4N^2\delta^2}$. In particular $q_\theta(k) \le \tfrac{1}{4}$ if $\bigl| \theta - \tfrac{k}{N} - z \bigr| \ge \tfrac{1}{N}$ for all integers $z$.
6. (Combinations of eigenvectors) Let $(w_c)_{c \in K}$ be a finite orthonormal family in $\mathbb{C}^Y$, let $\theta_c$ be real with $Uw_c = \exp(2\pi i\theta_c)w_c$, and let $v = \sum_{c \in K} \alpha_cw_c$ be a state vector.
   - (i) $E_N(U)(e_0 \otimes v) = \sum_{c \in K} \alpha_c\, h_{\theta_c} \otimes w_c$, and phase estimation with $v$ has outcome $k$ with probability $\sum_{c \in K} |\alpha_c|^2 q_{\theta_c}(k)$.
   - (ii) Let $K' \subseteq K$ and $S \subseteq \{0, \dots, N - 1\}$ be such that for every $c \in K'$ there are $k \in S$ and an integer $z$ with $\bigl| \theta_c - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$. Then the outcome lies in $S$ with probability at least $\tfrac{4}{\pi^2} \sum_{c \in K'} |\alpha_c|^2$.
7. (Circuit) Let $m$ be a positive integer and $N = 2^m$. Let $c$ be the quantum circuit on $\mathbb{Z}_2^m \times Y$ that applies $\mathsf{H}$ at each position $(l)$, then $C(U^{2^{m-l}})$ at $(l, m + 1)$ for each $l$ with $1 \le l \le m$, and then the circuit for $\mathsf{Q}_m^*$ from part (4)(ii) of the entry on the circuit for the Fourier transform at the first $m$ positions.
   - (i) The product of the $m$ placed gates $C(U^{2^{m-l}})$ sends $e_x \otimes v$ to $e_x \otimes U^{\operatorname{val}(x)}v$.
   - (ii) $(U_\beta \otimes \mathsf{I})V_c(e_0 \otimes v) = E_N(U)(e_0 \otimes v)$ for all $v \in \mathbb{C}^Y$. Hence, for a state vector $v$, measuring the first $m$ qubits in $V_c(e_0 \otimes v)$ gives $x$ with the probability that phase estimation with $v$ has outcome $\operatorname{val}(x)$.
   - (iii) The size of $c$ is $2m + \tfrac{m(m+1)}{2} + \lfloor \tfrac{m}{2} \rfloor$. If each $C(U^{2^{m-l}})$ is replaced by $2^{m-l}$ gates $C(U)$, then $C(U)$ is used $2^m - 1$ times in all.
:::

## 직관

절댓값이 $1$인 복소수를 원 위의 바늘로 생각합시다. $U$의 고유벡터 $w$에 $U$를 한 번 쓰면 바늘이 $\theta$바퀴 돌고, $x$번 쓰면 $x\theta$바퀴 돕니다. 위상 추정은 $x = 0, 1, \dots, N - 1$번 쓴 바늘을 첫 레지스터의 성분에 하나씩 적어 둡니다. 그러면 옆 성분으로 갈 때마다 바늘이 $\theta$바퀴씩 더 돌아 있습니다. $\mathsf{F}_Ne_k$가 옆으로 갈 때마다 $\tfrac{k}{N}$바퀴씩 도는 벡터였으므로, $\mathsf{F}_N^*$는 도는 빠르기를 $\tfrac{k}{N}$ 꼴의 눈금으로 읽어 줍니다.

$\theta$가 눈금 위에 있으면 읽은 값이 정확합니다. 눈금 사이에 있으면 여러 결과가 나올 수 있고, $\theta$에서 가장 가까운 눈금이 나올 확률이 $\tfrac{4}{\pi^2}$, 곧 약 $0.405$ 이상입니다. (4)와 (5)의 거리는 정수를 빼고 재는 거리입니다. $\theta = 0.99$와 눈금 $0$은 원 위에서 가깝습니다.

$h_\theta([k])$는 바늘 $N$개를 평균한 것입니다. $\theta$와 $\tfrac{k}{N}$이 정확히 맞으면 바늘이 모두 나란해서 평균의 길이가 $1$입니다. 차이가 $\tfrac{1}{2N}$ 이내이면 바늘들이 반 바퀴 안에 모여 있어 평균이 크게 줄지 않습니다. (4)의 $\tfrac{4}{\pi^2}$는 반원에 고르게 퍼진 바늘의 평균의 길이 $\tfrac{2}{\pi}$를 제곱한 수입니다.

(6)은 고유벡터를 따로 준비하지 못해도 된다는 뜻입니다. 고유벡터의 일차결합을 넣으면, 확률이 $|\alpha_c|^2$인 제비로 $c$를 골라 $w_c$를 넣은 것과 결과의 확률이 같습니다.

## 증명

:::idea
고유벡터를 넣으면 $U^x$가 수 $\exp(2\pi ix\theta)$가 되어 첫 레지스터로 옮겨 가고, $\mathsf{F}_N^*$의 식을 넣으면 확률이 등비합의 절댓값의 제곱이 된다. 등비합은 사인 두 개의 비이고, 사인을 일차함수와 비교하면 어림이 나온다.
:::

:::hint
실수 $s$에 대하여 $|\exp(2\pi is) - 1| = 2|\sin(\pi s)|$입니다. $\exp(\pi is)$를 묶어 내어 확인해 봅시다.
:::

:::hint
(4)에는 $0 \le t \le \tfrac{\pi}{2}$에서 $\tfrac{2}{\pi}t \le \sin t \le t$라는 두 부등식이 필요합니다. 왼쪽 부등식에는 $0$과 $t$ 사이, $t$와 $\tfrac{\pi}{2}$ 사이에서 평균값 정리를 한 번씩 써 봅시다.
:::

:::proof
합친 레지스터와 텐서곱을 **D**, 양자 회로와 게이트를 **Q** 로 줄여 쓴다. $\exp$의 계산에는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]을 쓴다.

**두 가지 준비.** (현의 길이) $s$가 실수이면
$$
\begin{aligned}
&\exp(2\pi is) - 1 \\
&\ \ = \exp(\pi is)\bigl( \exp(\pi is) \\
&\qquad\qquad - \exp(-\pi is) \bigr) \\
&\ \ = 2i \sin(\pi s) \exp(\pi is)
\end{aligned}
$$
이므로([[cosine-and-sine|코사인과 사인]]의 (1), (3)) $|\exp(2\pi is) - 1| = 2|\sin(\pi s)|$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 이 값이 $0$인 것은 정확히 $s$가 정수일 때이고, $z$가 정수이면 $|\sin(\pi(s - z))| = |\sin(\pi s)|$이다.

(사인의 어림) $0 \le t \le \tfrac{\pi}{2}$이면 $\tfrac{2}{\pi}t \le \sin t \le t$이다. 오른쪽은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)이다. 왼쪽은 $t = 0$과 $t = \tfrac{\pi}{2}$에서 등호로 성립한다($\sin \tfrac{\pi}{2} = 1$, [[definition-of-pi|원주율]]의 (3)). $0 < t < \tfrac{\pi}{2}$이면 $\sin' = \cos$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) [[mean-value-theorem|평균값 정리]]에 의해 $0 < a < t < b < \tfrac{\pi}{2}$인 $a$, $b$가 있어
$$
\begin{aligned}
\sin t &= t\cos a, \\
1 - \sin t &= \bigl( \tfrac{\pi}{2} - t \bigr)\cos b
\end{aligned}
$$
이다. 원주율의 (2)의 (i)에 의해 $\cos b < \cos a$이므로 $t(1 - \sin t) < \bigl( \tfrac{\pi}{2} - t \bigr)\sin t$이고, 정리하면 $t < \tfrac{\pi}{2}\sin t$이다.

**(1)** $\Lambda = \Lambda_N(U)$로 쓴다. [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (3)과 D 의 (2)의 (iv), 두 벡터가 정하는 작용소와 직교사영의 (1)에 의해 $\Lambda^* = \sum_{x=0}^{N-1} e_xe_x^* \otimes (U^x)^*$이다. $x \ne x'$이면 $(e_xe_x^*)(e_{x'}e_{x'}^*) = o$이고 $(U^x)^*U^x = \mathsf{I}$이므로
$$
\Lambda^*\Lambda = \sum_{x=0}^{N-1} e_xe_x^* \otimes \mathsf{I} = \mathsf{I}
$$
이다(같은 항목의 (2), (4)). 유니터리 사상의 (5)에 의해 $\Lambda$는 유니터리 사상이다. $\mathsf{F}_N \otimes \mathsf{I}$와 $\mathsf{F}_N^* \otimes \mathsf{I}$도 유니터리 사상이므로(D 의 (2)의 (v)) 합성 $E_N(U)$도 유니터리 사상이다.

**(2)** 유니터리 사상의 (10)에 의해 고윳값의 절댓값은 $1$이다. [[polar-form|극형식과 편각]]의 (1)에 의해 그것은 $0 \le t < 2\pi$인 실수 $t$ 하나로 $\exp(it)$이고, $\theta = \tfrac{t}{2\pi}$로 두면 된다.

$Uw = \exp(2\pi i\theta)w$이면 $U^xw = \exp(2\pi ix\theta)w$이다. $\mathsf{F}_Ne_0 = \tfrac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e_x$이므로
$$
\begin{aligned}
&\Lambda(\mathsf{F}_Ne_0 \otimes w) \\
&\quad = \Bigl( \frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} \exp(2\pi ix\theta)\, e_x \Bigr) \otimes w
\end{aligned}
$$
이다. 양자 푸리에 변환의 (1)의 (ii)에 의해 $\mathsf{F}_N^*e_x = \tfrac{1}{\sqrt{N}}\sum_{k=0}^{N-1} \exp(-2\pi ixk/N)\, e_k$이므로, $\mathsf{F}_N^*$를 쓰면 첫 인자의 $[k]$에서의 값은 $h_\theta([k])$가 된다. 이것이 $E_N(U)(e_0 \otimes w) = h_\theta \otimes w$이다.

$h_\theta$가 상태벡터임을 보인다. $Y_0 = \{0\}$, $U_0 = \exp(2\pi i\theta)\mathsf{I} \in L(\mathbb{C}^{Y_0}, \mathbb{C}^{Y_0})$, $w_0 = e_0 \in \mathbb{C}^{Y_0}$에 위의 식을 쓰면 $h_\theta \otimes w_0 = E_N(U_0)(e_0 \otimes w_0)$이다. (1)에 의해 오른쪽의 노름은 $1$이고, D 의 (1)의 (iii)에 의해 $\lVert h_\theta \rVert = 1$이다. 이제 부분 측정의 (1)의 (iii)에 의해 $h_\theta \otimes w$에서 $\mathbb{Z}_N$을 잴 때 $[k]$의 확률은 $|h_\theta([k])|^2 = q_\theta(k)$이다.

**(3)** $\zeta = \exp(2\pi is)$로 두면 $h_\theta([k]) = \tfrac{1}{N}\sum_{x=0}^{N-1} \zeta^x$이다. (i) $s$가 정수이면 $\zeta = 1$이고 $h_\theta([k]) = 1$이다. $\theta = \tfrac{j}{N}$이면 $k = j$에서 $s = 0$이므로 $h_\theta([j]) = 1$이고, $\lVert h_\theta \rVert = 1$이므로 다른 값은 모두 $0$이다.

(ii) $s$가 정수가 아니면 (현의 길이)에 의해 $\zeta \ne 1$이고 $\sin(\pi s) \ne 0$이다. [[complex-finite-sum|복소수의 유한 합]]의 (9)에 의해
$$
\begin{aligned}
|h_\theta([k])| &= \frac{|\zeta^N - 1|}{N\,|\zeta - 1|} \\
&= \frac{|\sin(\pi Ns)|}{N\,|\sin(\pi s)|}
\end{aligned}
$$
이다($\zeta^N = \exp(2\pi iNs)$, [[modulus-of-complex-number|복소수의 절댓값]]의 (4)).

**(4)** (i) $s = \theta - \tfrac{k}{N}$, $u = |s - z|$라 하자. $u = 0$이면 (3)의 (i)에 의해 $q_\theta(k) = 1$이고, $\pi > 2$이므로(원주율의 (4)) $1 > \tfrac{4}{\pi^2}$이다. $0 < u \le \tfrac{1}{2N}$이면 $0 < u \le \tfrac{1}{2}$이므로 $s$는 정수가 아니다. (현의 길이)와 사인이 홀함수라는 것(코사인과 사인의 (3))에 의해 $|\sin(\pi s)| = \sin(\pi u)$이고, $Nz$도 정수이므로 $|\sin(\pi Ns)| = \sin(\pi Nu)$이다. $\pi Nu \le \tfrac{\pi}{2}$이므로 (사인의 어림)에 의해 $\sin(\pi Nu) \ge 2Nu$이고 $0 < \sin(\pi u) \le \pi u$이다. (3)의 (ii)에 넣으면
$$
q_\theta(k) \ge \frac{(2Nu)^2}{N^2(\pi u)^2} = \frac{4}{\pi^2}
$$
이다.

(ii) $j = \lfloor N\theta + \tfrac{1}{2} \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $|N\theta - j| \le \tfrac{1}{2}$이다. [[division-theorem|나눗셈 정리]]로 $j = Nz + k$, $0 \le k \le N - 1$로 쓰고 $N$으로 나누면 $\bigl| \theta - \tfrac{k}{N} - z \bigr| \le \tfrac{1}{2N}$이다.

**(5)** $0 < \delta \le \tfrac{1}{2}$이므로 $s = \theta - \tfrac{k}{N}$은 정수가 아니고, (4)에서처럼 $|\sin(\pi s)| = \sin(\pi\delta)$이다. (사인의 어림)에 의해 이것은 $2\delta$ 이상이다. $|\sin(\pi Ns)| \le 1$이므로(코사인과 사인의 (4)) (3)의 (ii)에서 $q_\theta(k) \le \tfrac{1}{4N^2\delta^2}$이다. 둘째 문장을 보인다. 바닥 함수의 (1)에 의해 $z = \lfloor s + \tfrac{1}{2} \rfloor$에서 $|s - z| \le \tfrac{1}{2}$이고, 가정에 의해 $\delta = |s - z| \ge \tfrac{1}{N} > 0$이다. 첫 문장에 의해 $q_\theta(k) \le \tfrac{1}{4N^2\delta^2} \le \tfrac{1}{4}$이다.

**(6)** (i) (2)에 의해 $E_N(U)(e_0 \otimes w_c) = h_{\theta_c} \otimes w_c$이다. 부분 측정의 (4)의 (iii)에서 $u$를 $e_0$, 사상 $W$를 $E_N(U)$, 사영 측정을 $(e_{[k]}e_{[k]}^*)_{[k] \in \mathbb{Z}_N}$으로 두면 두 식이 나온다. $\lVert e_{[k]}e_{[k]}^*h_{\theta_c} \rVert^2 = |h_{\theta_c}([k])|^2$이기 때문이다.

(ii) $c \in K'$이면 (4)의 (i)에 의해 $\sum_{k \in S} q_{\theta_c}(k) \ge \tfrac{4}{\pi^2}$이다. 결과가 $S$에 속할 확률은 $\sum_{c \in K} |\alpha_c|^2 \sum_{k \in S} q_{\theta_c}(k)$이고 모든 항이 $0$ 이상이므로, $K'$의 항만 남기면 된다.

**(7)** (i) $U' = U^{2^{m-l}}$이라 하자. 제어 게이트의 (1)에 의해 $C(U')(e_{x_l} \otimes v) = e_{x_l} \otimes (U')^{x_l}v$이다($x_l$은 $0$이나 $1$로 읽는다). Q 의 (1)의 (i)에 의해 $C(U')_{(l, m+1)}$은 앞의 $m$ 큐비트의 $e_x$를 그대로 두고 $v = e_y$를 $(U')^{x_l}e_y$로 보내며, 선형이므로 모든 $v$에서 그렇다. 이것을 $l = 1, \dots, m$에서 쓰면 $U$의 지수가 모두 $\sum_{l=1}^{m} x_l2^{m-l} = \operatorname{val}(x)$가 된다.

(ii) $\mathsf{H}$를 $m$개의 자리에 놓은 것은 Q 의 (2)의 (ii)에 의해 $e_0 \otimes v$를 $(\mathsf{H}e_0 \otimes \cdots \otimes \mathsf{H}e_0) \otimes v$로 보내고, 푸리에 변환의 회로의 (2)에 의해 이것은 $2^{-m/2}\sum_{x \in \mathbb{Z}_2^m} e_x \otimes v$이다. Q 의 (6)의 (iii)과 (2)의 (i)에 의해 마지막 회로가 정하는 작용소는 $\mathsf{Q}_m^* \otimes \mathsf{I}$이고, $\mathsf{Q}_m^* = U_\beta^*\mathsf{F}_N^*U_\beta$이다. $U_\beta e_x = e_{\operatorname{val}(x)}$이고 $\operatorname{val}$은 $\{0, \dots, N - 1\}$로의 전단사이므로 (i)에 의해
$$
\begin{aligned}
&(U_\beta \otimes \mathsf{I})V_c(e_0 \otimes v) \\
&\quad = (\mathsf{F}_N^* \otimes \mathsf{I}) \frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} e_x \otimes U^xv \\
&\quad = E_N(U)(e_0 \otimes v)
\end{aligned}
$$
이다. $U_\beta \otimes \mathsf{I}$는 $\mathbb{Z}_2^m \times Y$의 $(x, y)$를 $(\beta(x), y)$로 옮기는 전단사가 주는 사상이므로, $V_c(e_0 \otimes v)$의 $(x, y)$에서의 값은 오른쪽의 $([\operatorname{val}(x)], y)$에서의 값이다. 부분 측정의 (1)의 (ii)의 마지막 문장에 의해 두 확률이 같다.

(iii) $\mathsf{H}$가 $m$개, 제어 게이트가 $m$개이고, 푸리에 변환의 회로의 (3)과 (4)의 (ii)에 의해 나머지는 $m + \tfrac{m(m-1)}{2} + \lfloor \tfrac{m}{2} \rfloor$개이다. 제어 게이트의 (2)의 (i)에 의해 $C(U^{2^{m-l}}) = C(U)^{2^{m-l}}$이고, $\sum_{l=1}^{m} 2^{m-l} = 2^m - 1$이다.
:::

## 예시와 반례

:::example[눈금이 넷이고 θ 가 1/3 인 경우]
$N = 4$, $\theta = \tfrac{1}{3}$이라 합시다. $h_\theta([k])$는 $\zeta_k = \exp\bigl( 2\pi i(\tfrac{1}{3} - \tfrac{k}{4}) \bigr)$의 $0$, $1$, $2$, $3$제곱의 평균입니다. $\zeta_k^4 = \exp(2\pi i/3)$이고 (현의 길이)에서 $|\zeta_k^4 - 1|^2 = 4 \cdot \tfrac{3}{4} = 3$이므로 $q_\theta(k) = \dfrac{3}{16\,|\zeta_k - 1|^2}$입니다. $|\zeta_k - 1|^2 = 2 - 2\operatorname{Re}\zeta_k$를 넣으면 다음 표를 얻습니다([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)와 삼각함수의 주기성의 (2)).

| $k$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $\operatorname{Re}\zeta_k$ | $-\tfrac{1}{2}$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{1}{2}$ | $-\tfrac{\sqrt{3}}{2}$ |
| $q_\theta(k)$ | $\tfrac{1}{16}$ | $\tfrac{3(2 + \sqrt{3})}{16}$ | $\tfrac{3}{16}$ | $\tfrac{3(2 - \sqrt{3})}{16}$ |

네 확률의 합은 $\tfrac{1}{16} + \tfrac{12}{16} + \tfrac{3}{16} = 1$입니다. $\tfrac{1}{3}$에 가장 가까운 눈금 $\tfrac{1}{4}$이 나올 확률은 약 $0.70$입니다. 가장 가까운 눈금이 언제나 나오는 것은 아닙니다.
:::

:::example[레지스터가 큐비트가 아닌 경우]
$Y = \mathbb{Z}_3$이고 $U$가 $e_y$를 $e_{y+1}$로 보낸다고 합시다. $c = 0, 1, 2$에 대하여 $w_c = \mathsf{F}_3^*e_c$로 두면 양자 푸리에 변환의 (5)에 의해 $Uw_c = \exp(2\pi ic/3)w_c$이고, $e_0 = \mathsf{F}_3^*\mathsf{F}_3e_0 = \tfrac{1}{\sqrt{3}}(w_0 + w_1 + w_2)$입니다. $N = 3$으로 $e_0$을 넣어 위상 추정을 하면 (6)과 (3)의 (i)에 의해 결과 $0$, $1$, $2$가 확률 $\tfrac{1}{3}$씩 나옵니다. 고유벡터를 하나도 따로 준비하지 않았지만, 결과를 $3$으로 나눈 것은 언제나 어떤 고윳값의 위상입니다.
:::

:::counterexample[일차결합을 넣어도 위상의 평균이 나오지는 않는다]
$U = \mathsf{Z}$의 고유벡터 $e_0$, $e_1$의 위상은 $0$과 $\tfrac{1}{2}$입니다. $v = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$을 넣고 $N = 4$로 재면 (6)의 (i)에 의해 결과 $0$과 $2$가 확률 $\tfrac{1}{2}$씩 나옵니다. 두 위상의 평균 $\tfrac{1}{4}$에 해당하는 결과 $1$의 확률은 $0$입니다.
:::

## 확인 질문

:::check[$U = \mathsf{T}$, $w = e_1$, $N = 4$이면 결과 $0$과 $1$의 확률에 대해 무엇을 말할 수 있을까요?]
$\mathsf{T}e_1 = \exp(2\pi i/8)e_1$이므로 $\theta = \tfrac{1}{8}$입니다. $\tfrac{1}{8}$은 $\tfrac{0}{4}$과 $\tfrac{1}{4}$에서 모두 $\tfrac{1}{8} = \tfrac{1}{2N}$만큼 떨어져 있으므로, (4)의 (i)에 의해 두 확률이 모두 $\tfrac{4}{\pi^2}$ 이상입니다.
:::

:::check[같은 $U$와 $w$에서 $N = 8$로 하면 어떻게 될까요?]
$\theta = \tfrac{1}{8}$이 눈금 위에 있으므로 (3)의 (i)에 의해 결과 $1$이 확률 $1$로 나옵니다. $\mathsf{T}$의 거듭제곱을 $\mathsf{T}^7$까지 쓰는 대가로 얻은 것입니다.
:::
