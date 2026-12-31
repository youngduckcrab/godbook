---
title: 안정화가능성과 검출가능성
title_en: Stabilizability and detectability
aliases: [안정화가능, 검출가능, 탐지가능성, 가안정성, 가검출성, 후르비츠 행렬, stabilizability, stabilizable pair, detectability, detectable pair, Hurwitz matrix]
kind: theorem
field: control-theory
msc: ["93D15", "93B07"]
level: undergrad
summary: 되먹임으로 모든 해를 0으로 보낼 수 있는 것은 제어할 수 없는 고윳값의 실수부가 모두 음수일 때이고, 아무 제어나 써서 모든 처음 상태를 0으로 보낼 수 있을 때이기도 하다. 전치하면 출력에 나타나지 않는 상태가 저절로 사라지는 조건이 된다.
requires: [matrix, linear-control-system, controllable-decomposition, observability-gramian, matrix-over-a-ring, complex-roots-of-characteristic-polynomial, factorization-of-real-polynomials, stability-of-linear-systems, duality-of-controllability-and-observability, state-feedback, pole-placement-theorem, determinant-product-and-transpose-over-a-commutative-ring]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절, Definition 5 (p.58), 3.1.2절, Definition 7 (p.59), Corollary 3 (p.60)"
    checked: original
    note: "출처는 후르비츠 행렬과 되먹임으로 안정하게 할 수 있는 계를 정의하고, 제어가능하면 그렇다는 것을 따름정리로 적는다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "6절, Definition 6.1, Proposition 6.1 (p.22), Definition 6.2 (p.23)"
    checked: original
    note: "출처는 후르비츠 행렬을 안정한 행렬이라 부른다. 관측가능하면 검출가능하다는 것을 전치한 쌍의 극배치로 증명한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7.1절, Theorem 7.2와 앞뒤의 설명 (p.125–126), 7.2절, Theorem 7.3과 앞뒤의 설명 (p.127)"
    checked: original
    note: "출처의 두 정리는 고윳값이 서로 다르다는 가정 아래의 것이고, 일반적인 경우는 표준형의 블록의 고윳값에 대한 말로 이어 적는다. (1)의 (i)과 (ii), (2)의 (i)과 (iii)이 그 일반적인 경우이다. 되먹임과 관측기 이득의 부호는 이 항목과 반대이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ [[matrix|실행렬]]이다. [[linear-control-system|선형 제어계]] $(A, B)$의 제어와 궤적을 쓴다. $q_{A,B}$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이고, $\mathcal{N}(A, C)$는 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 관측할 수 없는 부분공간이다. $\iota(A)$, $\iota(B)$, $\iota(C)$는 성분을 복소수로 옮긴 [[matrix-over-a-ring|행렬]]이다.

**후르비츠 행렬.** $n \times n$ 실행렬 $M$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 모든 복소수 근]]의 실수부가 음수일 때 $M$을 **후르비츠 행렬**(Hurwitz matrix)이라 한다.

**안정화가능과 검출가능.** $A + BK$가 후르비츠 행렬인 $m \times n$ 실행렬 $K$가 있으면 $(A, B)$가 **안정화가능하다**(stabilizable)고 한다. $A + LC$가 후르비츠 행렬인 $n \times p$ 실행렬 $L$이 있으면 $(A, C)$가 **검출가능하다**(detectable)고 한다.

함수 $u : [0, \infty) \to \mathbb{R}^m$을 모든 양수 $T$에서 $[0, T]$로 제한한 것이 제어일 때 $u$를 $[0, \infty)$ 위의 제어라 하고, $x : [0, \infty) \to \mathbb{R}^n$을 $[0, T]$로 제한한 것이 모든 양수 $T$에서 $u$에 대한 궤적이면 $x$를 $[0, \infty)$ 위의 궤적이라 한다.

다음이 성립한다.

1. (안정화가능) 다음 넷은 서로 같다.
   - (i) $(A, B)$는 안정화가능하다.
   - (ii) $q_{A,B}$의 모든 [[factorization-of-real-polynomials|복소수 근]], 곧 $(A, B)$의 제어할 수 없는 고윳값의 실수부는 모두 음수이다.
   - (iii) $\operatorname{Re}\lambda \ge 0$인 모든 $\lambda \in \mathbb{C}$에서 $\begin{pmatrix} \lambda I_n - \iota(A) & \iota(B) \end{pmatrix}$의 $\mathbb{C}$ 위의 계수는 $n$이다.
   - (iv) 모든 $x_0 \in \mathbb{R}^n$에 대하여, $x_0$에서 출발한 $[0, \infty)$ 위의 궤적이 $t$가 $\infty$로 갈 때 $0$으로 수렴하게 하는 $[0, \infty)$ 위의 제어가 있다.
