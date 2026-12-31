---
title: 루엔버거 관측기
title_en: Luenberger observer
aliases: [관측기, 상태 추정기, 관측기 이득, 추정 오차, Luenberger observer, state observer, state estimator, observer gain, estimation error]
kind: theorem
field: control-theory
msc: ["93B53", "93B07"]
level: undergrad
summary: 계의 방정식을 그대로 흉내 내면서 실제 출력과 추정한 출력의 차이만큼 고쳐 가는 방정식을 풀면 상태의 추정값을 얻는다. 추정 오차는 입력에 상관없는 선형 방정식을 따르고, 그 방정식의 고윳값은 계가 관측가능할 때 마음대로 정할 수 있다.
requires: [matrix, stabilizability-and-detectability, linear-control-system, observability, controllable-decomposition, observability-gramian, stability-of-linear-systems, determinant-product-and-transpose-over-a-commutative-ring, pole-placement-theorem, duality-of-controllability-and-observability]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "6절, Theorem 6.1의 첫 주장과 증명 (p.23)"
    checked: original
    note: "관측기의 식과 이득의 부호는 출처와 같다. 출처는 A + LC가 안정하면 오차가 지수적으로 0에 간다는 것을 보인다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7.2절 (p.126–127)"
    checked: original
    note: "출처는 출력을 쓰지 않고 방정식만 흉내 내는 추정이 왜 모자라는지를 먼저 설명하고, 관측가능한 것이 관측기의 고윳값을 마음대로 둘 수 있는 것과 같다고 적는다. 출처의 오차는 x에서 추정값을 뺀 것이고 이득의 부호도 이 항목과 반대이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$, $L$은 $n \times p$ [[matrix|실행렬]]이다. $[0, \infty)$ 위의 제어와 궤적, 후르비츠 행렬, [[stabilizability-and-detectability|안정화가능성과 검출가능성]]의 말을 쓴다. $u$는 $[0, \infty)$ 위의 제어, $x$는 $u$와 $x_0 \in \mathbb{R}^n$에 대한 [[linear-control-system|선형 제어계]] $(A, B)$의 궤적이고 $y = Cx$는 그 [[observability|출력]]이다. $p_M = \det(XI_k - M)$과 $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다.

**관측기.** $z_0 \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
z' &= Az + Bu + L(Cz - y) \\
&= (A + LC)z + Bu - Ly
\end{aligned}
$$
의, $z(0) = z_0$인 궤적 $z : [0, \infty) \to \mathbb{R}^n$을 생각하자. 곧 $z$는 $A + LC$와, $B$의 열과 $-L$의 열을 이어 놓은 $n \times (m + p)$ 행렬로 된 선형 제어계의, 값이 $(u(t), y(t))$인 제어에 대한 궤적이다. $A + LC$가 후르비츠 행렬일 때 이 방정식을 $(A, B, C)$의 **루엔버거 관측기**(Luenberger observer), $L$을 **관측기 이득**(observer gain), $z(t)$를 상태의 **추정값**, $e = z - x$를 **추정 오차**라 한다.

다음이 성립한다.

