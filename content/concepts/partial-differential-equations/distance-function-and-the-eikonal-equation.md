---
title: 거리함수와 아이코날 방정식
title_en: The Distance Function and the Eikonal Equation
aliases: [아이코날 방정식의 점성해, 경계까지의 거리, 아이코날 방정식의 비교 원리, eikonal equation viscosity solution, distance to the boundary, comparison principle for the eikonal equation]
kind: theorem
field: partial-differential-equations
msc: ["35D40", "35F30", "49L25"]
level: grad
summary: 유계 열린집합에서 경계까지의 거리는 그래디언트의 크기가 1이라는 아이코날 방정식의 점성해이고, 경계에서 0인 점성해는 이것 하나뿐이다. 경계에서 0이고 모든 점에서 미분가능한 해는 없으며, 부호를 바꾼 거리함수나 톱니 모양의 함수는 점성해가 아니다.
requires: [viscosity-solution, eikonal-equation, distance-to-a-set, interior-and-closure, open-set-in-metric-space, euclidean-metric-on-rn, norm-in-inner-product-space, cauchy-schwarz-inequality, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, local-extremum-and-partial-derivatives, first-order-optimality-and-normal-cone, chain-rule-along-a-curve, least-upper-bound-property]
proof: full
sources:
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.1절, 식 (3.2)–(3.4)와 그 둘레의 글 (p.9–10), 3.2절 Proposition 3.2 와 증명, 구간의 예와 Figure 1 (p.11–12), 3.3절 Theorem 3.4 와 증명 (p.14), Corollary 3.5 (p.15)"
    checked: original
    note: "빠르기 1 이하로 경계에 닿는 가장 짧은 시간이 거리함수라는 것과 구간 (−1, 1)의 식 1 − |x|, 거리함수가 점성해라는 것, 부분해에 1 보다 작은 수를 곱하고 변수를 겹쳐 얻는 비교 원리, 거리함수가 경계에서 0 인 하나뿐인 점성해라는 따름정리가 있다. 출처의 영역은 유계 영역(bounded domain)이고 비교 원리의 오른쪽은 양의 연속함수이며 해는 반연속이다. 이 항목은 연속함수와 오른쪽이 1 인 경우만 다루고, 부분수열을 고르는 대신 벌금의 상수 하나를 정해 모순을 얻는다. (3)과 (4)의 증명은 이 사이트에서 썼다."
  - ref: crandall-ishii-lions-users-guide
    loc: "2절 Remark 2.5 (p.11–12), 5절 5.C (p.31)"
    checked: original
    note: "Remark 2.5 는 직선에서 −|x|가 점성해이고 |x|는 아니라는 것을 보인다. Ω 가 구간 (−1, 1)일 때 (1)의 d 와 (3)의 −d 는 이 두 함수와 상수만큼 다르다. 5.C 는 방정식에 해의 값이 나오지 않을 때 부분해에 작은 매끄러운 함수를 더해 부등호를 엄격하게 만들 수 있으면 비교 원리를 얻는다고 적는다. (2)의 증명에서는 부분해에 1 보다 작은 수를 곱하는 것이 그 구실을 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]]이고 $\partial\Omega = \overline{\Omega} - \Omega$로 쓴다. 아래 증명의 처음에서 보이듯이 $\partial\Omega$는 공집합이 아니다. [[distance-to-a-set|점과 집합 사이의 거리]]로
$$
d(x) = \operatorname{dist}(x, \partial\Omega) \qquad (x \in \overline{\Omega})
$$
로 둔다. 점성 부분해, 점성 초해, 점성해는 [[viscosity-solution|점성해]]의 것이고, 방정식은 $\Omega$ 위의
$$
\lVert \operatorname{grad} u \rVert - 1 = 0
$$
이다. 곧 $\Phi(x, r, p) = \lVert p \rVert - 1$이다. 다음이 성립한다.

