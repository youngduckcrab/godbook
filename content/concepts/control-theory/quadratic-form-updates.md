---
title: 두 이차식의 합을 고쳐 쓰는 식
title_en: Combining Two Quadratic Penalties
aliases: [측정에 의한 갱신, 이차식의 합과 최소화, measurement update, completing the square for two quadratics]
kind: lemma
field: control-theory
msc: ["15A63", "93E11", "15A09"]
level: undergrad
summary: 추정값에서 벗어난 정도와 측정값에서 벗어난 정도를 재는 두 이차식의 합은, 새 추정값에서 벗어난 정도를 재는 이차식 하나와 상수로 고쳐 쓸 수 있다. 새 추정값은 측정이 예측과 어긋난 만큼에 행렬을 곱해 고친 것이다.
requires: [quadratic-form, positive-definite-matrix, inverse-matrix-properties, transpose, standard-inner-product]
proof: full
sources:
  - ref: masnadi-shirazi-kalman-filters
    loc: "§8 Kalman Filtering, Correction 부분의 등식 (p.29), Pk|k 와 x̂k|k 의 유도 (p.30), §5.1 Corollary 5.1 (pp.14–15), Corollary 5.2 (pp.15–16), §5.3.1 Example on Updating the Estimate (pp.19–22)"
    checked: original
    note: "p.29 의 등식은 이 항목 (2)에 해당하고, 기호는 출처의 Hk, Rk, Pk|k−1, zk 가 이 항목의 C, R, P, y 이다. 출처에 인쇄된 등식의 오른쪽에는 HkPk|k−1Hkᵀ 의 전치 기호와 Pk|k−1⁻¹ 의 −1 이 빠져 있다(같은 쪽 아래의 식에는 전치 기호가 있고, p.30 의 Pk|k⁻¹ 의 식에는 −1 이 있다). 출처는 증명 대신 'It can be shown that (See appendix D of [12])'라고 적는다. p.30 은 역행렬의 공식(출처의 matrix inversion lemma)으로 P⁺ 의 식을 얻고, §5.3.1 은 같은 갱신을 확률변수의 직교사영으로 유도한다. (1)의 두 등식은 Corollary 5.1 과 5.2 의 두 가지 식이 같다는 것이고, 출처의 W, R, Q 가 이 항목의 C, P, R 이다. 출처도 Corollary 5.2 를 행렬의 곱셈으로 확인한다. 이 항목은 (1)을 행렬의 곱셈으로, (2)를 완전제곱으로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$n$, $r$은 자연수이고 $C$는 $r \times n$ 실행렬, $P$는 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $r \times r$ 행렬이다. 대칭행렬 $D$의 [[quadratic-form|이차형식]]은 $q_D(v) = \langle Dv, v \rangle$이다. $P$와 $R$는 가역이다.
$$
\begin{aligned}
M &= CPC^T + R, \\
\mathsf{L} &= PC^TM^{-1}, \\
P^+ &= P - \mathsf{L}CP
\end{aligned}
$$
라 하고, $m \in \mathbb{R}^n$과 $y \in \mathbb{R}^r$에 대하여
$$
m^+ = m + \mathsf{L}(y - Cm)
$$
이라 한다. 여기서 $m$은 벡터이고, $P^+$와 $m^+$의 $+$는 고친 뒤의 것이라는 표시이다. 다음이 성립한다.

1. (새 행렬) $P^{-1}$, $R^{-1}$, $M$은 양의 정부호이고, 따라서 위의 $M^{-1}$이 있다. $P^+$도 양의 정부호이며
   $$
   \begin{aligned}
   (P^+)^{-1} &= P^{-1} + C^TR^{-1}C, \\
   \mathsf{L} &= P^+C^TR^{-1}
   \end{aligned}
   $$
   이다.
2. (합을 고쳐 쓰기) 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &q_{P^{-1}}(x - m) + q_{R^{-1}}(y - Cx) \\
   &\quad = q_{(P^+)^{-1}}(x - m^+) \\
   &\qquad + q_{M^{-1}}(y - Cm)
   \end{aligned}
   $$
   이다.
