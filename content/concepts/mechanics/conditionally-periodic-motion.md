---
title: 원환면 위의 조건부 주기 운동
title_en: Conditionally Periodic Motion on Tori
aliases: [조건부 주기 운동, 준주기 운동, 진동수 벡터, conditionally periodic motion, quasi-periodic motion, frequency vector]
kind: theorem
field: mechanics
msc: ["70H06", "70K43", "37J35"]
level: undergrad
summary: 완전 적분가능계의 콤팩트 원환면 위에서 해는 각을 일정한 빠르기로 늘리는 운동이다. 진동수들이 한 정수 벡터의 실수배이면 모든 해가 주기해이고, 유리수 위에서 일차독립이면 모든 해의 궤도가 원환면에서 조밀하다.
requires: [compact-level-sets-are-tori, completely-integrable-system, commuting-hamiltonian-flows, orbit-of-an-autonomous-system, equilibrium-and-stability, kronecker-approximation-theorem, span-and-independence-over-a-field, extension-field, dense-subset, lattice-in-rn, basis, smooth-map-on-a-subset, cosine-and-sine, continuous-map]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.2절, Theorem 1.2.2 의 식 (1.2.4), p.9; 식 (1.2.7)과 그 뒤의 문단, p.13; 케플러 문제의 예, p.16"
    checked: original
    note: "출처는 각이 일정한 빠르기로 변한다는 것을 작용–각 좌표에서 얻는다. 여기서는 작용–각 좌표를 만들기 전에 원환면 하나 위에서 증명한다. 출처는 n = 2 일 때 궤도가 닫히거나 조밀하다고 증명 없이 적는다. p.16 은 케플러 문제에서 두 진동수의 비가 유리수라서 궤도가 닫힌다고 적는데, (3)의 한 경우이다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Theorem 5.14 의 (a), p.71"
    checked: original
    note: "출처는 작용 좌표를 쓰지 않고, 준위집합의 성분 위에 보존량들의 흐름이 모두 일차식이 되는 각 좌표가 있다고 적는다. (1)에서 H 가 보존량의 하나인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$, $K$, $x_0 \in K$, 주기 격자 $\Gamma$와 그 $\mathbb{Z}$-기저 $v_1, \dots, v_n$, 사상 $\Theta : \mathbb{R}^n \to K$는 [[compact-level-sets-are-tori|콤팩트 준위집합은 원환면]]의 것이다. $H : \mathcal{D} \to \mathbb{R}$는 매끄럽고 모든 $i$에서 $\{H, f_i\} = 0$이라 하자. 평형점과 최대 해는 [[equilibrium-and-stability|평형점과 점근 안정]], 궤도와 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이고, $\mathbb{Q}$ 위에서 일차독립이라는 말은 $\mathbb{R}$를 $\mathbb{Q}$ 위의 [[extension-field|벡터공간]]으로 본 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻이다. 다음이 성립한다.

1. (일정한 빠르기) $\nu \in \mathbb{R}^n$이 정확히 하나 있어 모든 $\theta \in \mathbb{R}^n$에서
   $$
   X_H(\Theta(\theta)) = D\Theta(\theta)\nu
   $$
   이다. $\Theta(\theta)$에서 출발한 $x' = X_H(x)$의 최대 해는 모든 실수 $t$에서 정의되고 값은
   $$
   \Theta(\theta + t\nu)
   $$
   이다. 이런 운동을 **조건부 주기 운동**(conditionally periodic motion)이라 하고, $\nu$를 기저 $v_1, \dots, v_n$에 관한 $K$ 위의 **진동수 벡터**(frequency vector)라 한다.
