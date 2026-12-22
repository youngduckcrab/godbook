---
title: 복소 일반선형군과 복소 특수선형군의 경로연결성
title_en: The Complex General and Special Linear Groups Are Path-Connected
aliases: [GL_n(C)의 경로연결성, SL_n(C)의 경로연결성, connectedness of the complex linear groups]
kind: proposition
field: lie-groups
msc: ["22E15", "15A21"]
level: undergrad
summary: 복소 일반선형군과 복소 특수선형군은 경로연결이다. 슈어 삼각화로 위삼각행렬로 바꾼 뒤 대각선 위쪽의 성분은 0 으로 줄이고 대각성분은 복소 지수함수의 값으로 써서 1 까지 데려간다. 실수에서와 달리 행렬식이 0 을 돌아서 갈 수 있다.
proof: full
requires: [invertible-matrix-over-a-domain, special-linear-group, path-connected-space, complex-schur-triangularization, complex-exponential-is-onto, polar-form, addition-law-of-complex-exponential, continuity-of-complex-exponential, matrix-space-metric, continuous-path]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 4절 Connectedness, Proposition 2.7, p.16–17, Proposition 2.8, p.17"
    checked: original
    note: "출처는 조르당 표준형으로 A = CBC⁻¹(B 는 위삼각)이라 쓰고, 대각선 위쪽의 성분을 먼저 0 으로 줄인 뒤 대각성분을 0 을 지나지 않는 경로로 1 까지 데려간다. n = 1 이면 0 이 아닌 두 복소수를 0 을 지나지 않는 경로로 잇는 일이라고 따로 적는다. n = 1 을 묻는 확인 질문과 같은 내용이다. SL(n; ℂ) 에서는 마지막 대각성분을 나머지의 곱의 역수로 잡아 행렬식을 1 로 지킨다. 이 항목은 조르당 표준형 대신 슈어 삼각화를 쓰고, 두 단계를 한꺼번에 하며, 대각성분을 복소 지수함수로 적어 지수의 합을 0 으로 맞춘다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $GL_n(\mathbb{C})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], $SL_n(\mathbb{C})$는 [[special-linear-group|특수선형군]]의 것이고 $M_{n \times n}(\mathbb{C})$의 부분공간 위상을 준다. 경로연결은 [[path-connected-space|경로연결 공간]]의 뜻이다.

1. (일반선형군) $GL_n(\mathbb{C})$는 경로연결이고 따라서 연결이다.
2. (특수선형군) $SL_n(\mathbb{C})$는 경로연결이고 따라서 연결이다.
:::

:::english
Let $n$ be a natural number. $GL_n(\mathbb{C})$ and $SL_n(\mathbb{C})$ are those of the corresponding entries, with the subspace topology of $M_{n \times n}(\mathbb{C})$. Path-connectedness is that of the entry on path-connected spaces.

1. (General linear group) $GL_n(\mathbb{C})$ is path-connected, hence connected.
2. (Special linear group) $SL_n(\mathbb{C})$ is path-connected, hence connected.
:::

## 직관

들판 한가운데 우물이 있고 우물 양쪽에 두 사람이 서 있다고 합시다. 외나무다리 위라면 우물을 건너지 않고는 만날 수 없지만, 들판에서는 우물을 돌아서 가면 됩니다. 실수의 직선에서 $0$은 길을 끊지만 복소평면에서 $0$은 돌아갈 수 있는 점 하나입니다.

$GL_n(\mathbb{C})$에서 행렬식이 피해야 하는 값은 $0$ 하나입니다. 그래서 행렬식이 $-1$인 행렬도 행렬식을 복소수로 돌려 가며 $I_n$까지 갈 수 있습니다. 실행렬만으로 가는 길은 없습니다.

위삼각행렬로 바꾸는 까닭은 행렬식이 대각성분의 곱이 되기 때문입니다. 대각선 위쪽의 성분은 행렬식과 상관없으므로 마음대로 $0$까지 줄일 수 있고, 대각성분은 하나씩 $0$을 피해 $1$로 가면 됩니다. 대각성분 $\exp(w)$를 $\exp((1 - t)w)$로 바꾸면 지수함수의 값은 $0$이 아니므로 저절로 $0$을 피합니다.

## 증명

:::idea
슈어 삼각화 $A = QUQ^*$에서 $U$의 대각성분을 $\exp(w_k)$로 쓴다. 대각선 위쪽의 성분에는 $1 - t$를 곱하고 대각성분은 $\exp((1 - t)w_k)$로 바꾸면 행렬식은 $\exp((1 - t)(w_1 + \cdots + w_n))$이다. $\det A = 1$이면 $w_1 + \cdots + w_n$이 $0$이도록 $w_1$을 고친다.
:::

:::hint
$\exp$의 값이 $1$인 복소수는 $2\pi i$의 정수배뿐이다. $\det A = 1$이면 $w_1 + \cdots + w_n$은 어떤 수인가?
:::

