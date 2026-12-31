---
title: 나이퀴스트 판정
title_en: The Nyquist Criterion
aliases: [나이퀴스트 안정성 판별법, 나이퀴스트 곡선, Nyquist stability criterion, Nyquist plot]
kind: theorem
field: control-theory
msc: ["93D20", "93C80", "30C15"]
level: undergrad
summary: 되먹임하기 전의 전달함수가 허수축 위에서 그리는 닫힌 곡선이 −1을 몇 번 감는지를 세면, 되먹임한 계의 불안정한 근의 개수를 알 수 있다.
requires: [argument-change-along-imaginary-axis, winding-number, transfer-function, stabilizability-and-detectability, hurwitz-determinants, integrals-of-real-rational-functions, polar-form, limit-of-composition, degree-of-a-polynomial]
proof: full
sources:
  - ref: sasane-abstract-nyquist-criterion
    loc: "1절 Introduction, p.1; 4절 Theorem 4.1, pp.4–5; 5.1절 The disk algebra, Corollary 5.2, pp.6–7"
    checked: original
    note: "출처는 여러 종류의 전달함수에 통하는 추상적인 판정을 Theorem 4.1로 증명하고, 원판 위의 함수에 대한 꼴을 Corollary 5.2로 적는다. 출처는 det(I − CP)의 곡선이 0을 감는 수를 세고, 이 항목은 L의 곡선이 −1을 감는 수를 센다. 이 항목은 입력과 출력이 하나씩이고 허수축 위에 근이 없는 유리함수만 다루며, 증명은 허수축을 따라 변하는 편각을 분자와 분모에서 견주는 것으로 이 사이트에서 썼다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "9.4절 Zeros and sensitivity, Figure 9.2, pp.160–161"
    checked: original
    note: "판정을 이름으로 인용해, 곡선이 −1을 세 번 감으므로 되먹임한 계가 점근 안정하다고 읽는 예를 든다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수, $D$는 차수가 $n$인 모닉 실계수 다항식, $N$은 $0$이거나 차수가 $n$보다 작은 실계수 다항식이고 $L = N/D$이다. $D$와 $D + N$은 허수축 위에 근을 갖지 않는다고 하자. $D$와 $D + N$에서 [[argument-change-along-imaginary-axis|오른쪽 반평면의 근의 개수]]를 각각 $P$와 $Z$로 쓴다. 같은 근은 나타나는 횟수만큼 센다. [[winding-number|감는 수]] $W(\gamma, a)$는 닫힌 연속 경로 $\gamma$가 $a$의 둘레를 반시계 방향으로 도는 횟수이다.

**나이퀴스트 곡선.** 함수 $\Gamma : [0, 1] \to \mathbb{C}$를 $\Gamma(0) = \Gamma(1) = 0$이고 $0 < t < 1$에서
$$
\Gamma(t) = L\bigl(i\tan(\pi t - \pi/2)\bigr)
$$
로 정하고 $L$의 **나이퀴스트 곡선**(Nyquist curve)이라 한다. $t$가 $0$에서 $1$로 갈 때 $\omega = \tan(\pi t - \pi/2)$는 $-\infty$에서 $\infty$로 커지므로, 이것은 $L(i\omega)$가 그리는 곡선의 두 끝을 $0$으로 이은 것이다.

다음이 성립한다.

1. (닫힌 경로) $\Gamma$는 연속이고 $-1$을 지나지 않는다.
2. (근의 셈) $W(\Gamma, -1) = P - Z$이다.
3. (나이퀴스트 판정) $D + N$이 후르비츠 다항식인 것은 정확히 $W(\Gamma, -1) = P$일 때이다. 특히 $D$가 후르비츠 다항식이면, $D + N$이 후르비츠 다항식인 것은 정확히 $W(\Gamma, -1) = 0$일 때이다.
4. (되먹임한 계) $(A, b, c)$가 $m = p = 1$이고 차수가 $n$인 계이며 $D = p_A$, $N = c\operatorname{adj}(XI_n - A)b$이면, $L$은 $(A, b, c)$의 [[transfer-function|전달함수]]이고 $D + N = p_{A-bc}$이다. 따라서 $D$와 $D + N$이 허수축 위에 근을 갖지 않을 때, $u = -y + v$로 되먹임한 계의 행렬 $A - bc$가 [[stabilizability-and-detectability|후르비츠 행렬]]인 것은 정확히 $W(\Gamma, -1) = P$일 때이다.
:::

:::english
Let $D$ be a monic real polynomial of degree $n \ge 1$, let $N$ be a real polynomial that is $0$ or of degree less than $n$, and put $L = N/D$. Assume that $D$ and $D + N$ have no roots on the imaginary axis. Let $P$ and $Z$ be the numbers of roots of $D$ and of $D + N$ with positive real part, counted with multiplicity. $W(\gamma, a)$ is the winding number, counted counterclockwise.