1. (거리함수는 점성해) $d : \overline{\Omega} \to \mathbb{R}$는 $1$-립시츠이고, $d(x) = 0$인 것은 정확히 $x \in \partial\Omega$일 때이며, $d$를 $\Omega$로 제한한 것은 점성해이다. $\Omega$의 점에서 $d$가 미분가능하면 그 점에서 $\lVert \operatorname{grad} d \rVert = 1$이다.
2. (비교 원리와 유일성) $u$, $v : \overline{\Omega} \to \mathbb{R}$가 연속이고, $\Omega$에서 $u$는 점성 부분해, $v$는 점성 초해라 하자. $\partial\Omega$의 모든 점에서 $u \le v$이면 $\overline{\Omega}$의 모든 점에서 $u \le v$이다. 따라서 $\overline{\Omega}$에서 연속이고 $\Omega$에서 점성해이며 $\partial\Omega$에서 $0$인 함수는 $d$ 하나뿐이다.
3. (부호를 바꾼 거리) $-d$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며, $d$가 미분가능한 점마다 $\lVert \operatorname{grad}(-d) \rVert = 1$이다. 그러나 $\Omega$에서 점성해가 아니다.
4. (미분가능하지 않은 점) $d$는 $\Omega$의 어떤 점에서 최댓값을 갖고, 그런 점에서 미분가능하지 않다.
5. (예)
   - (i) $\rho > 0$이고 $\Omega = \{x \in \mathbb{R}^n : \lVert x \rVert < \rho\}$이면 $d(x) = \rho - \lVert x \rVert$이다. 특히 $n = 1$, $\rho = 1$이면 $d(x) = 1 - |x|$이다.
   - (ii) $n = 2$, $a$, $b > 0$이고 $\Omega = \{(x_1, x_2) : |x_1| < a,\ |x_2| < b\}$이면 $d(x) = \min\{a - |x_1|, b - |x_2|\}$이다.
   - (iii) $n = 1$, $\Omega = (-1, 1)$이고 $m \ge 2$인 자연수 $m$에 대하여, $x$와 $\{-1 + \tfrac{2k}{m} : 0 \le k \le m,\ k \in \mathbb{Z}\}$ 사이의 거리를 $u_m(x)$라 하자. $u_m$은 $\partial\Omega$에서 $0$이고 유한 개의 점을 뺀 모든 점에서 $|u_m'| = 1$이지만 점성해가 아니다.
:::

:::english
Let $n$ be a natural number and $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set, and write $\partial\Omega = \overline{\Omega} - \Omega$, which is nonempty. Put $d(x) = \operatorname{dist}(x, \partial\Omega)$ for $x \in \overline{\Omega}$. Viscosity subsolutions, supersolutions and solutions are those of $\lVert \operatorname{grad} u \rVert - 1 = 0$ on $\Omega$, that is, $\Phi(x, r, p) = \lVert p \rVert - 1$. The following hold.

1. (The distance function is a viscosity solution) $d : \overline{\Omega} \to \mathbb{R}$ is $1$-Lipschitz, $d(x) = 0$ if and only if $x \in \partial\Omega$, and the restriction of $d$ to $\Omega$ is a viscosity solution. At every point of $\Omega$ where $d$ is differentiable, $\lVert \operatorname{grad} d \rVert = 1$.
2. (Comparison and uniqueness) Let $u, v : \overline{\Omega} \to \mathbb{R}$ be continuous, $u$ a viscosity subsolution and $v$ a viscosity supersolution on $\Omega$. If $u \le v$ on $\partial\Omega$, then $u \le v$ on $\overline{\Omega}$. Hence $d$ is the only function that is continuous on $\overline{\Omega}$, a viscosity solution on $\Omega$ and $0$ on $\partial\Omega$.
3. (The distance with the opposite sign) $-d$ is continuous on $\overline{\Omega}$, vanishes on $\partial\Omega$, and satisfies $\lVert \operatorname{grad}(-d) \rVert = 1$ wherever $d$ is differentiable. But it is not a viscosity solution on $\Omega$.
4. (Points of nondifferentiability) $d$ attains its maximum at some point of $\Omega$, and it is not differentiable at any such point.
5. (Examples) (i) If $\rho > 0$ and $\Omega = \{x \in \mathbb{R}^n : \lVert x \rVert < \rho\}$, then $d(x) = \rho - \lVert x \rVert$; in particular $d(x) = 1 - |x|$ for $n = 1$, $\rho = 1$. (ii) If $n = 2$, $a, b > 0$ and $\Omega = \{(x_1, x_2) : |x_1| < a, |x_2| < b\}$, then $d(x) = \min\{a - |x_1|, b - |x_2|\}$. (iii) Let $n = 1$, $\Omega = (-1, 1)$, let $m \ge 2$ be a natural number, and let $u_m(x)$ be the distance from $x$ to $\{-1 + \tfrac{2k}{m} : 0 \le k \le m, k \in \mathbb{Z}\}$. Then $u_m$ vanishes on $\partial\Omega$ and $|u_m'| = 1$ except at finitely many points, but $u_m$ is not a viscosity solution.
:::