3. (최솟값) $m$과 $y$를 고정하고 $x$가 $\mathbb{R}^n$을 움직일 때 (2)의 왼쪽의 최솟값은 $q_{M^{-1}}(y - Cm)$이고, 최솟값을 이루는 $x$는 $m^+$ 하나뿐이다.
4. (한 걸음 옮기기) $A$가 $n \times n$ 실행렬이고 $Q$가 양의 정부호인 $n \times n$ 행렬이면 $APA^T + Q$는 양의 정부호이다. 모든 $z \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\min_{x \in \mathbb{R}^n} \bigl(q_{P^{-1}}(x - m) \\
   &\qquad\quad + q_{Q^{-1}}(z - Ax)\bigr) \\
   &\quad = q_{(APA^T + Q)^{-1}}(z - Am)
   \end{aligned}
   $$
   이고, 최솟값을 이루는 $x$는
   $$
   \begin{aligned}
   x = m + {}&PA^T(APA^T + Q)^{-1} \\
   &\cdot (z - Am)
   \end{aligned}
   $$
   하나뿐이다. $A$는 가역이 아니어도 된다.
:::

:::english
Let $n$, $r$ be natural numbers, $C$ a real $r \times n$ matrix, $P$ a positive definite $n \times n$ matrix, and $R$ a positive definite $r \times r$ matrix. The quadratic form of a symmetric matrix $D$ is $q_D(v) = \langle Dv, v \rangle$. The matrices $P$ and $R$ are invertible. Let
$$
\begin{aligned}
M &= CPC^T + R, \\
\mathsf{L} &= PC^TM^{-1}, \\
P^+ &= P - \mathsf{L}CP,
\end{aligned}
$$
and for $m \in \mathbb{R}^n$ and $y \in \mathbb{R}^r$ let
$$
m^+ = m + \mathsf{L}(y - Cm).
$$
Here $m$ is a vector, and the $+$ in $P^+$ and $m^+$ marks the values after the correction. The following hold.

1. (The new matrix) $P^{-1}$, $R^{-1}$ and $M$ are positive definite, and hence the inverse $M^{-1}$ above exists. $P^+$ is also positive definite, and
   $$
   \begin{aligned}
   (P^+)^{-1} &= P^{-1} + C^TR^{-1}C, \\
   \mathsf{L} &= P^+C^TR^{-1}.
   \end{aligned}
   $$
2. (Rewriting the sum) For all $x \in \mathbb{R}^n$,
   $$
   \begin{aligned}
   &q_{P^{-1}}(x - m) + q_{R^{-1}}(y - Cx) \\
   &\quad = q_{(P^+)^{-1}}(x - m^+) \\
   &\qquad + q_{M^{-1}}(y - Cm).
   \end{aligned}
   $$
3. (The minimum) With $m$ and $y$ fixed and $x$ ranging over $\mathbb{R}^n$, the minimum of the left side of (2) is $q_{M^{-1}}(y - Cm)$, and $m^+$ is the only $x$ that attains it.
4. (Moving one step) If $A$ is a real $n \times n$ matrix and $Q$ is a positive definite $n \times n$ matrix, then $APA^T + Q$ is positive definite. For all $z \in \mathbb{R}^n$,
   $$
   \begin{aligned}
   &\min_{x \in \mathbb{R}^n} \bigl(q_{P^{-1}}(x - m) \\
   &\qquad\quad + q_{Q^{-1}}(z - Ax)\bigr) \\
   &\quad = q_{(APA^T + Q)^{-1}}(z - Am),
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   x = m + {}&PA^T(APA^T + Q)^{-1} \\
   &\cdot (z - Am)
   \end{aligned}
   $$
   is the only $x$ that attains the minimum. The matrix $A$ need not be invertible.
:::

## 직관

모르는 벡터 $x$에 대하여 두 가지를 알고 있다고 합시다. 하나는 "$x$는 $m$ 근처이다"라는 앞선 추정이고, 다른 하나는 "$Cx$는 $y$ 근처이다"라는 측정입니다. 두 말을 얼마나 믿는지는 $P$와 $R$가 정합니다. $P$가 작으면 $P^{-1}$이 크므로 $m$에서 조금만 벗어나도 큰 벌점을 받고, $R$가 작으면 측정에서 조금만 벗어나도 큰 벌점을 받습니다. 두 벌점의 합을 가장 작게 하는 $x$가 둘을 절충한 추정입니다.

