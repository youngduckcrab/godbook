---
title: 점성해의 안정성
title_en: Stability of Viscosity Solutions
aliases: [점성해의 극한, 점성이 사라지는 극한과 점성해, stability of viscosity solutions, vanishing viscosity limit, limits of viscosity solutions]
kind: theorem
field: partial-differential-equations
msc: ["35D40", "35F21", "49L25"]
level: grad
summary: 점성해의 열이 콤팩트 집합마다 고르게 수렴하고 방정식도 그렇게 수렴하면 극한도 점성해이다. 기울기의 수렴은 필요 없다. 같은 논법으로, 작은 점성을 넣은 방정식의 매끄러운 해가 고르게 수렴하면 극한은 점성이 없는 방정식의 점성해이다.
requires: [viscosity-solution, open-set-in-metric-space, euclidean-metric-on-rn, uniform-convergence, uniform-limit-of-continuous-maps, continuity-in-metric-spaces, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, local-extremum-and-partial-derivatives, first-order-optimality-and-normal-cone, second-derivative-test, second-partial-derivatives, finite-sum-of-reals, smooth-solutions-of-the-hamilton-jacobi-equation, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, natural-logarithm]
proof: full
sources:
  - ref: crandall-ishii-lions-users-guide
    loc: "6절 Lemma 6.1 과 증명 (p.34–35), Remark 6.3, Remark 6.4, Theorem 6.5 (p.35), Notes on §6 (p.36)"
    checked: original
    note: "출처는 이계 방정식의 해의 열에서 위쪽·아래쪽 극한을 잡아 극한이 부분해와 초해임을 보이고, 콤팩트 집합마다의 고른 수렴과의 관계를 Remark 6.4 에 적는다. 방정식이 함께 변하는 경우는 Remark 6.3 이다. Theorem 6.5 는 유계 영역의 경계값 문제에서 점성과 상관없는 부분해와 초해가 있으면 점성을 0 으로 보낼 때 해가 고르게 수렴한다는 것까지 보인다. (2)는 수렴을 가정하고 극한이 해라는 것만 말한다. 고른 수렴에서 점성해가 보존된다는 것은 절 끝의 Notes 에도 적혀 있다. 출처의 증명은 점열을 고른다. 이 항목은 연속함수의 고른 수렴만 다루고, 번호 하나에서 모순을 얻는 증명을 이 사이트에서 썼다."
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.2절 끝의 글 (p.12), Problem 3.1 (p.20)과 풀이 (p.49)"
    checked: original
    note: "구간에서 점성을 넣은 아이코날 방정식의 해를 쌍곡코사인의 로그로 구하고 거리함수로 수렴하는 것을 보인다. (3)의 증명의 함수는 이 해의 부호를 바꾸고 상수를 더한 꼴이다. 점성 항의 부호에 따라 극한이 달라진다는 말은 3.2절 끝에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$은 자연수이고 $O \subseteq \mathbb{R}^N$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다. $O \times \mathbb{R} \times \mathbb{R}^N$ 위의 함수로 정한 방정식과 점성 부분해, 점성 초해, 점성해는 [[viscosity-solution|점성해]]의 것이다. 자연수 $m$마다 연속함수 $\Phi_m : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$와 연속함수 $u_m : O \to \mathbb{R}$가 있고, $\Phi : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$는 연속함수, $u : O \to \mathbb{R}$는 함수이다. 다음을 가정한다.

- $O$에 포함되는 모든 콤팩트 집합 위에서 $u_m$은 $u$로 [[uniform-convergence|고르게 수렴]]한다.
- $O \times \mathbb{R} \times \mathbb{R}^N$에 포함되는 모든 콤팩트 집합 위에서 $\Phi_m$은 $\Phi$로 고르게 수렴한다.

모든 $m$에서 $\Phi_m = \Phi$인 경우도 들어 있다. 첫째 가정에 의해 $u$는 연속이다. 다음이 성립한다.