2. (멈춘 경우) 다음 셋은 서로 같은 말이다: $\nu = 0$이다; $K$의 어떤 점이 $x' = X_H(x)$의 평형점이다; $K$의 모든 점이 평형점이다. 어떤 $i$에서 $H = f_i$이면 $\nu \ne 0$이다.
3. (주기해) $\nu \ne 0$이라 하자. 다음 셋은 서로 같은 말이다.
   - (가) $K$의 어떤 점에서 출발한 $x' = X_H(x)$의 해가 주기해이다.
   - (나) $K$의 모든 점에서 출발한 해가 주기해이다.
   - (다) $\nu = \sigma m$인 실수 $\sigma$와 $m \in \mathbb{Z}^n$이 있다.

   이때 양수 $T$가 주기인 것은 정확히 $T\nu \in 2\pi\mathbb{Z}^n$일 때이므로 $K$의 점에서 출발한 해의 주기는 모두 같다.
4. (조밀한 궤도) 다음 셋은 서로 같은 말이다.
   - (가) $K$의 어떤 점의 궤도가 $K$에서 [[dense-subset|조밀]]하다.
   - (나) $K$의 모든 점의 궤도가 $K$에서 조밀하다.
   - (다) $\nu_1, \dots, \nu_n$은 $\mathbb{Q}$ 위에서 일차독립이다. 곧 $\langle m, \nu \rangle = 0$인 $m \in \mathbb{Z}^n$은 $0$뿐이다.
:::

:::english
Let $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$, $K$, $x_0 \in K$, the period lattice $\Gamma$ with a $\mathbb{Z}$-basis $v_1, \dots, v_n$, and the map $\Theta : \mathbb{R}^n \to K$ be as in the theorem that compact level sets are tori. Let $H : \mathcal{D} \to \mathbb{R}$ be smooth with $\{H, f_i\} = 0$ for every $i$. Equilibria, maximal solutions, orbits and periodic solutions are as defined earlier, and linear independence over $\mathbb{Q}$ refers to $\mathbb{R}$ as a vector space over $\mathbb{Q}$. The following hold.

1. (Constant velocity) There is exactly one $\nu \in \mathbb{R}^n$ such that for all $\theta \in \mathbb{R}^n$
   $$
   X_H(\Theta(\theta)) = D\Theta(\theta)\nu.
   $$
   The maximal solution of $x' = X_H(x)$ starting at $\Theta(\theta)$ is defined for every real $t$, and its value is
   $$
   \Theta(\theta + t\nu).
   $$
   Such a motion is called **conditionally periodic**, and $\nu$ is called the **frequency vector** on $K$ with respect to the basis $v_1, \dots, v_n$.
2. (The motionless case) The following three are equivalent: $\nu = 0$; some point of $K$ is an equilibrium of $x' = X_H(x)$; every point of $K$ is an equilibrium. If $H = f_i$ for some $i$, then $\nu \ne 0$.
3. (Periodic solutions) Let $\nu \ne 0$. The following three are equivalent.
   - (a) The solution of $x' = X_H(x)$ starting at some point of $K$ is periodic.
   - (b) The solution starting at every point of $K$ is periodic.
   - (c) There are a real $\sigma$ and $m \in \mathbb{Z}^n$ with $\nu = \sigma m$.

   In this case a positive $T$ is a period exactly when $T\nu \in 2\pi\mathbb{Z}^n$, so all solutions starting in $K$ have the same periods.
4. (Dense orbits) The following three are equivalent.
   - (a) The orbit of some point of $K$ is dense in $K$.
   - (b) The orbit of every point of $K$ is dense in $K$.
   - (c) $\nu_1, \dots, \nu_n$ are linearly independent over $\mathbb{Q}$; that is, $m = 0$ is the only $m \in \mathbb{Z}^n$ with $\langle m, \nu \rangle = 0$.
:::

## 직관

시계의 두 바늘을 생각합시다. 바늘마다 일정한 빠르기로 돌고, 두 바늘의 위치를 함께 적은 것이 원환면의 점입니다. 두 빠르기의 비가 유리수이면 언젠가 두 바늘이 함께 처음 자리로 돌아오고, 그 뒤로는 같은 일이 되풀이됩니다. 비가 무리수이면 두 바늘이 함께 처음 자리로 돌아오는 일은 다시 없지만, 두 바늘의 어떤 배치에도 얼마든지 가까워집니다.