## 직관

마른 풀밭 $\Omega$의 가장자리 전체에 동시에 불을 붙이고 불길이 단위 빠르기로 번진다고 합시다. $d(x)$는 불이 $x$에 닿는 시각입니다. 불길이 닿은 뒤에는 탈 것이 없으므로 먼저 도착한 불길만 남습니다. 양쪽에서 온 불길이 만나는 곳이 그래프의 능선이고, 거기서 $d$는 미분가능하지 않습니다.

[[eikonal-equation|아이코날 방정식]]에서는 경계 가까이에서만 매끄러운 해를 얻었고, 경계에서 $0$이며 안쪽 전체에서 미분가능한 해는 없었습니다. 그렇다고 미분가능하지 않은 점을 아무렇게나 허락하면 (5)의 (iii)의 톱니 함수처럼 해가 너무 많아집니다. 톱니의 골짜기는 불길이 풀밭 한가운데에서 저절로 시작되는 곳에 해당합니다. 점성해의 조건은 봉우리와 능선은 허락하고 골짜기는 막습니다. 그래서 (2)에서 남는 것이 $d$ 하나입니다.

(1)의 두 조건은 거리의 두 성질입니다. $d$가 $1$보다 빠르게 변하지 못한다는 것이 부분해의 조건이고, 어느 점에서나 가장 가까운 경계점 쪽으로 가면 꼭 단위 빠르기로 줄어든다는 것이 초해의 조건입니다.

(2)의 증명에서 부분해 $u$에 $1$보다 조금 작은 $\theta$를 곱합니다. $\theta u$의 기울기는 $\theta$ 이하이고 $v$의 기울기는 $1$ 이상이므로, 둘의 차가 안쪽에서 최대일 수 없습니다. [[comparison-principle-for-viscosity-solutions|초깃값 문제의 비교 원리]]에서 시각을 누르는 항이 하던 일을 여기서는 $\theta$가 합니다.

## 증명

:::idea
부분해는 $1$-립시츠에서, 초해는 가장 가까운 경계점으로 가는 선분에서 나온다. 비교 원리는 $\theta u(x) - v(y) - \lVert x - y \rVert^2/(2\varepsilon)$의 최대점을 본다.
:::

:::hint
$a$가 $z$에서 가장 가까운 $\partial\Omega$의 점이고 $e$가 $z$에서 $a$로 가는 단위벡터이면 $0 \le s \le d(z)$에서 $d(z + se) \le d(z) - s$입니다.
:::

:::hint
(2)에서 $\theta$는 경계에서 $\theta u - v$가 여전히 작도록, $\varepsilon$은 최대점의 두 성분이 모두 $\Omega$에 들도록 잡으세요. 둘을 차례로 하나씩만 정하면 됩니다.
:::

:::proof
**경계.** $x \in \Omega$라 하자. $\Omega$는 유계이므로 $\{s \ge 0 : 0 \le r \le s \text{인 모든 } r \text{에서 } x + re_1 \in \Omega\}$는 위로 유계이고, 그 상한을 $s^*$라 하면 $x + s^*e_1 \in \overline{\Omega}$이다. 이 점이 $\Omega$에 들면 $\Omega$가 열린집합이므로 $s^*$보다 큰 원소가 있어 모순이다. 따라서 $x + s^*e_1 \in \partial\Omega$이고 $\partial\Omega \ne \emptyset$이다. $\partial\Omega$는 유계인 닫힌집합이므로 [[heine-borel-in-rn|콤팩트]]이고, 모든 $x$에서 $d(x) = \lVert x - a \rVert$인 $a \in \partial\Omega$가 있다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]).

**1의 증명.** $1$-립시츠라는 것과 $d(x) = 0$의 조건은 점과 집합 사이의 거리의 (3)과 (5)이다. $z \in \Omega$라 하고 $\varphi$를 $z$에서의 시험함수, $p = \operatorname{grad}\varphi(z)$라 하자. $f \in \mathbb{R}^n$이면 $s \to 0^+$일 때 $(\varphi(z + sf) - \varphi(z))/s$는 $\langle p, f \rangle$로 간다.