1. (안정성) 모든 $m$에서 $u_m$이 $\Phi_m = 0$의 점성 부분해이면 $u$는 $\Phi = 0$의 점성 부분해이다. 모든 $m$에서 $u_m$이 $\Phi_m = 0$의 점성 초해이면 $u$는 $\Phi = 0$의 점성 초해이다. 따라서 점성해의 이런 극한은 점성해이다.
2. (점성이 사라지는 극한) $J$가 $\{1, \dots, N\}$의 공집합이 아닌 부분집합이고, $\nu_m$은 $0$으로 수렴하는 양수의 열이라 하자. 모든 $m$에서 $u_m$은 [[continuously-differentiable-map|연속미분가능]]하고, $j \in J$인 모든 $j$에서 [[second-partial-derivatives|이계 편도함수]] $\partial_j\partial_j u_m$이 $O$의 모든 점에 있으며, $O$의 모든 점 $x$에서
   $$
   \begin{aligned}
   &\Phi_m(x, u_m(x), \operatorname{grad} u_m(x)) \\
   &\quad = \nu_m \sum_{j \in J} \partial_j\partial_j u_m(x)
   \end{aligned}
   $$
   라 하자. 그러면 $u$는 $\Phi = 0$의 점성해이다.
3. (부호) (2)의 식의 오른쪽을 $-\nu_m \sum_{j \in J} \partial_j\partial_j u_m(x)$로 바꾸면, $u$는 $-\Phi = 0$의 점성해이다. $\Phi = 0$의 점성해가 아닐 수 있다.
:::

:::english
Let $N$ be a natural number and $O \subseteq \mathbb{R}^N$ a nonempty open set. For each natural number $m$ let $\Phi_m : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$ and $u_m : O \to \mathbb{R}$ be continuous, let $\Phi : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$ be continuous, and let $u : O \to \mathbb{R}$ be a function. Assume that $u_m \to u$ uniformly on every compact subset of $O$ and that $\Phi_m \to \Phi$ uniformly on every compact subset of $O \times \mathbb{R} \times \mathbb{R}^N$. The case $\Phi_m = \Phi$ for all $m$ is included. By the first assumption $u$ is continuous. The following hold.

1. (Stability) If every $u_m$ is a viscosity subsolution of $\Phi_m = 0$, then $u$ is a viscosity subsolution of $\Phi = 0$. If every $u_m$ is a viscosity supersolution of $\Phi_m = 0$, then $u$ is a viscosity supersolution of $\Phi = 0$. Hence such a limit of viscosity solutions is a viscosity solution.
2. (Vanishing viscosity) Let $J$ be a nonempty subset of $\{1, \dots, N\}$ and let $\nu_m$ be positive numbers converging to $0$. Suppose that every $u_m$ is continuously differentiable, that the second partial derivatives $\partial_j\partial_j u_m$, $j \in J$, exist at every point of $O$, and that $\Phi_m(x, u_m(x), \operatorname{grad} u_m(x)) = \nu_m \sum_{j \in J} \partial_j\partial_j u_m(x)$ for all $x \in O$. Then $u$ is a viscosity solution of $\Phi = 0$.
3. (The sign) If the right-hand side in (2) is replaced by $-\nu_m \sum_{j \in J} \partial_j\partial_j u_m(x)$, then $u$ is a viscosity solution of $-\Phi = 0$. It need not be a viscosity solution of $\Phi = 0$.
:::

## 직관

미분방정식의 해의 극한이 다시 해인지를 보려면 보통은 도함수의 수렴이 필요합니다. 함수가 가까워도 기울기는 멀 수 있기 때문입니다. 점성해에서는 기울기를 $u$에서 읽지 않고 시험함수에서 읽습니다. 시험함수는 극한을 잡는 동안 변하지 않습니다. $u - \varphi$가 $z$에서 엄격한 극대이면, $u$와 아주 가까운 $u_m$에서도 $u_m - \varphi$가 $z$ 가까이 어딘가에서 극대입니다. 봉우리를 조금 흔들어도 봉우리는 근처에 남습니다. 그 점에서 $u_m$의 부등식을 읽고 연속을 쓰면 됩니다.