2. (검출가능) 다음 넷은 서로 같다.
   - (i) $(A, C)$는 검출가능하다.
   - (ii) $(A^T, C^T)$는 안정화가능하다.
   - (iii) $\lambda \in \mathbb{C}$와 $v \in \mathbb{C}^n$이 $\operatorname{Re}\lambda \ge 0$, $\iota(A)v = \lambda v$, $\iota(C)v = 0$을 만족하면 $v = 0$이다.
   - (iv) 모든 $w \in \mathcal{N}(A, C)$에서, 곧 모든 $t \ge 0$에서 $C\exp(tA)w = 0$인 모든 $w \in \mathbb{R}^n$에서, $\exp(tA)w$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
3. (충분조건) $(A, B)$가 제어가능하면 안정화가능하고, $(A, C)$가 관측가능하면 검출가능하다. $A$가 후르비츠 행렬이면 $(A, B)$는 안정화가능하고 $(A, C)$는 검출가능하다.
:::

:::english
Let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$. A real square matrix is a **Hurwitz matrix** if all complex roots of its characteristic polynomial have negative real part. The pair $(A, B)$ is **stabilizable** if $A + BK$ is a Hurwitz matrix for some real $m \times n$ matrix $K$, and $(A, C)$ is **detectable** if $A + LC$ is a Hurwitz matrix for some real $n \times p$ matrix $L$. Controls and trajectories on $[0, \infty)$ are functions whose restrictions to every $[0, T]$ are controls and trajectories.

1. (Stabilizability) The following are equivalent: (i) $(A, B)$ is stabilizable; (ii) all complex roots of $q_{A,B}$, that is, all uncontrollable eigenvalues, have negative real part; (iii) for every $\lambda \in \mathbb{C}$ with $\operatorname{Re}\lambda \ge 0$ the matrix with blocks $\lambda I_n - \iota(A)$ and $\iota(B)$ side by side has rank $n$ over $\mathbb{C}$; (iv) for every $x_0 \in \mathbb{R}^n$ there is a control on $[0, \infty)$ whose trajectory from $x_0$ tends to $0$ as $t \to \infty$.
2. (Detectability) The following are equivalent: (i) $(A, C)$ is detectable; (ii) $(A^T, C^T)$ is stabilizable; (iii) if $\operatorname{Re}\lambda \ge 0$, $\iota(A)v = \lambda v$ and $\iota(C)v = 0$ with $\lambda \in \mathbb{C}$, $v \in \mathbb{C}^n$, then $v = 0$; (iv) $\exp(tA)w \to 0$ as $t \to \infty$ for every $w \in \mathcal{N}(A, C)$, that is, for every $w$ with $C\exp(tA)w = 0$ for all $t \ge 0$.
3. (Sufficient conditions) Controllable pairs are stabilizable and observable pairs are detectable. If $A$ is a Hurwitz matrix, then $(A, B)$ is stabilizable and $(A, C)$ is detectable.
:::

## 직관

배에 물이 새는 곳이 몇 군데 있다고 합시다. 손이 닿는 곳의 구멍은 막으면 됩니다. 손이 닿지 않는 곳에 구멍이 있으면 배는 가라앉지만, 손이 닿지 않는 곳에 고인 것이 저절로 빠져나가는 물이라면 걱정할 필요가 없습니다. 안정화가능하다는 것은 모든 곳에 손이 닿는다는 말이 아니라, 손이 닿지 않는 곳은 내버려 두어도 괜찮다는 말입니다.

(1)의 (i)과 (iv)가 같다는 것은 생각보다 강한 말입니다. (iv)에서는 처음 상태마다 다른 제어를 써도 되고, 앞날을 모두 내다보고 만든 제어여도 됩니다. 그런데 그렇게 해서 모든 상태를 $0$으로 보낼 수 있다면, 행렬 하나를 곱하는 단순한 되먹임으로도 충분합니다.

검출가능성은 출력에 대한 같은 말입니다. 출력에 나타나지 않는 운동이 있어도 그것이 저절로 사라지면, 시간이 지난 뒤의 상태를 추정하는 데 방해가 되지 않습니다.

## 증명

:::idea
제어가능한 부분과 나머지로 나눈 좌표를 쓴다. 나머지 블록 $A_2$의 운동에는 입력이 들어가지 않으므로, 어떤 제어로든 $0$으로 가려면 $A_2$가 후르비츠 행렬이어야 한다. 거꾸로 $A_2$가 후르비츠 행렬이면 극배치 정리로 나머지 고윳값을 모두 왼쪽으로 옮긴다.
:::

:::hint
$q_{A,B}$의 복소수 근의 실수부가 모두 음수일 때, 극배치 정리의 (3)에서 $h$를 무엇으로 잡으면 되는가?
:::

