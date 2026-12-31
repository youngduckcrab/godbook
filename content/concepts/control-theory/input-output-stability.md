---
title: 입출력 안정성
title_en: Input–Output Stability
aliases: [유계입력 유계출력 안정성, BIBO 안정성, 외부 안정성, BIBO stability, bounded-input bounded-output stability]
kind: theorem
field: control-theory
msc: ["93D25", "93D20"]
level: undergrad
summary: 유계인 입력이 늘 유계인 출력을 내는 것은 충격응답의 크기의 적분이 유한한 것, 전달함수의 모든 극의 실수부가 음수인 것과 같다. 제어가능하고 관측가능하면 이것은 상태 행렬이 후르비츠 행렬이라는 것과도 같다.
requires: [impulse-response-and-markov-parameters, minimal-realization, poles-of-a-transfer-function, hautus-test, observability-gramian, observability, stabilizability-and-detectability, linear-control-system, stability-of-linear-systems, matrix-space-metric, matrix-exponential, positive-definite-matrix, comparison-test-for-improper-integrals, improper-integral, limits-of-exponential-logarithm-and-powers, complex-exponential-function, characteristic-polynomial-over-a-field, bounded-function]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "4장 머리의 예, p.66; 4.7절 Input-output stability, pp.82–83; 6.7절 Exercise 6.7.3, p.118"
    checked: original
    note: "출처는 모든 성분의 극의 실수부가 음수인 것과 같다는 (3)의 판정과, 점근 안정이면 입출력 안정이라는 것을 증명 없이 적는다. 역이 성립하지 않는 까닭으로는 극과 영점이 지워질 수 있다는 것을 들고, p.66에 고윳값이 −1과 2이고 전달함수가 $1/(s + 1)$인 예가 있다. 최소 실현이 입출력 안정하면 점근 안정하다는 것, 곧 (2)의 (iii)에서 (i)로 가는 방향은 Exercise 6.7.3의 문제이다. 이 항목의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $(A, B, C)$는 차수 $n$의 계이다. $h(t) = C\exp(tA)B$는 [[impulse-response-and-markov-parameters|충격응답]]이고, $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬의 노름]]이다. $[0, \infty)$ 위의 제어와 [[stabilizability-and-detectability|후르비츠 행렬]]은 안정화가능성과 검출가능성의 것이다. $[0, \infty)$ 위의 제어 $u$의 영상태 출력은 처음 상태가 $0$인 $[0, \infty)$ 위의 궤적의 출력이다. 실행렬을 복소벡터에 곱할 때는 성분을 복소수로 옮겨 곱한다.

**입출력 안정.** $[0, \infty)$에서 $\mathbb{R}^k$로 가는 함수 $g$가 유계라는 것은 어떤 수 $M$이 있어 모든 $t \ge 0$에서 $\lVert g(t) \rVert \le M$이라는 뜻이다. $[0, \infty)$ 위의 유계인 모든 제어의 영상태 출력이 유계이면 $(A, B, C)$가 **입출력 안정하다**(bounded-input bounded-output stable, BIBO stable)고 한다.

다음이 성립한다.

1. (충분조건) $\int_0^\infty \lVert h(t) \rVert_F\,dt$가 수렴하면 $(A, B, C)$는 입출력 안정하다. 그 값이 $\kappa$이고 제어 $u$가 모든 $t \ge 0$에서 $\lVert u(t) \rVert \le M$이면, 영상태 출력 $y$는 모든 $t \ge 0$에서 $\lVert y(t) \rVert \le \kappa M$이다.
2. (제어가능하고 관측가능할 때) $(A, B)$가 제어가능하고 $(A, C)$가 관측가능하면 다음 셋은 서로 같다.
   - (i) $A$는 후르비츠 행렬이다.
   - (ii) $\int_0^\infty \lVert h(t) \rVert_F\,dt$가 수렴한다.
   - (iii) $(A, B, C)$는 입출력 안정하다.