(1)은 완전 적분가능계의 해가 바늘 $n$개의 시계라는 정리입니다. $\Theta$의 변수 $\theta$가 바늘들의 각이고 $\nu_i$가 $i$번째 바늘의 각속도입니다. 각속도가 일정한 까닭은 $X_H$가 다른 모든 흐름과 교환하기 때문입니다. 원환면의 한 점에서 $X_H$가 $X_{f_i}$들의 어떤 일차결합이면, 그 점을 $g^a$로 옮겨도 같은 계수의 일차결합이고, $g^a$로는 원환면의 어디로든 갈 수 있습니다.

바늘이 셋 이상이면 중간의 경우도 있습니다. $\nu = (1, 1, \sqrt{2})$이면 첫째와 둘째 바늘의 각의 차이는 변하지 않습니다. 해는 주기해가 아니고 궤도도 조밀하지 않습니다.

"조건부"라는 말은 이 갈림을 가리킵니다. 각마다는 주기적이지만 전체가 주기적인지는 $\nu$에 달려 있습니다.

## 증명

:::idea
$X_H$를 $X_{f_i}$의 일차결합으로 쓴 계수는 작용으로 변하지 않고, 작용은 추이적이다. 조밀성은 한 각을 정확히 맞춘 시각들만 골라 나머지 각에 크로네커의 정리를 쓴다.
:::

:::hint
$\theta_n$이 목표와 정확히 맞는 시각은 정수 $q$에 대하여 $t = (\beta_n + 2\pi q)/\nu_n$ 꼴이다.
:::

:::hint
(4)의 역은 $\cos\langle m, \theta - \theta_0 \rangle$가 원환면 위의 연속함수를 정한다는 것을 쓴다.
:::