:::proof
"분해 (n)"은 [[controllable-decomposition|제어가능한 부분의 분해]]의 번호, "안정 (n)"은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 번호, "쌍대 (n)"은 [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 번호이다. $p_M = \det(XI_k - M)$이라 하면 $p_M$의 복소수 근은 $M$의 특성다항식의 복소수 근과 같다. 안정 (2)에 의해 $M$이 후르비츠 행렬인 것은 정확히 모든 $z$에서 $\exp(tM)z$가 $0$으로 수렴할 때이다.

**(1)** (i)이면 (iv)이다. $A + BK$가 후르비츠 행렬이라 하고 $x(t) = \exp(t(A + BK))x_0$, $u(t) = Kx(t)$라 하자. $x$는 $x_0$에서 출발한, 제어 $0$에 대한 $(A + BK, B)$의 궤적이므로, [[state-feedback|상태 되먹임]]의 (4)에 의해 $u$에 대한 $(A, B)$의 궤적이고 $0$으로 수렴한다.

(iv)이면 (ii)이다. $r = \dim \mathcal{R}(A, B)$라 하자. $r = n$이면 $q_{A,B} = 1$이어서 근이 없다. $r = 0$이면 $B = O$이고 $q_{A,B} = p_A$이다. 이때 모든 궤적은 $\exp(tA)x_0$이므로 (iv)에 의해 $A$는 후르비츠 행렬이고 (ii)가 성립한다. $1 \le r < n$이면 분해 (1)의 $P$와 블록 $A_2$를 잡는다. $\zeta \in \mathbb{R}^{n-r}$이 임의의 벡터라 하고, 앞에 $0$을 $r$개 붙인 벡터를 $\hat{\zeta} \in \mathbb{R}^n$이라 하자. (iv)에 의해 $P\hat{\zeta}$에서 출발해 $0$으로 수렴하는 궤적 $x$가 있다. $z = P^{-1}x$는 $(P^{-1}AP, P^{-1}B)$의 궤적이고(선형 제어계의 (5)), $P^{-1}B$의 아래쪽 $n - r$개의 행은 $0$이다. $z(t)$의 뒤쪽 $n - r$개의 성분으로 된 벡터를 $z_2(t)$라 하면 모든 $t \ge 0$에서
$$
z_2(t) = \zeta + \int_0^t A_2z_2(s)\,ds
$$
이므로 선형 제어계의 (1)을 $(A_2, O)$에 써서 $z_2(t) = \exp(tA_2)\zeta$를 얻는다. $\lVert z(t) \rVert$가 $0$으로 가므로 $\exp(tA_2)\zeta$도 $0$으로 수렴한다. $\zeta$는 임의이므로 $A_2$는 후르비츠 행렬이고, $q_{A,B} = p_{A_2}$이므로 (ii)이다.

(ii)이면 (i)이다. $h = (X + 1)^r$($r = 0$이면 $1$)로 두면 [[pole-placement-theorem|극배치 정리]]의 (3)에 의해 $p_{A+BK} = h\,q_{A,B}$인 $K$가 있다. 이 다항식의 복소수 근은 $-1$이거나 $q_{A,B}$의 복소수 근이므로 실수부가 모두 음수이다.

(ii)와 (iii)이 같다는 것은 분해 (4)이다. 곧 $\lambda$에서 계수가 $n$보다 작은 것은 정확히 $\lambda$가 $q_{A,B}$의 복소수 근일 때이다.

**(2)** (i)과 (ii)가 같다. $(A + LC)^T = A^T + C^TL^T$이고 전치한 행렬의 특성다항식은 같으므로([[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (4)), $A + LC$가 후르비츠 행렬인 것은 정확히 $A^T + C^TL^T$가 그럴 때이다. $L$이 $n \times p$ 행렬 전체를 움직이면 $L^T$는 $p \times n$ 행렬 전체를 움직인다.

(1)을 $(A^T, C^T)$에 쓰면 (ii)는 $q = q_{A^T, C^T}$의 복소수 근의 실수부가 모두 음수라는 것과 같다. 쌍대 (4)에 의해 $q$의 복소수 근은 정확히 $\iota(A)v = \lambda v$, $\iota(C)v = 0$인 $v \ne 0$이 있는 $\lambda$이므로 이것은 (iii)과 같다.

이제 (iv)가 $q$의 복소수 근의 실수부가 모두 음수라는 것과 같음을 보이자. $\mathcal{N} = \mathcal{N}(A, C)$, $s = \dim \mathcal{N}$이라 하자. $s = 0$이면 (iv)는 $w = 0$만을 말하므로 성립하고, 쌍대 (4)에 의해 $q$의 차수가 $0$이므로 근도 없다. $s = n$이면 $\mathcal{N} = \mathbb{R}^n$이므로 (iv)는 $A$가 후르비츠 행렬이라는 것과 같다. 이때 $q$는 $p_A$를 나누는 차수 $n$의 모닉 다항식이므로 $q = p_A$이고, 원하는 것이 성립한다. $1 \le s < n$이면 쌍대 (5)의 $P$와 블록 $A_2$를 잡는다. $\mathcal{N}$의 원소는 정확히 $\zeta \in \mathbb{R}^s$의 앞에 $0$을 $n - s$개 붙인 벡터 $\hat{\zeta}$에 대한 $P\hat{\zeta}$이다. $z(t)$를 $\exp(tA_2)\zeta$의 앞에 $0$을 $n - s$개 붙인 벡터라 하면 $P^{-1}AP$의 오른쪽 위 블록이 $O$이므로 $z'(t) = P^{-1}APz(t)$이고, $Pz(t)$는 $P\hat{\zeta}$에서 출발한 $x' = Ax$의 해이다. 선형 제어계의 (1)에 의해 $\exp(tA)P\hat{\zeta} = Pz(t)$이다. $P$가 가역이므로 이것이 $0$으로 수렴하는 것은 정확히 $\exp(tA_2)\zeta$가 $0$으로 수렴할 때이다. 그래서 (iv)는 $A_2$가 후르비츠 행렬이라는 것과 같고, 쌍대 (5)에 의해 $p_{A_2} = q$이다.

(iv)의 두 표현이 같다는 것은 관측가능성 그람 행렬과 계수 조건의 (2)의 (i)이다.

**(3)** $(A, B)$가 제어가능하면 $q_{A,B} = 1$은 근이 없으므로 (1)의 (ii)가 성립한다. $(A, C)$가 관측가능하면 쌍대 (2)에 의해 $(A^T, C^T)$가 제어가능하고, 따라서 안정화가능하므로 (2)에 의해 $(A, C)$는 검출가능하다. $A$가 후르비츠 행렬이면 $K = O$, $L = O$로 충분하다.
:::

## 예시와 반례

:::example[닿지 않지만 저절로 멈추는 부분]
$A = \operatorname{diag}(1, -1)$이고 $B = e_1$이면 $q_{A,B} = X + 1$입니다. 제어가능하지는 않지만 안정화가능하고, $K = \begin{pmatrix} -2 & 0 \end{pmatrix}$이면 $A + BK = -I_2$입니다. $B = e_2$로 바꾸면 $q_{A,B} = X - 1$이어서 안정화가능하지 않습니다. 첫째 성분은 어떤 제어를 넣어도 $\exp(t)x_1(0)$입니다.
:::

:::counterexample[실수부가 0인 고윳값도 안 된다]
$n = 1$이고 $A = (0)$, $B = (0)$이면 상태는 움직이지 않습니다. 상태가 커지지는 않지만 $0$으로 가지도 않으므로 안정화가능하지 않습니다. (1)의 (iii)에서 $\operatorname{Re}\lambda \ge 0$을 $\operatorname{Re}\lambda > 0$으로 바꾸면 이 예에서 틀린 말이 됩니다.
:::

:::example[검출가능하지만 관측가능하지 않은 경우]
$A = \operatorname{diag}(1, -1)$이고 $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $\mathcal{N}(A, C)$는 $e_2$의 배수 전체이고 $\exp(tA)e_2 = \exp(-t)e_2$는 $0$으로 갑니다. 그래서 검출가능합니다. $L = \begin{pmatrix} -2 \\ 0 \end{pmatrix}$이면 $A + LC = -I_2$입니다. $C = \begin{pmatrix} 0 & 1 \end{pmatrix}$이면 커지는 첫째 성분이 보이지 않으므로 검출가능하지 않습니다.
:::

## 확인 질문

:::check[모든 처음 상태를 유한한 시간에 정확히 0으로 보낼 수 있으면 안정화가능한가?]
그렇습니다. $0$에 닿은 뒤 제어를 $0$으로 두면 상태가 $0$에 머물므로 (1)의 (iv)가 성립합니다. 사실 이 조건은 제어가능성과 같습니다. 거꾸로 안정화가능하다고 유한한 시간에 $0$에 닿을 수 있는 것은 아닙니다. $A = (-1)$, $B = (0)$이면 $\exp(-t)x_0$은 $0$으로 다가갈 뿐입니다.
:::

:::check[$B = O$이고 $C = O$이면 두 성질은 무엇이 되는가?]
$A + BK = A$, $A + LC = A$이므로 둘 다 $A$가 후르비츠 행렬이라는 것과 같습니다.
:::