(2)는 "점성해"라는 이름의 까닭입니다. 점성 항 $\nu\Delta u$가 든 방정식은 매끄러운 해를 갖는 일이 많고, $\nu$가 작아지면 그 해가 꺾인 함수로 다가갑니다. $u_m - \varphi$가 극대인 점에서는 $\Delta u_m \le \Delta\varphi$이므로 점성 항은 $\nu_m\Delta\varphi$ 이하이고, $\varphi$가 정해져 있으므로 이것은 $0$으로 갑니다. $\Delta u_m$ 자체는 꺾이는 곳에서 한없이 커질 수 있지만 필요한 쪽의 부등식에는 나타나지 않습니다.

(3)은 점성을 어느 쪽에 넣었는지가 극한에 남는다는 말입니다. 점성이 없는 방정식 $\Phi = 0$과 $-\Phi = 0$은 같아 보이지만, 점성해로서는 각각 $\Phi = \nu\Delta u$와 $-\Phi = \nu\Delta u$의 극한에 해당합니다.

## 증명

:::idea
결론이 거짓이면 $z$ 둘레의 작은 공에서 $\Phi$가 양수 이상으로 떨어져 있다. 이 공에서 $u_m$과 $\Phi_m$이 충분히 가까운 번호 $m$ 하나만 있으면 모순이다.
:::

:::hint
$u - \varphi$가 $z$에서 엄격한 극대이면, 작은 구면 위에서의 최댓값은 $z$에서의 값보다 일정한 양만큼 작습니다. $u_m$과 $u$의 차를 그 절반보다 작게 하세요.
:::

:::hint
(2)에서는 매끄러운 시험함수만 쓰면 됩니다. $u_m - \varphi$가 극대인 점에서 좌표축 방향의 이계도함수의 부호를 보세요.
:::

:::proof
$O$의 모든 점은 $O$에 포함되는 닫힌 공의 중심이므로, 첫째 가정과 [[uniform-limit-of-continuous-maps|연속사상의 고른 극한]]에 의해 $u$는 연속이다.

**공통 준비.** $z \in O$이고 $\varphi : V \to \mathbb{R}$가 $z$에서의 시험함수이며 $u - \varphi$가 $z$에서 엄격한 극대이고
$$
\Phi(z, u(z), \operatorname{grad}\varphi(z)) > 0
$$
이라고 하자. 왼쪽의 값을 $3c$라 하면 $c > 0$이다. $\Phi$, $u$, $\operatorname{grad}\varphi$는 연속이므로 양수 $\delta$가 있어, 닫힌 공 $K = \{y : \lVert y - z \rVert \le \delta\}$는 $V$에 포함되고, $y \in K - \{z\}$이면 $(u - \varphi)(y) < (u - \varphi)(z)$이며,
$$
\begin{aligned}
&y \in K,\ |s| \le \delta \text{이면} \\
&\quad \Phi(y, u(y) + s, \operatorname{grad}\varphi(y)) > 2c
\end{aligned}
$$
이다. $K$와 구면 $\{y : \lVert y - z \rVert = \delta\}$는 [[heine-borel-in-rn|콤팩트]]이므로
$$
\begin{aligned}
&\kappa = (u - \varphi)(z) \\
&\quad - \max_{\lVert y - z \rVert = \delta} (u - \varphi)(y)
\end{aligned}
$$
가 있고 양수이다. 또 점 $(y, u(y) + s, \operatorname{grad}\varphi(y))$($y \in K$, $|s| \le \delta$) 전체의 집합 $Q$는 콤팩트 집합 $K \times [-\delta, \delta]$의 연속사상에 의한 상이므로 콤팩트이다.

가정에 의해 번호 $m_0$이 있어 $m \ge m_0$이면 $K$에서 $|u_m - u| < \min\{\kappa/2, \delta\}$이고 $Q$에서 $|\Phi_m - \Phi| < c$이다. $m \ge m_0$이고 $y_1$이 $K$에서 $u_m - \varphi$의 최대점이라 하자. $\lVert y - z \rVert = \delta$이면
$$
\begin{aligned}
&(u_m - \varphi)(y) < (u - \varphi)(y) + \tfrac{\kappa}{2} \\
&\ \le (u - \varphi)(z) - \tfrac{\kappa}{2} < (u_m - \varphi)(z)
\end{aligned}
$$
이므로 $\lVert y_1 - z \rVert < \delta$이고 $u_m - \varphi$는 $y_1$에서 극대이다. 또 $(y_1, u_m(y_1), \operatorname{grad}\varphi(y_1)) \in Q$이므로
$$
\begin{aligned}
&\Phi_m\bigl(y_1, u_m(y_1), \operatorname{grad}\varphi(y_1)\bigr) \\
&\quad > 2c - c = c
\end{aligned}
$$
이다. 이것을 (가)라 하자.

