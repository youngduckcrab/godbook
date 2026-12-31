---
title: 충격응답과 마르코프 매개변수
title_en: Impulse Response and Markov Parameters
aliases: [임펄스 응답, 마르코프 파라미터, 주파수 응답, impulse response, Markov parameters, frequency response, zero-state response]
kind: theorem
field: control-theory
msc: ["93B15", "93C05"]
level: undergrad
summary: 처음 상태가 0일 때 출력은 입력과 충격응답의 합성곱이다. 두 계의 입출력 관계가 같은 것은 충격응답이 같은 것, 행렬의 열 CAᵏB가 같은 것, 전달함수가 같은 것과 모두 같다.
requires: [transfer-function, observability, linear-control-system, matrix-exponential, derivative-of-matrix-exponential, cayley-hamilton-theorem, piecewise-c1-function, stability-of-linear-systems, stabilizability-and-detectability, complex-matrix-exponential-laws, complex-exponential-function, degree-of-a-polynomial, finite-sum-of-reals]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "3.1절 LTI state space models, p.48"
    checked: original
    note: "출처는 충격응답을 전달함수의 라플라스 역변환으로 정하고 출력을 합성곱으로 쓴다. 이 항목은 충격응답을 행렬 지수로 바로 정하고, 전달함수와의 관계를 (2)의 등식으로 적는다."
  - ref: petreczky-bako-van-schuppen-switched-realization
    loc: "2절, p.4"
    checked: original
    note: "출처는 이산시간의 계를 다루고, 처음 상태에서 나온 몫 $CA^kx_0$과 입력에서 나온 몫 $CA^kB$를 나란히 붙인 행렬을 마르코프 매개변수라 한다. 이 항목은 뒤의 몫만 그렇게 부른다. 계가 주어진 입출력 관계를 실현하는 것이 이 두 몫이 맞는 것과 같다는 것을 증명 없이 적는다. (3)에서 (i)과 (iii)이 같다는 것에 해당한다."
  - ref: oymak-ozay-lti-identification
    loc: "2절 Problem Setup, p.2"
    checked: original
    note: "이산시간의 계에서 첫 마르코프 매개변수를 D로, 나머지를 $CA^iB$로 정한다. 이 항목에는 D가 없으므로 출처의 둘째 것이 $h_0$이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $(A, B, C)$는 [[transfer-function|전달함수]]에서 정한 차수 $n$의 계이다. $G_{A,B,C}$와 진분수식은 그 항목의 것이고, 제어와 궤적은 [[linear-control-system|선형 제어계]]의 것이다. $\mathbb{R}(X)$의 원소를 성분으로 갖는 행렬이 진분수식이라는 것은 모든 성분이 그렇다는 뜻이다. 실행렬을 복소벡터에 곱할 때는 성분을 복소수로 옮겨 곱한다.

**충격응답과 마르코프 매개변수.** 실수 $t$와 정수 $k \ge 0$에 대하여
$$
\begin{aligned}
h(t) &= C\exp(tA)B, \\
h_k &= CA^kB
\end{aligned}
$$
로 둔다. 둘 다 $p \times m$ 행렬이다. 행렬값 함수 $h$를 $(A, B, C)$의 **충격응답**(impulse response)이라 하고, $h_0, h_1, h_2, \dots$를 $(A, B, C)$의 **마르코프 매개변수**(Markov parameters)라 한다. 처음 상태가 $0$인 궤적의 출력을 **영상태 출력**(zero-state output)이라 한다.

다음이 성립한다.

1. (영상태 출력) $T > 0$이고 $u$가 $[0, T]$ 위의 제어이면, $u$의 영상태 출력은 모든 $t \in [0, T]$에서
   $$
   y(t) = \int_0^t h(t - s)u(s)\,ds
   $$
   이다.
2. (전달함수의 전개) 모든 정수 $K \ge 0$에서
   $$
   \begin{aligned}
   &X^KG_{A,B,C} \\
   &= \sum_{k=0}^{K-1}X^{K-1-k}h_k \\
   &\quad + C(XI_n - A)^{-1}A^KB
   \end{aligned}
   $$
   이고 마지막 항은 진분수식이다($K = 0$이면 합은 $O$이다).