1. (오차의 방정식) $L$이 무엇이든, 모든 $t \ge 0$에서 $z(t) - x(t) = \exp(t(A + LC))(z_0 - x_0)$이다.
2. (추정이 맞아 가는 조건) 모든 $x_0$, $z_0 \in \mathbb{R}^n$과 $[0, \infty)$ 위의 모든 제어 $u$에서 $z(t) - x(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴하는 것은 정확히 $A + LC$가 후르비츠 행렬일 때이다. 이런 $L$이 있는 것은 정확히 $(A, C)$가 검출가능할 때이다.
3. (고윳값의 배치) $(A, C)$가 [[observability|관측가능]]한 것은 정확히, 차수가 $n$인 모든 모닉 다항식 $g \in \mathbb{R}[X]$에 대하여 $p_{A+LC} = g$인 $L$이 있을 때이다. 일반적으로 $g \in \mathbb{R}[X]$에 대하여 $p_{A+LC} = g$인 $L$이 있는 것은 정확히, 차수가 $n - \dim \mathcal{N}(A, C)$인 모닉 다항식 $h \in \mathbb{R}[X]$가 있어 $g = h\,q_{A^T, C^T}$일 때이다. $\mathcal{N}(A, C)$는 [[observability-gramian|관측할 수 없는 부분공간]]이다.
:::

:::english
Let $A$, $B$, $C$, $L$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$, $n \times p$. Let $u$ be a control on $[0, \infty)$, $x$ the trajectory of $(A, B)$ for $u$ from $x_0$, and $y = Cx$. For $z_0 \in \mathbb{R}^n$ let $z$ solve $z' = Az + Bu + L(Cz - y) = (A + LC)z + Bu - Ly$ with $z(0) = z_0$. If $A + LC$ is a Hurwitz matrix, this equation is a **Luenberger observer** for $(A, B, C)$ with **observer gain** $L$, $z(t)$ is the **estimate** of the state, and $e = z - x$ is the **estimation error**.

1. (Error equation) For every $L$, $z(t) - x(t) = \exp(t(A + LC))(z_0 - x_0)$ for all $t \ge 0$.
2. (When the estimate converges) $z(t) - x(t) \to 0$ for all $x_0$, $z_0$ and all controls $u$ exactly when $A + LC$ is a Hurwitz matrix. Such an $L$ exists exactly when $(A, C)$ is detectable.
3. (Placing the eigenvalues) $(A, C)$ is observable exactly when for every monic $g \in \mathbb{R}[X]$ of degree $n$ there is an $L$ with $p_{A+LC} = g$. In general, there is an $L$ with $p_{A+LC} = g$ exactly when $g = h\,q_{A^T, C^T}$ for some monic $h \in \mathbb{R}[X]$ of degree $n - \dim \mathcal{N}(A, C)$.
:::

## 직관

낯선 도시에서 버스를 타고 창문 틈으로 가끔 간판만 본다고 합시다. 지도 위에 손가락을 놓고 버스의 빠르기에 맞춰 옮기면 지금의 자리를 대강 압니다. 처음에 손가락을 잘못 놓았더라도, 지도에서 보여야 할 간판과 실제로 보이는 간판이 다를 때마다 손가락을 조금씩 옮기면 점점 맞는 자리로 갑니다.

관측기는 이 손가락입니다. $Az + Bu$는 지도를 따라 옮기는 일, $L(Cz - y)$는 간판을 보고 고치는 일입니다. 고치는 항이 없으면($L = O$) 오차는 $\exp(tA)(z_0 - x_0)$이어서, 처음의 잘못이 스스로 줄어들지 않는 계에서는 추정이 맞아 가지 않습니다.

(1)에서 놀라운 점은 입력 $u$가 오차에 나타나지 않는다는 것입니다. 실제 계와 관측기에 같은 입력이 들어가서 빼면 지워지기 때문입니다. 그래서 관측기는 무슨 입력을 쓸지와 따로 설계할 수 있습니다.

## 증명

:::idea
두 방정식을 빼면 $u$가 지워지고 $L(Cz - y) = LC(z - x)$만 남는다. $L$을 고르는 문제는 전치하면 쌍대계 $(A^T, C^T)$에서 되먹임을 고르는 문제이다.
:::

:::hint
$e = z - x$가 만족하는 방정식은 무엇인가? $(A + LC)^T$는 어떤 폐루프의 행렬인가?
:::

:::proof
**(1)** $T$가 양수이고 $t \in [0, T]$라 하자. 두 궤적의 적분식을 빼면
$$
\begin{aligned}
&z(t) - x(t) - (z_0 - x_0) \\
&= \int_0^t \bigl((A + LC)z - LCx - Ax\bigr)\,ds \\
&= \int_0^t (A + LC)\bigl(z - x\bigr)\,ds
\end{aligned}
$$
이다. 곧 $z - x$는 처음 상태가 $z_0 - x_0$이고 제어가 $0$인 $(A + LC, B)$의 궤적이므로, 선형 제어계의 (1)에 의해 진술의 식이 나온다.

**(2)** $x_0 = 0$으로 두면 $z_0 - x_0$은 $\mathbb{R}^n$의 임의의 벡터가 될 수 있다. 그래서 (1)에 의해 왼쪽의 조건은 모든 $w \in \mathbb{R}^n$에서 $\exp(t(A + LC))w$가 $0$으로 수렴한다는 것과 같고, [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 이것은 $A + LC$가 후르비츠 행렬이라는 것과 같다. 이런 $L$이 있다는 것이 검출가능의 정의이다.

**(3)** $(A + LC)^T = A^T + C^TL^T$이고 전치해도 $p$는 같으므로([[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4)), $p_{A+LC} = g$인 $L$이 있는 것은 정확히 $p_{A^T+C^TK} = g$인 $p \times n$ 행렬 $K$가 있을 때이다. [[pole-placement-theorem|극배치 정리]]의 (1)을 $(A^T, C^T)$에 쓰면, 모든 $g$에서 이런 $K$가 있는 것은 정확히 $(A^T, C^T)$가 제어가능할 때이고, [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (2)에 의해 이것은 $(A, C)$가 관측가능한 것이다. 둘째 문장은 극배치 정리의 (3)이다. 거기의 $r$은 $\dim \mathcal{R}(A^T, C^T)$이고, 쌍대성의 (1)에 의해 $n - \dim \mathcal{N}(A, C)$이다.
:::

## 예시와 반례

:::example[위치에서 속도를 추정하기]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = e_2$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이고 $L$의 성분이 차례로 $l_1$, $l_2$이면
$$
\begin{aligned}
A + LC &= \begin{pmatrix} l_1 & 1 \\ l_2 & 0 \end{pmatrix}, \\
p_{A+LC} &= X^2 - l_1X - l_2
\end{aligned}
$$
입니다. $l_1 = -4$, $l_2 = -4$로 두면 $(X + 2)^2$이고 관측기는
$$
\begin{aligned}
z_1' &= z_2 - 4(z_1 - y), \\
z_2' &= u - 4(z_1 - y)
\end{aligned}
$$
입니다. 위치의 추정값이 실제보다 크면 추정한 위치와 속도를 모두 줄입니다. $z_2(t)$는 속도계 없이 얻은 속도의 추정값입니다.
:::

:::counterexample[계를 흉내 내기만 하면 안 되는 경우]
같은 계에서 $L = O$이면 오차는 $e_1(t) = e_1(0) + te_2(0)$, $e_2(t) = e_2(0)$입니다. 처음 속도를 조금만 잘못 알아도 위치의 오차가 끝없이 커집니다. $A$가 이미 후르비츠 행렬이면 $L = O$도 관측기가 되지만, 오차가 줄어드는 빠르기를 고를 수 없습니다.
:::

:::example[검출가능하지만 관측가능하지 않은 계의 관측기]
$A = \operatorname{diag}(1, -1)$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이고 $L$의 성분이 $l_1$, $l_2$이면 $A + LC = \begin{pmatrix} 1 + l_1 & 0 \\ l_2 & -1 \end{pmatrix}$이고 $p_{A+LC} = (X - 1 - l_1)(X + 1)$입니다. $l_1 = -11$로 두어 첫째 성분의 오차는 $\exp(-10t)$로 줄일 수 있지만, 인수 $X + 1$은 어떤 $L$로도 없앨 수 없습니다.
:::

## 확인 질문

:::check[관측기의 처음 값 $z_0$은 어떻게 고르는가?]
무엇으로 골라도 (2)에 의해 오차는 $0$으로 갑니다. $x_0$의 짐작이 있으면 그것을, 없으면 $0$을 넣으면 됩니다. $z_0 = x_0$이면 (1)에 의해 오차는 처음부터 끝까지 $0$입니다.
:::

:::check[오차를 아주 빨리 줄이려고 $p_{A+LC}$의 근을 왼쪽으로 멀리 두면 언제나 좋은가?]
이 항목의 식에서는 빠를수록 좋아 보이지만, 실제로 재는 출력에는 잡음이 섞입니다. 근을 멀리 두려면 $L$의 성분이 커지고, 그러면 $L(Cz - y)$를 통해 잡음도 크게 불어나 추정값에 들어갑니다. 빠르기와 잡음 사이에서 고르는 문제가 따로 생깁니다.
:::