:::proof
$A \in GL_n(\mathbb{C})$라 하자. [[complex-schur-triangularization|슈어 삼각화]]의 (2)와 (3)에 의해 $A = QUQ^*$인 유니터리 행렬 $Q$와 위삼각행렬 $U$가 있고 $\det A = u_{1,1} \cdots u_{n,n}$이다. $\det A \ne 0$이므로 모든 $u_{k,k}$가 $0$이 아니다. [[complex-exponential-is-onto|복소 지수함수의 상]]의 (2)와 [[polar-form|극형식과 편각]]의 (1)에 의해 $\exp(w_k) = u_{k,k}$이고 $0 \le \operatorname{Im} w_k < 2\pi$인 복소수 $w_k$가 $k$마다 하나뿐이다. $s = w_1 + \cdots + w_n$이라 하자. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)과 $n$에 대한 귀납에 의해
$$
\begin{aligned}
\det A &= \exp(w_1) \cdots \exp(w_n) \\
&= \exp(s)
\end{aligned}
$$
이다. $A \in SL_n(\mathbb{C})$이면 $\exp(s) = 1 = \exp(0)$이므로 복소 지수함수의 상의 (3)에 의해 $s \in 2\pi i\mathbb{Z}$이고, $w_1$을 $w_1 - s$로 바꾸어도 $\exp(w_1)$의 값은 그대로이다. 따라서 $A \in SL_n(\mathbb{C})$일 때는 $s = 0$이라고 해도 된다.

$t \in [0, 1]$에 대하여 $U_t$를 다음과 같은 위삼각행렬로 정한다. $(k, k)$ 성분은 $\exp((1 - t)w_k)$이고, $j < k$이면 $(j, k)$ 성분은 $(1 - t)u_{j,k}$이다. 성분이 모두 $t$의 연속함수이므로([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)) [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)와 (4)의 (i)에 의해 $\gamma(t) = QU_tQ^*$로 정한 함수 $\gamma$는 연속이다. $\gamma(0) = A$이고 $\gamma(1) = QI_nQ^* = I_n$이다. 슈어 삼각화의 (3)에 의해
$$
\begin{aligned}
&\det \gamma(t) \\
&= \exp((1 - t)w_1) \cdots \exp((1 - t)w_n) \\
&= \exp((1 - t)s)
\end{aligned}
$$
이다. 이 값은 $0$이 아니므로 $\gamma(t) \in GL_n(\mathbb{C})$이고, $s = 0$이면 $1$이므로 $\gamma(t) \in SL_n(\mathbb{C})$이다.

따라서 두 군에서 모두, 임의의 원소에서 $I_n$으로 가는 그 군의 [[continuous-path|연속 경로]]가 있다. 거꾸로 가는 연속 경로를 생각하면 [[path-connected-space|경로연결 공간]]의 (2)에 의해 두 군은 경로연결이고, 같은 항목의 (3)에 의해 연결이다. $\blacksquare$
:::

## 예시와 반례

:::example[행렬식이 −1 인 실행렬을 복소 행렬로 이어 가기]
$A = \operatorname{diag}(-1, 1)$은 $GL_2(\mathbb{R})$ 안에서 $I_2$와 이을 수 없습니다. 복소 행렬로 보면 $w_1 = \pi i$, $w_2 = 0$이므로 $\operatorname{diag}(\exp((1 - t)\pi i), 1)$이 $A$에서 $I_2$로 가는 연속 경로입니다. $t = 1/2$에서 이 행렬은 $\operatorname{diag}(i, 1)$이고 행렬식은 $i$입니다.
:::

:::example[대각화할 수 없는 행렬]
$A = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$은 $SL_2(\mathbb{C})$의 원소이고 대각화할 수 없습니다. 이미 위삼각행렬이므로 $Q = I_2$로 둡니다. $w_1 = w_2 = \pi i$이면 합이 $2\pi i$이므로 $w_1$을 $-\pi i$로 바꿉니다. $r = 1 - t$로 쓰면 증명의 연속 경로는
$$
\begin{pmatrix} \exp(-r\pi i) & r \\ 0 & \exp(r\pi i) \end{pmatrix}
$$
이고 모든 $t$에서 행렬식이 $1$입니다.
:::

:::counterexample[대각성분을 선분으로 옮기면 안 되는 예]
$\operatorname{diag}(-1, 1)$의 첫째 성분을 $-1$에서 $1$까지 선분을 따라 옮기면 가운데에서 $0$이 되고 행렬은 가역이 아닙니다. 대각성분을 $\exp((1 - t)w)$ 꼴로 옮기는 것은 이것을 피하기 위해서입니다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)과 (2)는 무엇을 말하는가?]
(1)은 복소평면에서 $0$을 뺀 집합이 경로연결이라는 말입니다. (2)는 원소가 하나인 군 $\{(1)\}$이 경로연결이라는 말이고, 증명에서 $w_1$을 고치면 $w_1 = 0$입니다.
:::

:::check[$GL_n(\mathbb{C})$를 실행렬로 옮긴 군은 $GL_{2n}^+(\mathbb{R})$에 포함되는가?]
포함됩니다. $GL_n(\mathbb{C})$가 연결이고 복소 행렬을 실행렬로 옮기는 함수가 연속이므로, 옮긴 군은 $I_{2n}$을 원소로 갖는 $GL_{2n}(\mathbb{R})$의 연결 부분집합입니다. 따라서 $I_{2n}$이 든 연결 성분 $GL_{2n}^+(\mathbb{R})$에 포함됩니다. 옮긴 행렬의 행렬식이 $|\det A|^2$이라는 등식에서도 같은 결론이 나옵니다.
:::