**1의 증명.** $u_m$이 점성 부분해인데 $u$가 점성 부분해가 아니라고 하자. [[viscosity-solution|점성해]]의 (1)에 의해 공통 준비의 $z$와 $\varphi$가 있다. $m = m_0$에서 $u_m - \varphi$가 $y_1$에서 극대이므로 $\Phi_m(y_1, u_m(y_1), \operatorname{grad}\varphi(y_1)) \le 0$이다. (가)에 어긋난다.

초해이면, 점성해의 (4)의 (i)의 기호로 $-u_m$은 $\Phi_m^- = 0$의 점성 부분해이다. $-u_m$과 $\Phi_m^-$는 $-u$와 $\Phi^-$로 콤팩트 집합마다 고르게 수렴하므로, 앞의 결과에 의해 $-u$는 $\Phi^- = 0$의 점성 부분해이고 $u$는 $\Phi = 0$의 점성 초해이다.

**2의 증명.** $u$가 점성 부분해가 아니라고 하자. 점성해의 (7)에 의해 공통 준비의 $z$와 $\varphi$를 $\varphi$가 매끄럽게 잡을 수 있다. 콤팩트 집합 $K$에서 $|\sum_{j \in J}\partial_j\partial_j\varphi|$의 최댓값을 $\Lambda$라 하고, $m \ge m_0$을 $\nu_m\Lambda \le c$가 되게 잡는다. $u_m - \varphi$는 $y_1$에서 극대이고 미분가능하므로 $\operatorname{grad} u_m(y_1) = \operatorname{grad}\varphi(y_1)$이다([[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (3)).

$j \in J$라 하자. $0$에 가까운 실수 $s$에서 $f(s) = (u_m - \varphi)(y_1 + se_j)$는 미분가능하고, $f'(0) = 0$이며, $f''(0) = \partial_j\partial_j(u_m - \varphi)(y_1)$이 있다. $f''(0) > 0$이면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $f$는 $0$에서 엄격한 극소인데, $f$는 $0$에서 극대이므로 모순이다. 따라서 $\partial_j\partial_j u_m(y_1) \le \partial_j\partial_j\varphi(y_1)$이다. 그러므로
$$
\begin{aligned}
&\Phi_m\bigl(y_1, u_m(y_1), \operatorname{grad}\varphi(y_1)\bigr) \\
&\ = \nu_m \sum_{j \in J} \partial_j\partial_j u_m(y_1) \\
&\ \le \nu_m \sum_{j \in J} \partial_j\partial_j\varphi(y_1) \\
&\ \le \nu_m\Lambda \le c
\end{aligned}
$$
이다. (가)에 어긋난다.

초해라는 것은 $-u_m$과 $\Phi_m^-$에서 나온다. 모든 $x$에서
$$
\begin{aligned}
&\Phi_m^-\bigl(x, -u_m(x), -\operatorname{grad} u_m(x)\bigr) \\
&\ = -\Phi_m\bigl(x, u_m(x), \operatorname{grad} u_m(x)\bigr) \\
&\ = \nu_m \sum_{j \in J} \partial_j\partial_j(-u_m)(x)
\end{aligned}
$$
이므로 $-u_m$은 $\Phi_m^-$에 대하여 (2)의 가정을 만족한다. 따라서 $-u$는 $\Phi^- = 0$의 점성 부분해이고 $u$는 $\Phi = 0$의 점성 초해이다.

**3의 증명.** 식의 양변에 $-1$을 곱하면 $-\Phi_m$이 (2)의 가정을 만족하므로 첫 문장은 (2)이다.

둘째 문장의 예로 $N = 1$, $O = \mathbb{R}$, $J = \{1\}$, $\Phi_m(x, r, p) = \Phi(x, r, p) = p^2 - 1$, $\nu_m = 1/m$이라 하고
$$
u_m(x) = \frac{1}{m}\ln\cosh(mx)
$$
로 둔다. $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인]], $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]], $\ln$은 [[natural-logarithm|자연로그]]이다. $u_m'(x) = \tanh(mx)$이고 $u_m''(x) = m(1 - \tanh^2(mx))$이므로
$$
\begin{aligned}
&u_m'(x)^2 - 1 \\
&\quad = -(1 - \tanh^2(mx)) \\
&\quad = -\nu_m u_m''(x)
\end{aligned}
$$
이다. $\tfrac12\exp(m|x|) \le \cosh(mx) \le \exp(m|x|)$이므로 $|x| - \tfrac1m\ln 2 \le u_m(x) \le |x|$이고, $u_m$은 $\mathbb{R}$에서 $u(x) = |x|$로 고르게 수렴한다. 상수함수 $\varphi = 0$에서 $u - \varphi$는 $0$에서 극소이고 $\Phi(0, 0, 0) = -1 < 0$이므로 $u$는 $\Phi = 0$의 점성 초해가 아니다.
:::

