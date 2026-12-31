---
title: 극배치 정리
title_en: Pole placement theorem
aliases: [극 배치, 고윳값 배치, 극 이동 정리, 특성다항식의 배치, pole placement, pole shifting theorem, eigenvalue assignment, Wonham's theorem]
kind: theorem
field: control-theory
msc: ["93B55", "93B52"]
level: undergrad
summary: 계가 제어가능한 것은 정확히 되먹임으로 폐루프의 특성다항식을 마음대로 정할 수 있을 때이고, 또 정확히 해를 아무리 빠르게라도 줄어들게 할 수 있을 때이다. 제어가능하지 않은 계에서는 제어할 수 없는 부분의 인수가 남고 나머지 인수만 고를 수 있다.
requires: [linear-control-system, state-feedback, controllable-decomposition, kalman-rank-condition, matrix-exponential, reachable-set-and-controllability, stability-of-linear-systems, heymann-lemma, controller-canonical-form, eigenvalues-of-complexified-real-matrix, complex-matrix-exponential-laws, degree-of-a-polynomial, determinant-product-and-transpose-over-a-commutative-ring]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.2절, Theorem 17과 각주 3 (p.59), Corollary 3과 Theorem 17의 증명 (p.60)"
    checked: original
    note: "(1)에서 제어가능하면 특성다항식을 정할 수 있다는 쪽은 출처의 증명을 따른다. 거꾸로의 방향은 출처의 각주에 참이라고만 적혀 있다. Corollary 3은 고윳값을 모두 −1로 두어 안정하게 만드는 것이고, (2)는 이것을 줄어드는 빠르기에 대한 필요충분조건으로 넓힌 것이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "7절, Definition 7.3, Theorem 7.1과 증명 (p.27–28)"
    checked: original
    note: "출처는 (1)의 두 방향을 모두 적고, 거꾸로의 방향은 제어할 수 없는 성분에 되먹임이 작용하지 못한다는 것으로 설명한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7.1절, Theorem 7.1과 식 (7.5) 뒤의 특성다항식 (p.125), Exercise 7.5.7 (p.137)"
    checked: original
    note: "Theorem 7.1은 고윳값을 켤레를 지키며 마음대로 둘 수 있을 조건으로 적혀 있고, 입력이 여럿인 경우는 참이라고만 한다. (3)의 인수분해는 출처가 식 (7.5) 뒤에서 말로 설명하는 것이다. 입력이 여럿일 때 이득이 하나가 아닐 수 있다는 것은 Exercise 7.5.7 의 주제이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. $K$는 $m \times n$ 실행렬, 곧 [[state-feedback|상태 되먹임]]의 이득이다. $p_M = \det(XI_k - M)$과 $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이고, $r = \dim \mathcal{R}(A, B)$는 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간의 차원이다. $\exp(tM)$은 [[matrix-exponential|행렬 지수]]이다.

1. (특성다항식) $(A, B)$가 [[reachable-set-and-controllability|제어가능]]한 것은 정확히, 차수가 $n$인 모든 모닉 다항식 $g \in \mathbb{R}[X]$에 대하여 $p_{A+BK} = g$인 $K$가 있을 때이다.
2. (줄어드는 빠르기) $(A, B)$가 제어가능한 것은 정확히, 모든 양수 $\omega$에 대하여 다음을 만족하는 $K$와 실수 $\gamma \ge 0$이 있을 때이다. $t \ge 0$인 모든 실수 $t$와 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\lVert \exp(t(A + BK))x \rVert \\
   &\quad \le \gamma\exp(-\omega t)\lVert x \rVert
   \end{aligned}
   $$
   이다.
3. (일반적인 경우) $g \in \mathbb{R}[X]$에 대하여, $p_{A+BK} = g$인 $K$가 있는 것은 정확히 차수가 $r$인 모닉 다항식 $h \in \mathbb{R}[X]$가 있어 $g = h\,q_{A,B}$일 때이다. $r = 0$이면 $h = 1$이다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$, let $r = \dim \mathcal{R}(A, B)$, and let $K$ range over the real $m \times n$ matrices.

1. (Characteristic polynomial) $(A, B)$ is controllable exactly when for every monic $g \in \mathbb{R}[X]$ of degree $n$ there is a $K$ with $p_{A+BK} = g$.
2. (Rate of decay) $(A, B)$ is controllable exactly when for every $\omega > 0$ there are a $K$ and a real $\gamma \ge 0$ such that $\lVert \exp(t(A + BK))x \rVert \le \gamma\exp(-\omega t)\lVert x \rVert$ for all $t \ge 0$ and all $x \in \mathbb{R}^n$.
3. (General case) For $g \in \mathbb{R}[X]$ there is a $K$ with $p_{A+BK} = g$ exactly when $g = h\,q_{A,B}$ for some monic $h \in \mathbb{R}[X]$ of degree $r$. If $r = 0$ then $h = 1$.
:::

## 직관

그네의 흔들림을 멈추는 장치를 만든다고 합시다. 장치를 어떻게 맞추느냐에 따라 흔들림이 천천히 잦아들 수도 있고 금방 멎을 수도 있습니다. 운동이 어떻게 잦아드는지는 폐루프 행렬의 고윳값이 정합니다. 고윳값의 실수부가 음수이고 그 크기가 클수록 빨리 줄어들고, 허수부가 있으면 흔들리면서 줄어듭니다. 공학에서는 이 고윳값을 극이라 부르고, 원하는 자리에 놓는 일을 극배치라 합니다.

(1)은 제어가능한 계라면 고윳값을 어디에든 놓을 수 있다고 말합니다. 조건은 하나, 실계수 다항식의 근이므로 실수가 아닌 고윳값은 켤레와 짝을 이루어야 한다는 것입니다. 제어가능하다는 것은 처음에 "유한한 시간에 어디로든 보낼 수 있다"는 말이었는데, 그것이 "되먹임으로 운동의 성격을 마음대로 바꿀 수 있다"는 말과 같습니다.

(3)은 제어가능하지 않을 때 무엇이 남는지를 말합니다. 입력이 닿지 않는 부분의 고윳값은 그대로이고, 닿는 부분의 것만 옮길 수 있습니다.

## 증명

:::idea
입력이 하나이면 제어기 표준형에서 이득을 바로 읽는다. 입력이 여럿이면 먼저 하이만의 보조정리로 입력 하나만으로 제어가능하게 만든 뒤 앞의 경우를 쓴다. 거꾸로의 방향은 제어할 수 없는 고윳값이 어떤 $K$에서도 남는다는 데서 나온다.
:::

:::hint
(1)에서 $(A, B)$가 제어가능하지 않으면 $q_{A,B}$는 복소수 근을 갖는다. 이 근을 갖지 않는 $g$를 고를 수 있는가?
:::

:::proof
"되먹임 (n)"은 [[state-feedback|상태 되먹임]]의 번호, "분해 (n)"은 [[controllable-decomposition|제어가능한 부분의 분해]]의 번호, "안정 (n)"은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 번호이다. $p_M$은 특성다항식의 $1$배이거나 $-1$배이므로 둘의 복소수 근은 같다.

**(1)** $(A, B)$가 제어가능하고 $g$가 차수가 $n$인 모닉 다항식이라 하자. [[heymann-lemma|하이만의 보조정리]]의 (1)에 의해 $Be_i \ne 0$인 $i$가 있고, 그 (3)에 의해 $(A + BK', Be_i)$가 제어가능한 $m \times n$ 행렬 $K'$이 있다. [[controller-canonical-form|제어기 표준형과 아커만 공식]]의 (2)에 의해 $p_{A+BK'+Be_ik} = g$인 $1 \times n$ 행렬 $k$가 있다. $e_ik$는 $i$번째 행이 $k$이고 나머지 행이 $0$인 $m \times n$ 행렬이고, $K = K' + e_ik$로 두면 $A + BK = A + BK' + Be_ik$이므로 $p_{A+BK} = g$이다.

거꾸로 $(A, B)$가 제어가능하지 않다고 하자. 분해 (4)에 의해 $q_{A,B}$의 복소수 근 $\lambda$가 있고, 되먹임 (2)에 의해 $\lambda$는 모든 $K$에서 $p_{A+BK}$의 복소수 근이다. $c = |\lambda| + 1$, $g = (X - c)^n$이라 하자. $g$의 복소수 근은 $c$뿐이고 $\lambda \ne c$이므로 $p_{A+BK} = g$인 $K$는 없다.

**(2)** $(A, B)$가 제어가능하고 $\omega > 0$이라 하자. (1)에 의해 $p_{A+BK} = (X + \omega + 1)^n$인 $K$가 있다. $N = A + BK + \omega I_n$이라 하자. $\mu \in \mathbb{C}$가 $N$의 특성다항식의 복소수 근이면 [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)에 의해 $\iota(N)z = \mu z$인 $z \ne 0$이 있고, $\iota(A + BK)z = (\mu - \omega)z$이다. 따라서 $\mu - \omega = -(\omega + 1)$, 곧 $\mu = -1$이다. 안정 (2)에 의해 양수 $\kappa$와 $\gamma \ge 0$이 있어 $t \ge 0$에서 $\lVert \exp(tN)x \rVert \le \gamma\exp(-\kappa t)\lVert x \rVert \le \gamma\lVert x \rVert$이다. $A + BK = N - \omega I_n$이고 $\omega I_n$은 $N$과 교환하므로 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (1)과 행렬 지수의 (6)에 의해 $\exp(t(A + BK)) = \exp(-\omega t)\exp(tN)$이고, 원하는 어림을 얻는다.

거꾸로 $(A, B)$가 제어가능하지 않은데 오른쪽의 조건이 성립한다고 하자. 분해 (4)와 되먹임 (2)에 의해, 모든 $K$에서 $p_{A+BK}$의 복소수 근인 $\lambda = a + bi$($a$, $b$는 실수)가 있다. $\omega = |a| + 1$에 대한 $K$와 $\gamma$를 잡고 $N = A + BK - aI_n$이라 하자. 위와 같은 까닭으로 $bi$는 $N$의 특성다항식의 복소수 근이고 그 실수부는 $0$이다. 안정 (3)에 의해 $v \ne 0$이 있어, 아무리 큰 실수보다도 큰 $t$ 가운데 $\lVert \exp(tN)v \rVert \ge \lVert v \rVert$인 것이 있다. 그러나 $t \ge 0$에서
$$
\begin{aligned}
&\lVert \exp(tN)v \rVert \\
&\quad = \exp(-at)\lVert \exp(t(A + BK))v \rVert \\
&\quad \le \gamma\exp(-(a + \omega)t)\lVert v \rVert \\
&\quad \le \gamma\exp(-t)\lVert v \rVert
\end{aligned}
$$
이다($a + \omega \ge 1$). $\gamma\exp(-t) < 1$인 큰 $t$에서는 $\lVert \exp(tN)v \rVert < \lVert v \rVert$이므로 모순이다.

**(3)** $p_{A+BK} = g$이면 되먹임 (2)에 의해 $g = h\,q_{A,B}$인 $h \in \mathbb{R}[X]$가 있다. $g$와 $q_{A,B}$는 차수가 각각 $n$, $n - r$인 모닉 다항식이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $h$는 차수가 $r$인 모닉 다항식이다.

거꾸로 $h$가 차수가 $r$인 모닉 다항식이라 하자. $r = n$이면 $(A, B)$는 제어가능하고 $q_{A,B} = 1$이므로 (1)이다. $r = 0$이면 $h = 1$이고 $q_{A,B} = p_A$이므로 $K = O$로 충분하다. $1 \le r < n$이면 분해 (1)의 $P$와 블록 $A_1$, $A_{12}$, $A_2$, $B_1$을 잡는다. $(A_1, B_1)$은 제어가능하므로 (1)에 의해 $p_{A_1+B_1K_1} = h$인 $m \times r$ 행렬 $K_1$이 있다. $K = \begin{pmatrix} K_1 & O \end{pmatrix}P^{-1}$로 두면 되먹임 (3)에 의해
$$
\begin{aligned}
&P^{-1}(A + BK)P \\
&\quad = \begin{pmatrix} A_1 + B_1K_1 & A_{12} \\ O & A_2 \end{pmatrix}
\end{aligned}
$$
이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 (8), 분해 (3)에 의해 $p_{A+BK} = h\,p_{A_2} = h\,q_{A,B}$이다.
:::

## 예시와 반례

:::example[흔들리며 줄어드는 운동과 흔들리지 않는 운동]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = e_2$, $K = \begin{pmatrix} k_1 & k_2 \end{pmatrix}$이면 $p_{A+BK} = X^2 - k_2X - k_1$입니다. $K = \begin{pmatrix} -2 & -2 \end{pmatrix}$이면 근이 $-1 + i$와 $-1 - i$여서 흔들리며 줄어들고, $K = \begin{pmatrix} -2 & -3 \end{pmatrix}$이면 근이 $-1$과 $-2$여서 진동하는 항이 없습니다.
:::

:::counterexample[근을 하나만 실수가 아닌 곳에 둘 수는 없다]
근이 $-1 + i$와 $-1$이 되게 하려면 다항식이 $(X + 1 - i)(X + 1)$이어야 하는데 이것은 실계수가 아닙니다. $K$가 실행렬이면 $p_{A+BK}$는 실계수이므로 제어가능한 계에서도 이런 $K$는 없습니다.
:::

:::counterexample[제어가능하지 않아도 폐루프가 안정할 수는 있다]
$A = \operatorname{diag}(1, -1)$, $B = e_1$이면 $q_{A,B} = X + 1$입니다. $K = \begin{pmatrix} -3 & 0 \end{pmatrix}$이면 $p_{A+BK} = (X + 2)(X + 1)$이고 모든 해가 $0$으로 갑니다. 그러나 $\exp(-t)$보다 빠르게 줄어들게 할 수는 없으므로 $\omega = 2$에서 (2)의 조건은 깨집니다. (2)에서 "모든 $\omega$"를 "어떤 $\omega$"로 바꾸면 제어가능성과 같은 말이 아닙니다.
:::

## 확인 질문

:::check[(2)의 $\gamma$가 $\omega$에 상관없이 하나로 잡히는가?]
그렇지 않습니다. 진술은 $\omega$마다 $K$와 $\gamma$가 있다고만 합니다. 빨리 줄어들게 하려면 이득이 커지고, 그러면 처음에 상태가 크게 튀어 올랐다가 줄어들 수 있어 $\gamma$가 커지곤 합니다. 상태가 하나이고 $B \ne O$인 계에서는 $\lvert \exp(-\omega t)x \rvert$ 그대로이므로 $\gamma = 1$로 충분합니다.
:::

:::check[입력이 여럿일 때 (1)의 $K$는 하나뿐인가?]
하나가 아닐 수 있습니다. $A = O$, $B = I_2$이면 $p_K = (X + 1)^2$인 $2 \times 2$ 행렬 $K$가 모두 답입니다. $-I_2$도 되고 $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$도 됩니다. 입력이 하나이고 제어가능하면 하나뿐입니다.
:::