The **Nyquist curve** of $L$ is $\Gamma : [0, 1] \to \mathbb{C}$ with $\Gamma(0) = \Gamma(1) = 0$ and $\Gamma(t) = L(i\tan(\pi t - \pi/2))$ for $0 < t < 1$. It is the curve traced by $L(i\omega)$ as $\omega$ increases, closed up at $0$.

1. $\Gamma$ is continuous and does not pass through $-1$.
2. $W(\Gamma, -1) = P - Z$.
3. $D + N$ is Hurwitz if and only if $W(\Gamma, -1) = P$. In particular, if $D$ is Hurwitz, then $D + N$ is Hurwitz if and only if $W(\Gamma, -1) = 0$.
4. Let $(A, b, c)$ be a system of order $n$ with one input and one output, $D = p_A$ and $N = c\operatorname{adj}(XI_n - A)b$. Then $L$ is its transfer function and $D + N = p_{A-bc}$. Hence, when $D$ and $D + N$ have no roots on the imaginary axis, the matrix $A - bc$ of the system with feedback $u = -y + v$ is Hurwitz if and only if $W(\Gamma, -1) = P$.
:::

## 직관

되먹임을 걸기 전에, 그 되먹임이 안정할지 미리 알고 싶습니다. 되먹임하기 전의 계가 안정하다면, 할 수 있는 실험은 여러 빠르기 $\omega$로 흔드는 입력을 넣고 출력의 크기와 늦어짐을 재는 것입니다. 그 결과를 복소수로 적으면 $L(i\omega)$이고, $\omega$를 바꾸어 가며 찍은 점들이 나이퀴스트 곡선입니다.

왜 하필 $-1$일까요? 되돌리는 신호에는 음의 부호가 붙습니다. $L(i\omega) = -1$이면 한 바퀴 돌아온 신호가 처음 신호와 똑같아져서, 밖에서 아무것도 넣지 않아도 흔들림이 스스로 이어집니다. 곡선이 $-1$을 지나는 때가 안정과 불안정의 경계입니다. 이득을 천천히 키우면 곡선이 부풀고, $-1$을 넘어가면 불안정한 근의 개수가 바뀝니다.

근의 개수를 정확히 세는 것은 편각입니다. $-1$에서 곡선의 점을 가리키는 화살표는 $1 + L = (D + N)/D$입니다. 이 화살표가 도는 양은 분자의 편각의 변화에서 분모의 것을 뺀 것이고, 그 둘은 허수축을 따라 변하는 편각의 정리로 이미 알고 있습니다.

## 증명

:::idea
$1 + L(i\omega) = (D + N)(i\omega)/D(i\omega)$의 연속인 편각을 분자와 분모의 연속인 편각의 차로 만든다.
:::

:::hint
$D + N$은 $D$와 차수가 같습니다. 두 다항식에서 왼쪽과 오른쪽의 근의 개수의 합은 모두 $n$입니다.
:::

:::proof
$0 < t < 1$에서 $\omega(t) = \tan(\pi t - \pi/2)$로 쓰자. $\omega$는 $(0, 1)$에서 $\mathbb{R}$로 가는 순증가인 연속 전단사이고 $t$가 $0$으로 갈 때 $-\infty$로, $1$로 갈 때 $\infty$로 발산한다([[integrals-of-real-rational-functions|아크탄젠트]]의 (1)).

**(1)** $D$가 허수축 위에 근을 갖지 않으므로 $L(i\omega)$는 $\omega$의 연속함수이다. $|\omega|$가 $\infty$로 갈 때 $D(i\omega)/(i\omega)^n$은 $1$로, $N(i\omega)/(i\omega)^n$은 $0$으로 가므로 $L(i\omega)$는 $0$으로 간다. 따라서 $\Gamma$는 두 끝에서도 연속이다. $\Gamma(0) = \Gamma(1) = 0 \ne -1$이고, $L(i\omega) = -1$이면 $(D + N)(i\omega) = 0$이 되어 가정에 어긋난다.