3. (일반적인 경우) 다음 셋은 서로 같다.
   - (i) $G_{A,B,C}$의 모든 [[poles-of-a-transfer-function|극]]의 실수부가 음수이다.
   - (ii) $\int_0^\infty \lVert h(t) \rVert_F\,dt$가 수렴한다.
   - (iii) $(A, B, C)$는 입출력 안정하다.

   $A$가 후르비츠 행렬이면 이 셋이 성립한다.
:::

:::english
Let $(A, B, C)$ be a system of order $n$ with impulse response $h(t) = C\exp(tA)B$. It is **BIBO stable** if for every bounded control on $[0, \infty)$ the output of the trajectory with initial state $0$ is bounded.

1. If $\int_0^\infty \lVert h(t) \rVert_F\,dt$ converges, then $(A, B, C)$ is BIBO stable. If the value is $\kappa$ and $\lVert u(t) \rVert \le M$ for all $t \ge 0$, the zero-state output satisfies $\lVert y(t) \rVert \le \kappa M$ for all $t \ge 0$.
2. If $(A, B)$ is controllable and $(A, C)$ is observable, the following are equivalent: (i) $A$ is Hurwitz; (ii) $\int_0^\infty \lVert h(t) \rVert_F\,dt$ converges; (iii) $(A, B, C)$ is BIBO stable.
3. In general the following are equivalent: (i) all poles of $G_{A,B,C}$ have negative real part; (ii) $\int_0^\infty \lVert h(t) \rVert_F\,dt$ converges; (iii) $(A, B, C)$ is BIBO stable. They hold if $A$ is Hurwitz.
:::

## 직관

안정하다는 말에는 두 가지 뜻이 있습니다. 하나는 입력 없이 놓아두면 안의 상태가 $0$으로 돌아간다는 것이고, 또 하나는 적당한 크기의 입력을 넣었을 때 출력이 터무니없이 커지지 않는다는 것입니다. 앞의 것은 안을 들여다본 말이고 뒤의 것은 밖에서 본 말입니다.

밖에서 본 안정성이 깨지는 방식은 그네를 떠올리면 알기 쉽습니다. 마찰이 없는 그네를 제 박자에 맞추어 밀면, 미는 힘은 늘 같은 크기여도 폭이 계속 커집니다. 증명에서도 입력을 고윳값의 허수부와 같은 빠르기로 흔듭니다. 입력이 닿는 고윳값의 실수부가 $0$이기만 해도, 그렇게 흔들면 상태는 시간에 비례해 자랍니다.

두 뜻이 갈리는 것은 안에서 일어나는 일이 밖에 보이지 않을 때입니다. 입력이 닿지 않거나 출력에 보이지 않는 부분이 불안정하면, 밖에서는 안정해 보여도 안에서는 무언가가 커지고 있을 수 있습니다. 제어가능하고 관측가능하면 숨는 곳이 없어 두 뜻이 같아집니다.

## 증명

:::idea
어려운 방향은 (2)의 (iii)에서 (i)로 가는 것이다. 실수부가 $0$ 이상인 고윳값이 있으면 그 박자로 흔드는 입력이 상태를 끝없이 키운다. 관측가능하면 상태가 클 때 뒤따르는 한 단위 시간의 출력도 어딘가에서 크다.
:::

:::hint
$A^T\eta = \lambda\eta$인 $\eta$를 잡고 상태의 성분 $\eta^Tx(t)$를 계산하십시오. 하우터스 판정에 의해 $B^T\eta \ne 0$입니다.
:::

:::hint
시각 $t$부터 $t + 1$까지의 출력을, 상태 $x(t)$에서 나온 몫과 그 뒤의 입력에서 나온 몫으로 나누십시오.
:::