3. (같은 입출력 관계) $(A', B', C')$이 차수가 $n'$이고 $m$, $p$가 같은 계이며 그 충격응답과 마르코프 매개변수를 $h'(t)$, $h'_k$로 쓰자. 다음 다섯은 서로 같다.
   - (i) 어떤 $T > 0$이 있어 $[0, T]$ 위의 모든 제어에 대하여 두 계의 영상태 출력이 같다.
   - (ii) 어떤 $T > 0$이 있어 모든 $t \in [0, T]$에서 $h(t) = h'(t)$이다.
   - (iii) 모든 $k \ge 0$에서 $h_k = h'_k$이다.
   - (iv) $0 \le k \le n + n' - 1$인 모든 $k$에서 $h_k = h'_k$이다.
   - (v) $G_{A,B,C} = G_{A',B',C'}$이다.

   이때 모든 실수 $t$에서 $h(t) = h'(t)$이고, (i)은 모든 $T > 0$에서 성립한다.
4. (주파수 응답) $A$가 [[stabilizability-and-detectability|후르비츠 행렬]]이고 $\omega \in \mathbb{R}$, $w \in \mathbb{C}^m$이라 하자. $[0, \infty)$ 위의 제어 $u(t) = \operatorname{Re}(\exp(i\omega t)w)$에 대하여, 처음 상태가 무엇이든 출력 $y$는 $t$가 $\infty$로 갈 때
   $$
   \begin{aligned}
   &y(t) \\
   &\ - \operatorname{Re}\bigl(\exp(i\omega t)G_{A,B,C}(i\omega)w\bigr) \\
   &\to 0
   \end{aligned}
   $$
   을 만족한다.
:::

:::english
Let $(A, B, C)$ be a system of order $n$ with $m$ inputs and $p$ outputs. For real $t$ and integers $k \ge 0$ put $h(t) = C\exp(tA)B$ and $h_k = CA^kB$. The function $h$ is the **impulse response** and $h_0, h_1, \dots$ are the **Markov parameters** of $(A, B, C)$. The output of the trajectory with initial state $0$ is the **zero-state output**.

1. If $u$ is a control on $[0, T]$, its zero-state output is $y(t) = \int_0^t h(t - s)u(s)\,ds$.
2. For every integer $K \ge 0$, $X^KG_{A,B,C} = \sum_{k=0}^{K-1}X^{K-1-k}h_k + C(XI_n - A)^{-1}A^KB$, and the last term is strictly proper.
3. Let $(A', B', C')$ be a system of order $n'$ with the same $m$ and $p$, with impulse response $h'(t)$ and Markov parameters $h'_k$. The following are equivalent: (i) for some $T > 0$ the two systems have the same zero-state output for every control on $[0, T]$; (ii) for some $T > 0$, $h = h'$ on $[0, T]$; (iii) $h_k = h'_k$ for all $k \ge 0$; (iv) $h_k = h'_k$ for $0 \le k \le n + n' - 1$; (v) $G_{A,B,C} = G_{A',B',C'}$. In that case $h(t) = h'(t)$ for all real $t$, and (i) holds for every $T > 0$.
4. Let $A$ be Hurwitz, $\omega \in \mathbb{R}$ and $w \in \mathbb{C}^m$. For the control $u(t) = \operatorname{Re}(\exp(i\omega t)w)$ on $[0, \infty)$ and any initial state, the output satisfies $y(t) - \operatorname{Re}(\exp(i\omega t)G_{A,B,C}(i\omega)w) \to 0$ as $t \to \infty$.
:::

## 직관

종을 한 번 짧게 치고 울림을 듣는다고 합시다. 그 울림이 충격응답입니다. 어떤 입력이든 짧은 두드림을 이어 붙인 것으로 볼 수 있고, 시각 $s$에 $u(s)$만큼 두드린 것은 시각 $t$에 $h(t - s)u(s)$만큼 남아 있습니다. 이것을 모두 더한 것이 (1)의 적분입니다. 식의 증명에는 이 비유가 필요 없고, 해의 공식에 $C$를 곱하기만 하면 됩니다.

같은 정보를 적는 방법이 셋 있습니다. 울림 $h(t)$ 자체, $h$를 $0$에서 거듭 미분한 값 $h_k$, 그리고 전달함수입니다. (2)는 전달함수를 $X$의 큰 값 쪽에서 본 전개입니다. 형식적으로 쓰면 $G = h_0X^{-1} + h_1X^{-2} + h_2X^{-3} + \cdots$입니다. $X^K$을 곱해 앞의 $K$개를 다항식으로 끌어내면 나머지가 진분수식이라는 것이 (2)의 정확한 뜻입니다.

(3)의 (iv)는 무한히 많은 등식을 다 볼 필요가 없다는 말입니다. 두 계의 차수의 합만큼만 맞으면 나머지는 저절로 맞습니다.

## 증명

:::idea
두 계의 차이를 하나의 큰 계로 본다. $\bar A = \operatorname{diag}(A, A')$, $\bar B = \begin{pmatrix} B \\ B' \end{pmatrix}$, $\bar C = \begin{pmatrix} C & -C' \end{pmatrix}$이면 그 충격응답, 마르코프 매개변수, 전달함수는 모두 두 계의 것의 차이다. 그러면 (3)은 모두가 $0$이라는 다섯 조건의 비교가 된다.
:::

:::hint
(i)에서 (ii)로 갈 때는 충격응답 자체를 전치해 입력으로 넣어 보십시오.
:::

:::hint
(4)에서는 $\operatorname{Re}(\exp(i\omega t)\xi)$ 꼴의 궤적을 하나 찾고, 다른 궤적과의 차를 보십시오.
:::

:::proof
**(1)** [[linear-control-system|선형 제어계]]의 (1)에서 처음 상태를 $0$으로 두고 양변에 $C$를 곱한다. 같은 항목의 (6)의 (ii)에 의해 $C$는 적분 안으로 들어간다.

**(2)** $K = 0$이면 정의이다. $K \ge 1$이면
$$
\begin{aligned}
&(XI_n - A)\sum_{k=0}^{K-1}X^{K-1-k}A^k \\
&\quad = X^KI_n - A^K
\end{aligned}
$$
이다. 전개하면 이웃한 항이 지워지기 때문이다. 왼쪽에 $C(XI_n - A)^{-1}$, 오른쪽에 $B$를 곱하고 옮기면 적은 등식이다. 마지막 항은 $(A, A^KB, C)$의 전달함수이므로 진분수식이다.

**(3)의 준비.** 아이디어에서 정한 $(\bar A, \bar B, \bar C)$는 차수가 $\bar n = n + n'$인 계이다. $\bar A^k$와 $\exp(t\bar A)$, $(XI_{\bar n} - \bar A)^{-1}$은 모두 두 블록을 대각선에 놓은 것이므로, $\bar h(t) = h(t) - h'(t)$, $\bar h_k = h_k - h'_k$이고 $\bar G = G_{\bar A,\bar B,\bar C} = G_{A,B,C} - G_{A',B',C'}$이다. 영상태 출력도 (1)에 의해 두 계의 것의 차이다. 그러므로 $(\bar A, \bar B, \bar C)$에 대하여 다음 다섯이 같다는 것을 보이면 된다. (i′) 어떤 $T$에서 영상태 출력이 모두 $0$이다. (ii′) 어떤 $T$에서 $\bar h = O$가 $[0, T]$에서 성립한다. (iii′) 모든 $k$에서 $\bar h_k = O$이다. (iv′) $k \le \bar n - 1$에서 $\bar h_k = O$이다. (v′) $\bar G = O$이다.

**(iii′)에서 (i′)과 (ii′)으로.** [[matrix-exponential|행렬 지수]]의 (4)에 의해 $\bar h(t)$의 성분은 $t^k\bar h_k/k!$의 성분을 더한 급수의 합이므로 모든 실수 $t$에서 $\bar h(t) = O$이다. 따라서 모든 $T$에서 (ii′)이고, (1)에 의해 모든 $T$에서 (i′)이다.

**(i′)에서 (ii′)으로.** $T$가 (i′)의 것이고 $1 \le i \le p$라 하자. $u(s) = \bar h(T - s)^Te_i$는 $[0, T]$에서 연속이므로 제어이다. 그 영상태 출력의 $T$에서의 $i$번째 성분은
$$
\int_0^T \lVert \bar h(T - s)^Te_i \rVert^2\,ds
$$
이고 이것이 $0$이다. 피적분함수가 $0$ 이상인 연속함수이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $[0, T]$에서 $0$이다. $i$는 임의이므로 $[0, T]$에서 $\bar h = O$이다.

**(ii′)에서 (iii′)으로.** $\bar h$를 $k$번 미분하면 $\bar C\bar A^k\exp(t\bar A)\bar B$이다([[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)). $(0, T)$에서 이것이 $O$이고 $t$의 연속함수이므로 $t = 0$에서도 $O$이다. 곧 $\bar h_k = O$이다.

**(iv′)에서 (iii′)으로.** [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)에 의해 $\bar A^{\bar n}$은 $I_{\bar n}, \bar A, \dots, \bar A^{\bar n - 1}$의 일차결합이고, $\bar A$를 거듭 곱하면 $k \ge \bar n$인 모든 $\bar A^k$도 그렇다. 앞에 $\bar C$, 뒤에 $\bar B$를 곱하면 $\bar h_k = O$이다. 거꾸로 (iii′)이면 (iv′)인 것은 분명하다.

**(v′)과 (iii′).** $\bar G = O$이면 (2)에 의해 모든 $K \ge 1$에서 $\sum_{k=0}^{K-1}X^{K-1-k}\bar h_k$의 성분은 진분수식이면서 다항식이다. 분모가 $1$인 진분수식은 $0$뿐이므로 이 합은 $O$이고, 그 상수항인 $\bar h_{K-1}$이 $O$이다. 거꾸로 모든 $\bar h_k = O$라 하고 $p_{\bar A} = \sum_{j=0}^{\bar n}\alpha_jX^j$라 하자. (2)에 $\alpha_j$를 곱해 $K = j$에 대하여 더하면
$$
\begin{aligned}
p_{\bar A}\bar G &= \bar C(XI_{\bar n} - \bar A)^{-1}p_{\bar A}(\bar A)\bar B \\
&= O
\end{aligned}
$$
이다. 마지막은 $p_{\bar A}(\bar A) = O$라는 케일리–해밀턴 정리이다. $p_{\bar A} \ne 0$이므로 $\bar G = O$이다.

**(4)** $i\omega$는 $p_A$의 근이 아니므로 $\xi = (i\omega I_n - A)^{-1}Bw$가 있고 $i\omega\xi = A\xi + Bw$이다. $x_1(t) = \operatorname{Re}(\exp(i\omega t)\xi)$로 두면
$$
\begin{aligned}
x_1'(t) &= \operatorname{Re}\bigl(\exp(i\omega t)i\omega\xi\bigr) \\
&= Ax_1(t) + Bu(t)
\end{aligned}
$$
이므로 $x_1$은 $u$에 대한 궤적이다. $x$가 $u$에 대한 다른 궤적이면 선형 제어계의 (3)에 의해 $x - x_1$은 제어가 $0$인 궤적이고 $x(t) - x_1(t) = \exp(tA)(x(0) - x_1(0))$이다. $A$가 후르비츠 행렬이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 이것은 $0$으로 간다. $C$를 곱하면 $Cx(t) - Cx_1(t)$가 $0$으로 가고, $Cx_1(t) = \operatorname{Re}(\exp(i\omega t)C\xi)$이며 $C\xi = G_{A,B,C}(i\omega)w$이다([[transfer-function|전달함수]]의 (2)).
:::

## 예시와 반례

:::example[온도계의 느린 반응]
$x' = -x + u$, $y = x$이면 $h(t) = \exp(-t)$, $h_k = (-1)^k$이고 전달함수는 $1/(X + 1)$입니다. $u(t) = \cos\omega t$를 넣으면 (4)에서 $w = 1$이고 $G(i\omega) = 1/(1 + i\omega)$입니다. 이 수의 절댓값은 $1/\sqrt{1 + \omega^2}$이므로, 시간이 지나면 출력은 같은 빠르기로 흔들리되 폭이 그만큼 줄어듭니다. 바깥 온도가 빠르게 흔들릴수록 온도계는 거의 움직이지 않습니다.
:::

:::counterexample[마르코프 매개변수를 하나 덜 비교한 경우]
$m = p = 1$이고 $(A, b, c) = (0, 1, 1)$, $(A', b', c') = (1, 1, 1)$이면 $h_0 = h'_0 = 1$이지만 $h_1 = 0$, $h'_1 = 1$입니다. $n + n' = 2$이므로 (iv)는 $k = 0$과 $k = 1$을 모두 보라고 합니다. 하나만 보면 $1/X$와 $1/(X - 1)$을 구별하지 못합니다.
:::

## 확인 질문

:::check[$CB = O$이면 충격응답은 $t = 0$에서 어떤 값인가? 그것은 무엇을 뜻하는가?]
$h(0) = h_0 = CB = O$입니다. 입력을 갑자기 켰을 때 출력의 기울기가 곧바로 튀지 않는다는 뜻입니다. 수레에 힘을 주고 자리를 재면 그렇습니다.
:::

:::check[(4)에서 $\omega = 0$이고 $w$가 실벡터이면 어떤 말이 되는가?]
일정한 입력 $w$를 계속 넣으면 출력이 $G_{A,B,C}(0)w = -CA^{-1}Bw$로 수렴한다는 말입니다. $A$가 후르비츠 행렬이면 $0$이 고윳값이 아니므로 $A^{-1}$이 있습니다.
:::
