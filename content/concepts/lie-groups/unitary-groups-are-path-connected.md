---
title: 유니터리 군의 경로연결성
title_en: The Unitary Groups Are Path-Connected
aliases: [U(n)의 경로연결성, SU(n)의 경로연결성, connectedness of U(n) and SU(n)]
kind: proposition
field: lie-groups
msc: ["22E15", "15B57"]
level: undergrad
summary: 유니터리 군 U(n)과 특수 유니터리 군 SU(n)은 경로연결이다. 유니터리 행렬을 대각화하면 대각성분이 절댓값 1 인 복소수이고, 그 각을 한꺼번에 0 까지 줄이면 단위행렬에 닿는다. SU(n)에서는 각의 합이 0 이 되도록 각을 잡아 도중에도 행렬식이 1 이게 한다.
proof: full
requires: [special-unitary-group, path-connected-space, complex-exponential-function, matrix-over-a-ring, spectral-theorem-for-hermitian-and-unitary, unit-circle-parametrization, determinant-over-a-field, determinant-function-over-a-commutative-ring, addition-law-of-complex-exponential, continuity-of-complex-exponential, matrix-space-metric, continuous-path]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 4절 Connectedness, Proposition 2.9, p.17–18; 2장 8절 연습문제 8, p.24; 3장 10절 연습문제 18, p.52"
    checked: original
    note: "출처는 유니터리 행렬을 대각화해 각에 1 − t 를 곱하는 경로로 U(n) 이 연결임을 보이고, 거꾸로 유니터리 행렬과 대각성분 e^{iθ} 로 쓴 그 꼴의 행렬이 모두 유니터리라고 적으며, SU(n) 은 Proposition 2.8 의 증명처럼 조금 고치면 된다고만 적는다. (3)의 증명도 같은 경로를 쓴다. SU(n) 에서 각의 합을 0 으로 맞추는 것은 이 사이트가 적었다. 출처의 연결은 경로로 이을 수 있다는 뜻이다(Definition 2.5, p.16). 연습문제 8 은 SU(2) 를 3차원 구면으로 보아 연결임을 적고, 3장의 연습문제 18 은 U(n) 의 지수 사상이 전사이지만 일대일은 아님을 보이라고 하며, 전사라는 것이 U(n) 이 연결임을 보여 준다고 적는다. (1)은 그 전사와 같은 대각화이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 것이고 $M_{n \times n}(\mathbb{C})$의 부분공간 위상을 준다. 경로연결은 [[path-connected-space|경로연결 공간]], 복소 지수함수 $\exp$는 [[complex-exponential-function|복소 지수함수]], 대각행렬 $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이다. $A \in M_{n \times n}(\mathbb{C})$라 하자.

1. (유니터리 행렬의 각) $A \in \operatorname{U}(n)$인 것은 정확히
   $$
   \begin{aligned}
   A &= V \operatorname{diag}\bigl(\exp(i\theta_1), \\
   &\qquad \dots, \exp(i\theta_n)\bigr) V^*
   \end{aligned}
   $$
   인 $V \in \operatorname{U}(n)$과 실수 $\theta_1, \dots, \theta_n$이 있을 때이다.
2. (행렬식이 $1$인 경우) $A \in \operatorname{SU}(n)$인 것은 정확히 (1)의 $V$와 $\theta_1, \dots, \theta_n$을 $\theta_1 + \cdots + \theta_n = 0$이도록 잡을 수 있을 때이다.
3. (경로연결) $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 경로연결이고 따라서 연결이다.
:::

:::english
Let $n$ be a natural number. The groups $\operatorname{U}(n)$ and $\operatorname{SU}(n)$ carry the subspace topology of $M_{n \times n}(\mathbb{C})$. Path-connectedness, the complex exponential function $\exp$ and diagonal matrices are those of the corresponding entries. Let $A \in M_{n \times n}(\mathbb{C})$.

1. (Angles of a unitary matrix) $A \in \operatorname{U}(n)$ exactly when there are $V \in \operatorname{U}(n)$ and real numbers $\theta_1, \dots, \theta_n$ with
   $$
   \begin{aligned}
   A &= V \operatorname{diag}\bigl(\exp(i\theta_1), \\
   &\qquad \dots, \exp(i\theta_n)\bigr) V^*.
   \end{aligned}
   $$