:::proof
**(1)** 영상태 출력은 $y(t) = \int_0^t h(t - s)u(s)\,ds$이므로([[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (1))
$$
\begin{aligned}
\lVert y(t) \rVert &\le \int_0^t \lVert h(t - s) \rVert_F\,\lVert u(s) \rVert\,ds \\
&\le M\int_0^t \lVert h(\sigma) \rVert_F\,d\sigma \le \kappa M
\end{aligned}
$$
이다. 첫 부등식은 [[linear-control-system|선형 제어계]]의 (6)의 (iii)과 $\lVert Hw \rVert \le \lVert H \rVert_F\lVert w \rVert$이다.

**(2)의 (i)에서 (ii)로.** [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 양수 $\alpha$와 $c \ge 0$이 있어 $t \ge 0$에서 $\lVert \exp(tA)x \rVert \le c\exp(-\alpha t)\lVert x \rVert$이다. $B$의 열에 쓰면 $\lVert h(t) \rVert_F$는 어떤 상수 $c'$에 대하여 $c'\exp(-\alpha t)$ 이하이고, 이것의 적분이 수렴하므로 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]에 의해 (ii)이다. 이 단계는 제어가능성과 관측가능성을 쓰지 않는다.

**(2)의 (ii)에서 (iii)으로.** (1)이다.

**(2)의 (iii)에서 (i)로: 1단계, 상태가 유계이다.** (iii)을 가정하고 $u$가 $[0, \infty)$ 위의 유계인 제어, $x$가 처음 상태가 $0$인 궤적, $y = Cx$라 하자. $\lVert u(t) \rVert \le M$, $\lVert y(t) \rVert \le R$이라 하자. $t \ge 0$, $0 \le \tau \le 1$이면
$$
\begin{aligned}
y(t + \tau) &= C\exp(\tau A)x(t) \\
&\quad + \int_0^\tau h(\tau - s)u(t + s)\,ds
\end{aligned}
$$
이다(선형 제어계의 (1), (4)). $h$는 연속이므로 $[0, 1]$에서 $\lVert h \rVert_F \le R_1$인 $R_1$이 있고, 마지막 적분의 크기는 $R_1M$ 이하이다. 따라서 $\lVert C\exp(\tau A)x(t) \rVert \le R + R_1M$이다. $(A, C)$가 관측가능하므로 시간 $1$의 그람 행렬 $M_1 = \int_0^1\exp(\tau A^T)C^TC\exp(\tau A)\,d\tau$는 양의 정부호이고([[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)), 그 가장 작은 고윳값을 $\mu > 0$이라 하면
$$
\begin{aligned}
\mu\lVert x(t) \rVert^2 &\le \int_0^1 \lVert C\exp(\tau A)x(t) \rVert^2\,d\tau \\
&\le (R + R_1M)^2
\end{aligned}
$$
이다. 오른쪽은 $t$에 상관없으므로 $x$는 유계이다.

**2단계, 유계가 아닌 상태.** $A$가 후르비츠 행렬이 아니라고 하자. $p_A$의 근 $\lambda = a + i\omega$에서 $a \ge 0$이다. $A^T$의 특성다항식은 $A$의 것과 같으므로 $A^T\eta = \lambda\eta$인 $\eta \in \mathbb{C}^n$, $\eta \ne 0$이 있다. $(A, B)$가 제어가능하므로 [[hautus-test|하우터스 판정]]의 (1)의 (iv)에 의해 $B^T\eta \ne 0$이다. $w = \overline{B^T\eta} \in \mathbb{C}^m$으로 두면 $\eta^TBw = \lVert w \rVert^2 > 0$이다. 두 제어
$$
\begin{aligned}
u_1(t) &= \operatorname{Re}(\exp(i\omega t)w), \\
u_2(t) &= \operatorname{Im}(\exp(i\omega t)w)
\end{aligned}
$$
는 유계이다. 처음 상태가 $0$인 궤적을 $x_1$, $x_2$라 하고 $\zeta = x_1 + ix_2$로 두면 해의 공식에 의해
$$
\begin{aligned}
&\zeta(t) \\
&= \int_0^t \exp(i\omega s)\exp((t - s)A)Bw\,ds
\end{aligned}
$$
이다. $A^T\eta = \lambda\eta$이므로 행렬 지수의 급수에서 $\eta^T\exp(\sigma A) = \exp(\lambda\sigma)\eta^T$이다. 따라서
$$
\begin{aligned}
&\eta^T\zeta(t) \\
&= \lVert w \rVert^2\int_0^t \exp(\lambda(t - s) + i\omega s)\,ds \\
&= \lVert w \rVert^2\exp(i\omega t)\int_0^t \exp(a\sigma)\,d\sigma
\end{aligned}
$$
이다. $a \ge 0$이므로 $\lvert \eta^T\zeta(t) \rvert \ge \lVert w \rVert^2t$이다. 한편 $\lvert \eta^T\zeta(t) \rvert \le \lVert \eta \rVert(\lVert x_1(t) \rVert + \lVert x_2(t) \rVert)$이므로 $x_1$과 $x_2$가 모두 유계일 수는 없다. 이것은 1단계에 어긋난다. 따라서 $A$는 후르비츠 행렬이다.

**(3)** 세 조건은 $h$와 $G_{A,B,C}$만으로 정해진다. 모든 마르코프 매개변수가 $O$이면 $h = O$이고 $G_{A,B,C} = O$이므로 극이 없고 세 조건이 모두 성립한다. 아니면 [[minimal-realization|최소 실현]]의 (3)에 의해 같은 마르코프 매개변수를 갖는 최소 실현 $(A', B', C')$이 있다. 충격응답과 마르코프 매개변수의 (3)에 의해 이 계의 충격응답과 전달함수는 $(A, B, C)$의 것과 같다. $(A', B')$은 제어가능하고 $(A', C')$은 관측가능하므로 (2)에 의해 (ii)와 (iii)은 $A'$이 후르비츠 행렬이라는 것과 같고, [[poles-of-a-transfer-function|전달함수의 극]]의 (2)에 의해 이것은 (i)과 같다. $A$가 후르비츠 행렬이면 전달함수의 극의 (1)에 의해 (i)이 성립한다.
:::

## 예시와 반례

:::example[적분하는 계]
$x' = u$, $y = x$이면 $h(t) = 1$이고 $\int_0^\infty \lVert h \rVert_F$는 발산합니다. 유계인 입력 $u(t) = 1$의 영상태 출력은 $y(t) = t$로 유계가 아닙니다. 전달함수 $1/X$의 극은 $0$이고 실수부가 음수가 아닙니다. 입력이 없으면 상태는 가만히 있으므로, 상태가 커지지 않는다는 것만으로는 입출력 안정이 되지 않습니다.
:::

:::counterexample[밖에서만 안정한 계]
$A = \operatorname{diag}(-1, 1)$, $b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 1 \end{pmatrix}$이면 $h(t) = \exp(-t)$이고 $(A, b, c)$는 입출력 안정합니다. 그러나 $A$는 후르비츠 행렬이 아닙니다. 처음 상태가 $(0, 1)$이면 입력이 없어도 출력은 $\exp(t)$입니다. 입출력 안정은 처음 상태가 $0$일 때만 말하므로 이런 일을 막지 못합니다.
:::

## 확인 질문

:::check[$h(t) = \exp(-2t)$이고 $\lvert u(t) \rvert \le 1$이면 출력은 얼마를 넘지 못하는가? 그 값은 실제로 나오는가?]
$\kappa = 1/2$이므로 $\lvert y(t) \rvert \le 1/2$입니다. $u(t) = 1$이면 $y(t) = (1 - \exp(-2t))/2$로 $1/2$에 얼마든지 가까워지지만 $1/2$이 되지는 않습니다.
:::

:::check[마찰이 없는 진동자 $x_1'' = -x_1 + u$, $y = x_1$은 입출력 안정한가?]
아닙니다. 전달함수 $1/(X^2 + 1)$의 극 $\pm i$의 실수부가 $0$입니다. $u(t) = \cos t$이면 영상태 출력은 $\frac{1}{2}t\sin t$로 폭이 계속 커집니다.
:::