(2)는 두 벌점의 합이 다시 벌점 하나의 꼴이라는 뜻입니다. 새 중심은 $m^+$이고 새 믿음의 정도는 $P^+$이며, 남는 상수는 측정이 예측과 얼마나 어긋났는지를 잽니다. 꼴이 바뀌지 않으므로 측정이 또 들어와도 같은 계산을 되풀이할 수 있습니다.

(1)의 식 $(P^+)^{-1} = P^{-1} + C^TR^{-1}C$는 믿음의 정도가 더해진다고 읽을 수 있습니다. 이 식에는 $n \times n$ 행렬의 역행렬이 필요하고, $P^+ = P - \mathsf{L}CP$에는 $r \times r$ 행렬 $M$의 역행렬만 필요합니다. 상태의 성분은 많고 측정하는 수는 적은 경우가 흔하므로 계산에는 뒤의 식이 편합니다.

확률의 말로 읽으면 $P$는 추정의 오차의 공분산, $R$는 측정의 잡음의 공분산입니다. 아래 증명에는 확률이 쓰이지 않습니다.

## 증명

:::idea
$W = P^{-1} + C^TR^{-1}C$라 두고 $WP^+ = I$와 $W\mathsf{L} = C^TR^{-1}$을 곱셈으로 확인합니다. 그러면 (2)의 왼쪽을 $x - m$에 관해 완전제곱으로 고칠 수 있고, 남는 상수항도 $\mathsf{L}$의 식으로 정리됩니다. (4)는 $C$, $R$, $y$ 자리에 $A$, $Q$, $z$를 넣은 것입니다.
:::

:::hint
$CPC^T$를 $M - R$로 바꾸면 $C^TR^{-1}CPC^TM^{-1}$이 두 항의 차로 나뉩니다. 이것을 $WP^+$의 계산에 써 보세요.
:::

:::hint
$v = x - m$, $e = y - Cm$이라 두면 $y - Cx = e - Cv$입니다. $v$에 관해 일차인 항 $\langle C^TR^{-1}e, v \rangle$를 $W$와 $\mathsf{L}$로 나타내 보세요.
:::