$d - \varphi$가 $z$에서 극대이면 작은 $s > 0$에서 $\varphi(z - sp) - \varphi(z) \ge d(z - sp) - d(z) \ge -s\lVert p \rVert$이다. $s$로 나누고 극한을 보면 $-\lVert p \rVert^2 \ge -\lVert p \rVert$이므로 $\lVert p \rVert \le 1$이다.

$d - \varphi$가 $z$에서 극소라 하자. $d(z) = \lVert z - a \rVert$인 $a \in \partial\Omega$를 잡고 $e = (a - z)/d(z)$라 하면 $0 \le s \le d(z)$에서 $d(z + se) \le \lVert z + se - a \rVert = d(z) - s$이다. 작은 $s > 0$에서 $\varphi(z + se) - \varphi(z) \le d(z + se) - d(z) \le -s$이므로 $\langle p, e \rangle \le -1$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\lVert p \rVert \ge 1$이다.

따라서 $d$는 점성해이고, 미분가능한 점에서의 말은 점성해의 (3)의 (iii)이다.

**2의 증명.** 결론이 거짓이라 하자. 콤팩트 집합 $\overline{\Omega}$에서 $u - v$의 최댓값 $\mu$는 양수이다. 이것을 이루는 점을 $x_0$이라 하고, $\overline{\Omega}$에서 $|u| \le B$, $|v| \le B$인 양수 $B$를 잡는다. $0 < \theta < 1$을 $(1 - \theta)B \le \mu/4$가 되게 잡으면 $\theta u - v = (u - v) - (1 - \theta)u$이므로
$$
\begin{gathered}
\partial\Omega \text{에서 } \theta u - v \le \tfrac{\mu}{4}, \\
\theta u(x_0) - v(x_0) \ge \tfrac{3\mu}{4}
\end{gathered}
$$
이다. $u$와 $v$는 $\overline{\Omega}$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 양수 $\delta$가 있어 $\lVert x - y \rVert < \delta$이면 $|u(x) - u(y)| < \mu/4$이고 $|v(x) - v(y)| < \mu/4$이다. 양수 $\varepsilon$을 $4\varepsilon B < \delta^2$이 되게 잡고 $\overline{\Omega} \times \overline{\Omega}$에서
$$
\begin{aligned}
&\Psi(x, y) = \theta u(x) - v(y) \\
&\quad - \frac{\lVert x - y \rVert^2}{2\varepsilon}
\end{aligned}
$$
로 둔다. $\Psi$의 최대점 $(\bar x, \bar y)$를 하나 잡으면 $\Psi(\bar x, \bar y) \ge \Psi(x_0, x_0) \ge 3\mu/4 > 0$이다. 따라서 $\lVert \bar x - \bar y \rVert^2 \le 2\varepsilon \cdot 2B < \delta^2$이다.

$\bar x \in \partial\Omega$이면 $\Psi(\bar x, \bar y) \le \theta u(\bar x) - v(\bar x) + \mu/4 \le \mu/2$이고, $\bar y \in \partial\Omega$이면 $\Psi(\bar x, \bar y) \le \theta u(\bar y) - v(\bar y) + \theta\mu/4 \le \mu/2$이다. 둘 다 $3\mu/4$ 이상이라는 것에 어긋난다. 그러므로 $\bar x$, $\bar y \in \Omega$이다.

$q = (\bar x - \bar y)/\varepsilon$이라 하자. $y = \bar y$를 고정하면 $u(x) - \lVert x - \bar y \rVert^2/(2\varepsilon\theta)$가 $\bar x$에서 최대이므로 부분해의 조건에 의해 $\lVert q \rVert/\theta \le 1$이다. $x = \bar x$를 고정하면 $v(y) + \lVert \bar x - y \rVert^2/(2\varepsilon)$가 $\bar y$에서 최소이고, 시험함수 $-\lVert \bar x - y \rVert^2/(2\varepsilon)$의 $\bar y$에서의 그래디언트는 $q$이므로 초해의 조건에 의해 $\lVert q \rVert \ge 1$이다. $\theta < 1$이므로 모순이다.

경계에서 $0$인 두 점성해 $u$, $v$에는 앞의 결과를 두 차례로 써서 $u = v$이다. (1)에 의해 $d$가 그런 함수이다.

**3의 증명.** 앞의 말은 (1)에서 나온다. $-d$가 점성해이면 (2)에 의해 $-d = d$이고 $d = 0$이다. 그런데 $\Omega$의 점에서 $d > 0$이므로 모순이다.