2. (Determinant $1$) $A \in \operatorname{SU}(n)$ exactly when $V$ and $\theta_1, \dots, \theta_n$ in (1) can be taken with $\theta_1 + \cdots + \theta_n = 0$.
3. (Path-connectedness) $\operatorname{U}(n)$ and $\operatorname{SU}(n)$ are path-connected, hence connected.
:::

## 직관

벽에 걸린 시계 $n$개의 바늘이 저마다 다른 곳을 가리키고 있다고 합시다. 모든 바늘을 12시로 되돌리려면 저마다 지금 각만큼 천천히 거꾸로 돌리면 됩니다. 유니터리 행렬은 알맞은 정규직교 기저로 보면 이런 시계 $n$개이고, 대각성분 $\exp(i\theta_k)$가 바늘 하나입니다. 바늘이 모두 12시에 오면 단위행렬입니다.

행렬식은 바늘의 각을 모두 더한 만큼 돌아간 바늘입니다. $\operatorname{SU}(n)$ 안에 머물려면 되돌리는 동안에도 이 합이 $2\pi$의 정수배여야 합니다. 처음에 합이 $2\pi$였다면 줄이는 도중에 합이 $\pi$인 순간이 있고, 그때 행렬식은 $-1$입니다. 그래서 출발하기 전에 바늘 하나의 각을 $2\pi$의 정수배만큼 고쳐 적어 합을 $0$으로 맞춥니다. 바늘이 가리키는 곳은 그대로이고, 합은 줄이는 내내 $0$입니다.

## 증명

:::idea
스펙트럼 정리로 대각화하고 절댓값이 $1$인 대각성분을 $\exp(i\theta_k)$로 쓴다. 각 $\theta_k$에 $1 - t$를 곱해 단위행렬까지 간다. 행렬식은 $\exp(i(\theta_1 + \cdots + \theta_n))$이므로 각의 합이 $0$이면 도중에도 $1$이다.
:::

:::hint
$\exp(i\theta)$의 값은 $\theta$에 $2\pi$의 정수배를 더해도 바뀌지 않는다. $\det A = 1$이면 각의 합은 어떤 수인가?
:::

:::proof
**(1)의 증명.** $A \in \operatorname{U}(n)$이면 [[spectral-theorem-for-hermitian-and-unitary|자기수반사상과 유니터리 사상의 스펙트럼 정리]]의 (3)의 (ii)에 의해 $A = VDV^*$인 $V \in \operatorname{U}(n)$과 대각성분 $d_k$가 모두 $|d_k| = 1$인 대각행렬 $D$가 있다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $\exp(i\theta_k) = d_k$이고 $0 \le \theta_k < 2\pi$인 실수 $\theta_k$가 $k$마다 하나뿐이다. 거꾸로 모든 실수 $\theta$에서 $|\exp(i\theta)| = 1$이므로 오른쪽 꼴의 행렬은 같은 정리의 (3)의 (ii)에 의해 유니터리 행렬이다.

**(2)의 증명.** $VV^* = I_n$이고 행렬식은 곱을 보존하므로([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)) (1)의 꼴의 $A$에서
$$
\begin{aligned}
\det A &= \exp(i\theta_1) \cdots \exp(i\theta_n) \\
&= \exp\bigl(i(\theta_1 + \cdots + \theta_n)\bigr)
\end{aligned}
$$
이다. 첫째 등호에는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)를, 둘째 등호에는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)과 $n$에 대한 귀납을 썼다. 각의 합이 $0$이면 $\det A = \exp(0) = 1$이다. 거꾸로 $A \in \operatorname{SU}(n)$이라 하고 (1)처럼 $V$와 각을 잡아 $s = \theta_1 + \cdots + \theta_n$이라 하자. $\exp(is) = 1$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (5)에 의해 $s \in 2\pi\mathbb{Z}$이다. $\theta_1$을 $\theta_1 - s$로 바꾸면 $\exp(i(\theta_1 - s)) = \exp(i\theta_1)$이므로 같은 $V$로 $A$가 (1)의 꼴 그대로이고 각의 합은 $0$이다.