## 예시와 반례

:::example[점성을 넣은 해밀턴–야코비 방정식]
$n = 1$이고 $\nu > 0$일 때
$$
\begin{aligned}
w^\nu(x, t) &= -\frac{t}{2} \\
&\quad - 2\nu\ln\cosh\Bigl(\frac{x}{2\nu}\Bigr)
\end{aligned}
$$
로 둡니다. $\partial_1w^\nu = -\tanh\tfrac{x}{2\nu}$이고 $\nu\,\partial_1\partial_1w^\nu = -\tfrac12\bigl(1 - \tanh^2\tfrac{x}{2\nu}\bigr)$이므로
$$
\partial_2 w^\nu + \tfrac12(\partial_1 w^\nu)^2 = \nu\,\partial_1\partial_1 w^\nu
$$
입니다. 이계 미분은 공간변수에만 있으므로 (2)를 $N = 2$, $J = \{1\}$로 씁니다. $\nu \to 0$일 때 $w^\nu$는 $-|x| - \tfrac{t}{2}$로 고르게 수렴합니다(차는 $2\nu\ln 2$ 이하입니다). 따라서 극한은 $\partial_t w + \tfrac12(\partial_1 w)^2 = 0$의 점성해입니다.
:::

:::counterexample[꺾인 점만 빼고 방정식을 만족하는 함수의 극한]
(1)의 "점성해"를 "유한 개나 가산 개의 점을 뺀 모든 점에서 방정식을 만족하는 립시츠 함수"로 바꾸면 거짓입니다. $\mathbb{R}$에서 $u_m(x)$를 $x$에서 가장 가까운 $\tfrac1m$의 정수배까지의 거리로 두면, 꺾인 점을 뺀 모든 점에서 $|u_m'| = 1$이고 $0 \le u_m \le \tfrac{1}{2m}$이므로 $u_m$은 $0$으로 고르게 수렴합니다. 극한 $0$은 어느 점에서도 $|u'| = 1$을 만족하지 않습니다.

$u_m$은 골짜기 $x = \tfrac{k}{m}$에서 초해의 조건을 어기므로 $|u'| - 1 = 0$의 점성해가 아닙니다. 부분해이기는 하고, (1)이 말하는 대로 극한 $0$도 부분해입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 u_m의 미분이나 기울기의 크기에 관한 가정을 쓴 곳이 있는가?]
없습니다. 기울기는 시험함수 $\varphi$의 것만 나옵니다. $u_m$에 대해서 쓴 것은 연속, 콤팩트 집합 $K$에서 $u$에 가깝다는 것, 그리고 극대점 $y_1$에서의 부분해의 조건뿐입니다.
:::

:::check[(2)에서 이계 편도함수의 계수를 다르게 하여 ν_m ∂₁∂₁u_m + 2ν_m ∂₂∂₂u_m을 쓰면 결론이 달라지는가?]
달라지지 않습니다. 증명에서 쓴 것은 극대점에서 $\partial_j\partial_ju_m \le \partial_j\partial_j\varphi$라는 것과 계수가 $0$ 이상이며 $0$으로 간다는 것뿐입니다. 계수가 음수이면 부등식의 방향이 바뀌어 (3)의 경우가 됩니다.
:::