:::proof
**1단계: 양의 정부호인 행렬들.** $D$가 양의 정부호인 행렬이면 $D^{-1}$도 양의 정부호이다. 실제로 $D$는 [[positive-definite-matrix|양의 정부호 행렬]]의 (6)(i)에 의해 가역이고, [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $(D^{-1})^T = D^{-1}$이다. $v \ne 0$이면 $w = D^{-1}v \ne 0$이고
$$
\langle D^{-1}v, v \rangle = \langle w, Dw \rangle > 0
$$
이다. 따라서 $P^{-1}$과 $R^{-1}$은 양의 정부호이다.

$W = P^{-1} + C^TR^{-1}C$라 하자. $M$과 $W$는 [[transpose|전치행렬]]의 (1), (4)에 의해 대칭행렬이다. [[standard-inner-product|표준내적]]의 (4)에 의해 $w \in \mathbb{R}^r$와 $v \in \mathbb{R}^n$에서
$$
\begin{aligned}
q_M(w) &= q_P(C^Tw) + q_R(w), \\
q_W(v) &= q_{P^{-1}}(v) + q_{R^{-1}}(Cv)
\end{aligned}
$$
이다. $w \ne 0$이면 첫 식의 값은 양수 $q_R(w)$ 이상이고, $v \ne 0$이면 둘째 식의 값은 양수 $q_{P^{-1}}(v)$ 이상이다. 그러므로 $M$과 $W$는 양의 정부호이고 가역이다.

**2단계: (1).** $CPC^T = M - R$이므로
$$
\begin{aligned}
&C^TR^{-1}CPC^TM^{-1} \\
&\quad = C^TR^{-1}(M - R)M^{-1} \\
&\quad = C^TR^{-1} - C^TM^{-1}
\end{aligned} \qquad (*)
$$
이다. $\mathsf{L} = PC^TM^{-1}$이므로 $P^{-1}\mathsf{L} = C^TM^{-1}$이고, $(*)$의 왼쪽은 $C^TR^{-1}C\mathsf{L}$이다. 둘을 더하면
$$
\begin{aligned}
W\mathsf{L} &= P^{-1}\mathsf{L} + C^TR^{-1}C\mathsf{L} \\
&= C^TR^{-1}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
WP^+ &= WP - W\mathsf{L}CP \\
&= I_n + C^TR^{-1}CP \\
&\quad - C^TR^{-1}CP \\
&= I_n
\end{aligned}
$$
이다. $W$가 가역이므로 왼쪽에 $W^{-1}$을 곱하면 $P^+ = W^{-1}$이다. 곧 $(P^+)^{-1} = W$이고, 1단계의 첫 부분에 의해 $P^+$는 양의 정부호이다. $W\mathsf{L} = C^TR^{-1}$에 $P^+ = W^{-1}$을 곱하면 $\mathsf{L} = P^+C^TR^{-1}$이다.

**3단계: (2).** $v = x - m$, $e = y - Cm$이라 하자. $y - Cx = e - Cv$이므로 (2)의 왼쪽은
$$
\begin{aligned}
&q_{P^{-1}}(v) + q_{R^{-1}}(e - Cv) \\
&\quad = q_W(v) - 2\langle C^TR^{-1}e, v \rangle \\
&\qquad + q_{R^{-1}}(e)
\end{aligned}
$$
이다. 2단계에서 $C^TR^{-1}e = W\mathsf{L}e$이고, $W$가 대칭이므로 $q_W(v - \mathsf{L}e) = q_W(v) - 2\langle W\mathsf{L}e, v \rangle + q_W(\mathsf{L}e)$이다. 따라서 왼쪽은
$$
\begin{aligned}
&q_W(v - \mathsf{L}e) \\
&\quad + q_{R^{-1}}(e) - q_W(\mathsf{L}e)
\end{aligned}
$$
와 같다. 한편
$$
\begin{aligned}
q_W(\mathsf{L}e) &= \langle C^TR^{-1}e, \mathsf{L}e \rangle \\
&= \langle R^{-1}e, C\mathsf{L}e \rangle
\end{aligned}
$$
이고 $C\mathsf{L} = CPC^TM^{-1} = (M - R)M^{-1} = I_r - RM^{-1}$이므로
$$
\begin{aligned}
q_W(\mathsf{L}e) &= q_{R^{-1}}(e) \\
&\quad - \langle R^{-1}e, RM^{-1}e \rangle \\
&= q_{R^{-1}}(e) - \langle e, M^{-1}e \rangle
\end{aligned}
$$
이다. 마지막 등호에서는 $R$가 대칭이라는 것을 썼다. 그러므로 왼쪽은 $q_W(v - \mathsf{L}e) + q_{M^{-1}}(e)$이다. $W = (P^+)^{-1}$이고 $v - \mathsf{L}e = x - m^+$이므로 (2)이다.

**4단계: (3)과 (4).** $(P^+)^{-1}$이 양의 정부호이므로 (2)의 오른쪽의 첫 항은 $0$ 이상이고 $x = m^+$일 때만 $0$이다. 둘째 항은 $x$에 따라 달라지지 않는다. 이것이 (3)이다.

(4)에서는 $r = n$으로 두고 $C$, $R$, $y$ 자리에 $A$, $Q$, $z$를 넣는다. 이때 $M$은 $APA^T + Q$이므로 (1)에 의해 양의 정부호이고, (3)의 최솟값은 $q_{(APA^T + Q)^{-1}}(z - Am)$이며 최솟값을 이루는 점은 $m + PA^T(APA^T + Q)^{-1}(z - Am)$ 하나뿐이다. 이 과정에서 $A$의 역행렬은 쓰이지 않는다.
:::

## 예시와 반례

:::example[두 수의 절충]
$n = r = 1$이고 $P = R = C = 1$, $m = 0$이면 $M = 2$, $\mathsf{L} = P^+ = \frac{1}{2}$, $m^+ = \frac{y}{2}$이고 (2)는
$$
x^2 + (y - x)^2 = 2\Bigl(x - \frac{y}{2}\Bigr)^2 + \frac{y^2}{2}
$$
입니다. 똑같이 믿는 두 값 $0$과 $y$를 절충하면 가운데 점이 나옵니다. $R$를 $1$ 대신 양수 $\rho$로 두면 $m^+ = \frac{y}{1 + \rho}$입니다. $\rho$가 $0$에 가까우면 측정값을 거의 그대로 받아들이고, $\rho$가 크면 거의 움직이지 않습니다.
:::

:::example[재지 않은 성분도 고쳐진다]
$n = 2$, $r = 1$이고
$$
\begin{gathered}
P = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \quad C = \begin{pmatrix} 1 & 0 \end{pmatrix}, \\
R = 1, \quad m = (0, 0)
\end{gathered}
$$
이라 합시다. 첫 성분만 재는 경우입니다. $M = 2 + 1 = 3$이고
$$
\mathsf{L} = \begin{pmatrix} \frac{2}{3} \\ \frac{1}{3} \end{pmatrix}, \quad P^+ = \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{5}{3} \end{pmatrix}
$$
입니다. $y = 3$이면 $m^+ = (2, 1)$입니다. 둘째 성분은 재지 않았는데도 $0$에서 $1$로 고쳐졌습니다. $P$의 대각선 밖의 성분 $1$이 두 성분의 오차가 함께 움직인다고 말해 주기 때문입니다. 최솟값은 $\frac{3^2}{3} = 3$이고, $x = (2, 1)$을 왼쪽에 넣으면 $q_{P^{-1}}(2, 1) + (3 - 2)^2 = 2 + 1 = 3$으로 같습니다.
:::

:::example[A 가 영행렬일 때]
(4)에서 $A = O$이면 왼쪽은 $q_{P^{-1}}(x - m) + q_{Q^{-1}}(z)$이므로 $x = m$일 때 최솟값 $q_{Q^{-1}}(z)$를 가집니다. 오른쪽의 식도 $APA^T + Q = Q$, $Am = 0$이어서 같은 값입니다. $x$를 잊어버리는 옮기기에서는 $z$에 대해 아는 것이 $Q$뿐입니다.
:::

:::counterexample[R 가 양의 정부호가 아닐 때]
$n = r = 1$, $P = C = 1$, $m = 0$이고 $R = -\frac{1}{2}$이라 하면 $M = \frac{1}{2}$, $m^+ = 2y$이고 등식
$$
x^2 - 2(y - x)^2 = -(x - 2y)^2 + 2y^2
$$
이 성립합니다. 등식의 꼴은 (2)와 같지만 $(P^+)^{-1} = -1$이 음수이므로 $x = 2y$는 최솟값이 아니라 최댓값을 줍니다. (3)에는 부호에 관한 가정이 필요합니다.
:::

## 확인 질문

:::check[C 가 영행렬이면 m⁺ 와 P⁺ 는 무엇인가?]
$\mathsf{L} = PC^TM^{-1} = O$이므로 $m^+ = m$, $P^+ = P$입니다. $x$에 관해 아무것도 알려 주지 않는 측정이므로 추정이 바뀌지 않습니다. 남는 상수는 $M = R$이므로 $q_{R^{-1}}(y)$입니다.
:::

:::check[측정을 하고 나면 P 에서 P⁺ 를 뺀 행렬의 이차형식은 언제나 0 이상인가?]
그렇습니다. $P - P^+ = \mathsf{L}CP = PC^TM^{-1}CP$이므로 그 이차형식은 $v$에서 $q_{M^{-1}}(CPv)$이고, $M^{-1}$이 양의 정부호이므로 $0$ 이상입니다. $CPv = 0$인 방향에서는 $0$입니다. 측정이 불확실한 정도를 키우는 일은 없지만, 어떤 방향으로는 줄이지 못할 수 있습니다.
:::