**4의 증명.** 연속함수 $d$는 $\overline{\Omega}$에서 최댓값을 갖고, $\Omega$에서 양수이고 $\partial\Omega$에서 $0$이므로 최대점은 $\Omega$에 든다. $d$가 최대점에서 미분가능하면 그래디언트가 $0$이다([[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (3)). 이것은 (1)에 어긋난다.

**5의 증명.** (i) $\partial\Omega = \{a : \lVert a \rVert = \rho\}$이고 $\lVert x - a \rVert \ge \rho - \lVert x \rVert$이다. $x \ne 0$이면 $a = \rho x/\lVert x \rVert$, $x = 0$이면 아무 $a \in \partial\Omega$에서나 등호이다.

(ii) $\partial\Omega$는 $|a_1| \le a$, $|a_2| \le b$이고 $|a_1| = a$이거나 $|a_2| = b$인 점 전체의 집합이다. $|a_1| = a$이면 $\lVert x - (a_1, a_2) \rVert \ge |x_1 - a_1| \ge a - |x_1|$이고, $|a_2| = b$이면 이 거리는 $b - |x_2|$ 이상이다. 따라서 $d(x)$는 둘의 최솟값 이상이다. $x_1$의 부호에 맞추어 $(a, x_2)$나 $(-a, x_2)$를 잡으면 거리가 $a - |x_1|$이고, 둘째 좌표에서도 같으므로 등호이다.

(iii) 집합의 이웃한 두 점 사이에서 $u_m$은 가운데 점을 빼고 기울기가 $1$이거나 $-1$인 일차함수이다. $m \ge 2$이므로 $-1 + \tfrac2m \in \Omega$이고 거기서 $u_m$은 $0$이지만 $d$는 양수이다. 따라서 $u_m \ne d$이고 (2)에 의해 점성해가 아니다.
:::

## 예시와 반례

:::example[직사각형의 능선]
(5)의 (ii)에서 $a = 2$, $b = 1$이라 합시다. $d$의 최댓값은 $1$이고 $x_2 = 0$, $|x_1| \le 1$인 선분 위에서 이룹니다. 이 선분과, 네 꼭짓점에서 선분의 끝 $(\pm1, 0)$으로 가는 대각선 네 개에서 $d$는 미분가능하지 않습니다. 네 대각선은 $2 - |x_1| = 1 - |x_2|$인 곳, 곧 이웃한 두 변까지의 거리가 같은 곳입니다. 모임지붕의 꼭대기와 같은 모양입니다.
:::

:::example[구멍이 난 구간]
$\Omega = (-1, 0) \cup (0, 1)$이면 $\partial\Omega = \{-1, 0, 1\}$이고 $d$는 (5)의 (iii)의 $u_2$와 같습니다. 같은 함수가 $(-1, 1)$에서는 점성해가 아니고 이 $\Omega$에서는 점성해입니다. $0$이 경계점이 되어 골짜기에서 방정식을 확인할 필요가 없기 때문입니다. $\Omega$가 연결일 필요는 없습니다.
:::

:::counterexample[유계가 아닌 열린집합]
$\Omega = \{x \in \mathbb{R} : x > 0\}$은 유계가 아니고 경계는 $\{0\}$입니다. $d(x) = x$와 $-x$는 모두 연속미분가능하고 기울기의 절댓값이 $1$이므로 점성해이며 $0$에서 $0$입니다. (2)의 유일성이 성립하지 않습니다.
:::

## 확인 질문

:::check[방정식을 1 − ‖grad u‖ = 0으로 적으면 경계에서 0인 점성해는 무엇인가?]
$-d$ 하나뿐입니다. 점성해의 (4)의 (i)에서 $\Phi(x, r, p) = \lVert p \rVert - 1$이면 $\Phi^-(x, r, p) = 1 - \lVert p \rVert$이므로, $u$가 이 방정식의 점성해인 것은 $-u$가 $\lVert \operatorname{grad} u \rVert - 1 = 0$의 점성해인 것과 같고, 그러면 $-u = d$입니다.
:::

:::check[Ω의 폐포에서 연속인 u가 Ω에서 점성 부분해이고 ∂Ω에서 0 이하이면 u는 얼마나 클 수 있는가?]
(2)를 $u$와 $v = d$에 쓰면 $u \le d$입니다. 곧 $d$는 경계에서 $0$ 이하인 점성 부분해 가운데 가장 큰 것입니다. $u = 0$도 부분해이고 초해는 아닙니다.
:::