**(2)** $N$의 차수가 $n$보다 작으므로 $D + N$은 차수가 $n$인 모닉 다항식이다. $D + N$과 $D$에 대하여 [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 (1)의 연속함수를 $\theta_1$, $\theta_2$라 하자. $\vartheta(t) = \theta_1(\omega(t)) - \theta_2(\omega(t))$는 $(0, 1)$에서 연속이고
$$
\begin{aligned}
\Gamma(t) + 1 &= \frac{(D + N)(i\omega(t))}{D(i\omega(t))} \\
&= |\Gamma(t) + 1|\exp(i\vartheta(t))
\end{aligned}
$$
이다. 그 항목의 (2)에 의해 $\theta_1$과 $\theta_2$는 양 끝에서 극한을 가지므로 $\vartheta$를 $[0, 1]$의 연속함수로 늘일 수 있고, 위의 등식은 연속성에 의해 $t = 0$과 $t = 1$에서도 성립한다. 왼쪽 반평면의 근의 개수는 $D + N$이 $n - Z$, $D$가 $n - P$이므로 같은 번호에 의해
$$
\begin{aligned}
&\vartheta(1) - \vartheta(0) \\
&= \pi(n - 2Z) - \pi(n - 2P) \\
&= 2\pi(P - Z)
\end{aligned}
$$
이다. [[winding-number|감는 수]]의 (2)의 (i)에 의해 $W(\Gamma, -1) = P - Z$이다.

**(3)** $D + N$은 허수축 위에 근을 갖지 않으므로 후르비츠 다항식인 것은 $Z = 0$인 것과 같고, (2)에 의해 $W(\Gamma, -1) = P$인 것과 같다. $D$가 후르비츠 다항식이면 $P = 0$이다.

**(4)** [[transfer-function|전달함수]]의 (5)에 의해 $D + N = p_{A-bc}$이고, 정의에 의해 $L = N/p_A$는 전달함수이다. $A - bc$가 후르비츠 행렬인 것은 $p_{A-bc}$가 후르비츠 다항식인 것이므로 (3)을 쓴다.
:::

## 예시와 반례

:::example[일차 지연 셋을 이은 계]
$K \ne 0$이고 $L = K/(X + 1)^3$이라 합시다. $D = (X + 1)^3$은 후르비츠 다항식이므로 $P = 0$입니다. $(1 + i\omega)^3 = (1 - 3\omega^2) + i(3\omega - \omega^3)$이므로 곡선이 실수축과 만나는 것은 $\omega = 0$일 때의 $K$, $\omega = \pm\sqrt{3}$일 때의 $-K/8$, 그리고 양 끝의 $0$입니다.

$K > 0$이라 합시다. $K < 8$이면 $-1 < -K/8$이고, 곡선은 $-1$에서 왼쪽으로 뻗은 반직선과 만나지 않으므로 $-1$을 감지 않습니다. $K > 8$이면 $\omega = \sqrt{3}$과 $\omega = -\sqrt{3}$에서 그 반직선을 한 번씩 건넙니다. $\omega = 0$에서의 값이 $K$이고 $\omega$가 커지면 편각이 줄어드므로 두 번 모두 시계 방향이고, $W(\Gamma, -1) = -2$입니다. (2)에 의해 $Z = 2$입니다.

$K = 8$이면 곡선이 $-1$을 지나므로 가정에서 빠집니다. 계수로 확인해 봅시다. $D + N = X^3 + 3X^2 + 3X + (1 + K)$이고 [[hurwitz-determinants|후르비츠 행렬식 판정]]의 (3)에 의해 후르비츠 다항식인 것은 $1 + K > 0$이고 $9 > 1 + K$, 곧 $-1 < K < 8$일 때입니다.
:::

:::example[불안정한 계를 되먹임으로 안정하게 하기]
$L = K/(X - 1)$이면 $D = X - 1$이고 $P = 1$입니다. $D + N = X - 1 + K$는 $K > 1$일 때 후르비츠 다항식이고, $K \ne 1$이면 허수축 위에 근이 없습니다. $L(i\omega) = K/(i\omega - 1)$은 $0$과 $-K$를 지름의 양 끝으로 하는 원을 그립니다. $K > 1$이면 $-1$이 원의 안에 있고 곡선은 반시계 방향으로 한 바퀴 돌아 $W(\Gamma, -1) = 1 = P$입니다. $D$가 후르비츠 다항식이 아닐 때는 $-1$을 감아야 안정합니다.
:::

:::counterexample[가정이 깨진 경우]
$L = K/X$이면 $D = X$의 근 $0$이 허수축 위에 있습니다. $L(i\omega) = -iK/\omega$는 $\omega = 0$에서 정해지지 않으므로 $\Gamma$를 만들 수 없습니다. 그래도 $D + N = X + K$는 $K > 0$이면 후르비츠 다항식입니다. 이 정리가 말하지 않는 경우일 뿐입니다.
:::

## 확인 질문

:::check[$N = 0$이면 (2)는 무엇을 말하는가?]
$\Gamma$는 값이 $0$인 상수 경로이고 $W(\Gamma, -1) = 0$입니다. $D + N = D$이므로 $Z = P$이고 등식이 맞습니다.
:::

:::check[시계 방향으로 감는 횟수를 세는 책에서는 (2)가 어떻게 적히는가?]
시계 방향으로 도는 횟수를 $W'$이라 하면 $W' = -W(\Gamma, -1) = Z - P$입니다. $Z = P + W'$으로 적습니다. 책을 볼 때는 곡선을 따라가는 방향과 세는 방향을 먼저 살펴야 합니다.
:::