:::proof
$g^a(x)$는 [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 것이다. $B$가 $k$번째 열이 $v_k$인 가역행렬이면 $\Theta(\theta) = g^{(2\pi)^{-1}B\theta}(x_0)$이고, 같은 항목의 (5)의 (i)과 (ii)에 의해 모든 $\theta$, $\xi \in \mathbb{R}^n$에서
$$
\begin{aligned}
\Theta(\theta + \xi) &= g^{(2\pi)^{-1}B\xi}(\Theta(\theta)), \\
D\Theta(\theta)\xi &= \sum_{i=1}^{n} b_iX_{f_i}(\Theta(\theta)), \\
b &= (2\pi)^{-1}B\xi
\end{aligned}
\qquad (1)
$$
이다.

**(1)** [[completely-integrable-system|완전 적분가능계]]의 (3)에 의해 $X_H(x_0) = \sum_{i=1}^{n} b_iX_{f_i}(x_0)$인 $b \in \mathbb{R}^n$이 정확히 하나 있다. $a \in \mathbb{R}^n$이면 교환하는 해밀턴 흐름의 (5)의 (iii)을 $H$와 $f_1, \dots, f_n$에 써서
$$
\begin{aligned}
&X_H(g^a(x_0)) = Dg^a(x_0)X_H(x_0) \\
&\quad = \sum_{i=1}^{n} b_i\,Dg^a(x_0)X_{f_i}(x_0) \\
&\quad = \sum_{i=1}^{n} b_iX_{f_i}(g^a(x_0))
\end{aligned}
$$
이다. 작용이 추이적이므로 $K$의 모든 점에서 $X_H = \sum b_iX_{f_i}$이다. $\nu = 2\pi B^{-1}b$라 하면 식 (1)에 의해 $X_H(\Theta(\theta)) = D\Theta(\theta)\nu$이다. $D\Theta(\theta)$가 단사이므로 $\nu$는 하나뿐이다. $t$에서의 값이 $\Theta(\theta + t\nu)$인 곡선의 도함수는 $D\Theta(\theta + t\nu)\nu = X_H(\Theta(\theta + t\nu))$이므로, 이 곡선은 $\mathbb{R}$ 전체에서 정의된 $x' = X_H(x)$의 해이고 따라서 최대 해이다.

**(2)** $D\Theta(\theta)$가 단사이므로 $X_H(\Theta(\theta)) = 0$인 것은 정확히 $\nu = 0$일 때이고, 이 조건은 $\theta$와 무관하다. $H = f_i$이면 $K$의 점은 정칙점이므로 $X_{f_i} \ne 0$이고 $\nu \ne 0$이다.

**(3)** $\nu \ne 0$이면 (2)에 의해 $K$에는 평형점이 없다. 양수 $T$가 $\Theta(\theta)$에서 출발한 해의 주기인 것은 정확히 $\Theta(\theta + T\nu) = \Theta(\theta)$, 곧 $T\nu \in 2\pi\mathbb{Z}^n$일 때이다. 이 조건은 $\theta$와 무관하므로 (가)와 (나)는 같다. $T\nu = 2\pi m$이면 $\nu = (2\pi/T)m$이다. 거꾸로 $\nu = \sigma m$이면 $\nu \ne 0$이므로 $\sigma \ne 0$이고, $T = 2\pi/|\sigma|$는 $T\nu \in 2\pi\mathbb{Z}^n$을 만족한다.

**(4)** (다)의 두 말이 같은 것은, 유리수를 계수로 하는 자명하지 않은 관계에 공통분모를 곱하면 정수를 계수로 하는 관계가 되기 때문이다.

(다)에서 (나)를 보이자. $\nu_n \ne 0$이다. $\theta, \alpha \in \mathbb{R}^n$이고 $\beta = \alpha - \theta$라 하자. $\Theta(\alpha)$가 $\Theta(\theta)$의 궤도의 점들로 얼마든지 가까이 다가갈 수 있다는 것을 보이면 된다. $n = 1$이면 $t = \beta_1/\nu_1$에서 해의 값이 $\Theta(\alpha)$이다. $n \ge 2$라 하고 $1 \le i \le n - 1$에서 $\eta_i = \nu_i/\nu_n$이라 하자. $1, \eta_1, \dots, \eta_{n-1}$은 $\mathbb{Q}$ 위에서 일차독립이다. $\varepsilon$이 양수이면 [[kronecker-approximation-theorem|크로네커의 근사 정리]]의 (1)에 의해
$$
\Bigl| q\eta_i - m_i - \frac{\beta_i - \beta_n\eta_i}{2\pi} \Bigr| < \varepsilon
$$
이 모든 $i \le n - 1$에서 성립하는 정수 $q$, $m_1, \dots, m_{n-1}$이 있다. $t = (\beta_n + 2\pi q)/\nu_n$, $m_n = q$라 하면 $t\nu_n = \beta_n + 2\pi m_n$이고 $i \le n - 1$에서
$$
\begin{aligned}
&t\nu_i - \beta_i - 2\pi m_i \\
&\quad = 2\pi\Bigl(q\eta_i - m_i - \frac{\beta_i - \beta_n\eta_i}{2\pi}\Bigr)
\end{aligned}
$$
이다. 따라서 $\theta + t\nu - 2\pi m$의 성분은 $\alpha$의 성분과 $2\pi\varepsilon$보다 적게 다르다. $\Theta(\theta + t\nu) = \Theta(\theta + t\nu - 2\pi m)$이고 $\Theta$는 $\alpha$에서 연속이므로, $\varepsilon$을 작게 잡으면 이 값은 $\Theta(\alpha)$에 원하는 만큼 가깝다.

(나)에서 (가)는 분명하다. (가)에서 (다)를 보이자. $\Theta(\theta_0)$의 궤도가 조밀하고, $0$이 아닌 $m \in \mathbb{Z}^n$이 $\langle m, \nu \rangle = 0$을 만족한다고 하자. $\theta - \theta' \in 2\pi\mathbb{Z}^n$이면 $\langle m, \theta \rangle - \langle m, \theta' \rangle \in 2\pi\mathbb{Z}$이므로
$$
u(\Theta(\theta)) = \cos\langle m, \theta - \theta_0 \rangle
$$
로 함수 $u : K \to \mathbb{R}$가 정해진다. 콤팩트 준위집합은 원환면의 (3)에 의해 $\Theta(\theta)$를 $\mathrm{e}(\theta)$로 보내는 사상은 매끄럽고, $\cos$과 $\sin$의 덧셈정리로 $u(\Theta(\theta))$는 $\mathrm{e}(\theta)$의 성분의 다항식이므로 $u$는 연속이다. 궤도의 점 $\Theta(\theta_0 + t\nu)$에서 $u = \cos(t\langle m, \nu \rangle) = 1$이므로 $u$는 $K$에서 $1$이다. 그러나 $\theta = \theta_0 + \pi\lVert m \rVert^{-2}m$이면 $u(\Theta(\theta)) = \cos\pi = -1$이다. 모순이다.
:::

## 예시와 반례

:::example[수직으로 놓인 두 진동자]
$H = \tfrac{1}{2}(p_1^2 + \nu_1^2q_1^2) + \tfrac{1}{2}(p_2^2 + \nu_2^2q_2^2)$이고 두 항을 $f_1$, $f_2$라 합시다. $c_1$, $c_2 > 0$인 원환면에서 $v_1 = (2\pi/\nu_1, 0)$, $v_2 = (0, 2\pi/\nu_2)$로 두면 $H = f_1 + f_2$이므로 $b = (1, 1)$이고 진동수 벡터는 $(\nu_1, \nu_2)$입니다. $(q_1, q_2)$ 평면에서 해가 그리는 곡선은 직사각형 안에 있습니다. $\nu_1/\nu_2$가 유리수이면 닫힌 곡선이고, 무리수이면 그 직사각형 안의 모든 점에 얼마든지 가까이 갑니다. $\nu_1 = \nu_2$이면 타원이거나 선분입니다.
:::

:::example[기저를 바꾸면]
$w_1, \dots, w_n$도 $\Gamma$의 $\mathbb{Z}$-기저이고 그것을 열로 하는 행렬이 $BN$이면, $N$은 정수 성분의 역행렬을 갖는 정수 행렬이고([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)) 새 진동수 벡터는 $2\pi(BN)^{-1}b = N^{-1}\nu$입니다. 진동수 벡터의 성분은 기저마다 다르지만 (3)과 (4)의 조건은 바뀌지 않습니다. $\nu = (1, \sqrt{2})$이고 $w_1 = v_1$, $w_2 = v_1 + v_2$이면 새 벡터는 $(1 - \sqrt{2}, \sqrt{2})$이고 여전히 $\mathbb{Q}$ 위에서 일차독립입니다.
:::

:::counterexample[주기해도 아니고 조밀하지도 않은 해]
$n = 3$이고 진동수가 $1$, $1$, $\sqrt{2}$인 진동자 셋을 생각합시다. $(1, 1, \sqrt{2})$는 정수 벡터의 실수배가 아니므로 주기해가 없습니다. $\langle (1, -1, 0), \nu \rangle = 0$이므로 궤도는 조밀하지도 않습니다. $n = 2$이고 $\nu \ne 0$이면 이런 중간의 경우가 없습니다. $\nu_1$과 $\nu_2$가 $\mathbb{Q}$ 위에서 일차종속이면 $\nu$는 정수 벡터의 실수배이기 때문입니다.
:::

## 확인 질문

:::check[진동수 벡터의 어떤 성분이 0 이면 궤도가 조밀할 수 있는가?]
없습니다. $\nu_i = 0$이면 $i$번째 표준기저 벡터 $m = e_i$가 $\langle m, \nu \rangle = 0$을 만족합니다. 이때 $\theta_i$는 해를 따라 변하지 않습니다. $n = 1$이고 $\nu_1 = 0$이면 $K$의 모든 점이 평형점입니다.
:::

:::check[원환면 K 위에서 어떤 해가 주기해이면 이웃한 원환면 위의 해도 주기해인가?]
이 정리만으로는 알 수 없습니다. 진동수 벡터는 원환면마다 정해지고, 이웃한 원환면에서는 값이 다를 수 있습니다. 진동자 둘에서는 모든 원환면의 진동수 벡터가 같으므로 함께 주기해이거나 함께 아닙니다. 일반으로는 $c$를 조금 바꾸면 진동수의 비가 유리수에서 무리수로 바뀔 수 있습니다.
:::