**(3)의 증명.** $A \in \operatorname{U}(n)$이라 하고 (1)처럼 쓰자. $A \in \operatorname{SU}(n)$이면 (2)에 의해 각의 합이 $0$이도록 쓴다. $t \in [0, 1]$에 대하여
$$
\begin{aligned}
\gamma(t) &= V \operatorname{diag}\bigl( \\
&\quad \exp(i(1 - t)\theta_1), \dots, \\
&\quad \exp(i(1 - t)\theta_n)\bigr) V^*
\end{aligned}
$$
로 두자. (1)에 의해 $\gamma(t) \in \operatorname{U}(n)$이고, 각의 합이 $0$이면 각 $(1 - t)\theta_k$의 합도 $0$이므로 (2)에 의해 $\gamma(t) \in \operatorname{SU}(n)$이다. [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)와 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii), (4)의 (i)에 의해 $\gamma$는 연속이다. $\gamma(0) = A$이고 $\gamma(1) = VV^* = I_n$이다. 따라서 두 군에서 모두, 임의의 원소에서 $I_n$으로 가는 그 군의 [[continuous-path|연속 경로]]가 있다. 거꾸로 가는 연속 경로를 생각하면 [[path-connected-space|경로연결 공간]]의 (2)에 의해 두 군은 경로연결이고, 같은 항목의 (3)에 의해 연결이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각성분이 i 와 −i 인 행렬]
$A = \operatorname{diag}(i, -i)$는 $\operatorname{SU}(2)$의 원소입니다. $[0, 2\pi)$에서 각을 잡으면 $\pi / 2$와 $3\pi / 2$이고 합은 $2\pi$입니다. 첫째 각을 $\pi / 2 - 2\pi = -3\pi / 2$로 바꾸면 합이 $0$이고, 증명의 연속 경로는
$$
\begin{aligned}
\operatorname{diag}\bigl(&\exp(-\tfrac{3}{2}\pi(1 - t)i), \\
&\exp(\tfrac{3}{2}\pi(1 - t)i)\bigr)
\end{aligned}
$$
입니다. 둘째 각을 고쳐 $\pi / 2$, $-\pi / 2$로 잡아도 합이 $0$이고, 이 경우 더 짧게 돌아 $I_2$에 닿습니다.
:::

:::counterexample[각의 합을 맞추지 않아 도중에 SU(2)를 벗어나는 경로]
$-I_2 \in \operatorname{SU}(2)$의 각을 둘 다 $\pi$로 잡고 $1 - t$를 곱하면 $\exp(i\pi(1 - t))I_2$입니다. 행렬식은 $\exp(2\pi i(1 - t))$이고 $t = 1/2$에서 $-1$입니다. 이 경로는 $\operatorname{U}(2)$ 안에는 있지만 $\operatorname{SU}(2)$ 안에는 없습니다. 각을 $\pi$와 $-\pi$로 잡으면 $\operatorname{SU}(2)$를 벗어나지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)와 (3)은 무엇을 말하는가?]
$\operatorname{SU}(1) = \{(1)\}$이고 (2)의 각은 $\theta_1 = 0$입니다. (3)의 연속 경로는 상수 연속 경로입니다. $\operatorname{U}(1)$은 절댓값이 $1$인 복소수의 군과 같으므로 (3)은 원이 경로연결이라는 말입니다.
:::

:::check[$\operatorname{O}(n)$은 두 조각인데 $\operatorname{U}(n)$은 왜 한 조각인가?]
직교행렬의 행렬식은 $1$이거나 $-1$뿐이라 하나에서 다른 하나로 연속으로 옮겨 갈 수 없습니다. 유니터리 행렬의 행렬식은 절댓값이 $1$인 복소수이면 무엇이든 될 수 있습니다. $1$과 $-1$ 사이를 원을 따라 지나갈 수 있으므로 행렬식이 길을 막지 않습니다.
:::
