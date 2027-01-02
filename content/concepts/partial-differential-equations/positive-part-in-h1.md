---
title: 양의 부분과 절댓값
title_en: Positive Part and Absolute Value
aliases: [𝐇¹ 의 양의 부분, 끼인 원소의 경계값, positive part in H¹]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35B50"]
level: undergrad
summary: "유계 열린집합에서 𝐇¹ 의 원소의 양의 부분, 음의 부분, 절댓값은 다시 𝐇¹ 에 들고 약한 기울기의 노름은 늘지 않는다. 경계에서 0 인 것도 지켜진다. 0 과 𝐇¹₀ 의 원소 사이에 끼인 𝐇¹ 의 원소는 𝐇¹₀ 에 들며, 𝐇¹₀ 의 0 이상인 원소는 0 이상인 시험함수로 어림할 수 있다."
requires: [open-set-in-metric-space, lipschitz-functions-of-l2-elements, l2-space-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, interior-and-closure, attained-limits-in-closed-convex-sets, square-integrable-functions-on-an-open-set, chain-rule-in-h1, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, 성질 (S9) (p.5)"
    checked: original
    note: "출처는 u 가 W^{1,p} 에 들면 양의 부분과 음의 부분도 그렇고 기울기가 두 기울기의 차와 같다는 것을 증명 없이 성질로 적는다. 이 항목은 0 이하에서 0 인 연속미분가능한 함수를 합성해 극한을 잡는 방법으로 증명하고, 노름의 부등식과 (2)–(4)를 더한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이다. $u^+$, $u^-$, $|u|$와 $\mathbf{L}^2(\Omega)$의 원소 사이의 $u \ge 0$, $u \le v$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (3)과 (4)의 것이고, $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. [[weak-derivative|약한 기울기]] $\mathsf{D}u$의 노름은
$$
\lVert \mathsf{D}u \rVert = \Bigl(\sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2\Bigr)^{1/2}
$$
이다. $u, v \in \mathbf{L}^2(\Omega)$에 대하여
$$
\begin{aligned}
\max(u, v) &= v + (u - v)^+, \\
\min(u, v) &= u - (u - v)^+
\end{aligned}
$$
로 둔다. $u = J_\Omega f$, $v = J_\Omega g$이면 이것은 $\max(f, g)$와 $\min(f, g)$가 주는 원소이다.

1. (양의 부분) $u \in \mathbf{H}^1(\Omega)$이면 $u^+$, $u^-$, $|u| \in \mathbf{H}^1(\Omega)$이고
   $$
   \begin{gathered}
   \lVert \mathsf{D}u^+ \rVert \le \lVert \mathsf{D}u \rVert, \quad \lVert \mathsf{D}u^- \rVert \le \lVert \mathsf{D}u \rVert, \\
   \lVert \mathsf{D}|u| \rVert \le \lVert \mathsf{D}u \rVert
   \end{gathered}
   $$
   이다. $u \in \mathbf{H}^1_0(\Omega)$이면 $u^+$, $u^-$, $|u| \in \mathbf{H}^1_0(\Omega)$이다.
2. (끼인 원소) $v \in \mathbf{H}^1(\Omega)$, $z \in \mathbf{H}^1_0(\Omega)$이고 $0 \le v \le z$이면 $v \in \mathbf{H}^1_0(\Omega)$이다.
3. ($0$ 이상인 시험함수로 어림하기) $\{u \in \mathbf{H}^1_0(\Omega) : u \ge 0\}$은 $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$가 주는 원소 전체의 집합의 $\mathbf{H}^1(\Omega)$에서의 [[interior-and-closure|폐포]]이다.
4. (최대와 최소) $u, v \in \mathbf{H}^1(\Omega)$이면 $\max(u, v)$, $\min(u, v) \in \mathbf{H}^1(\Omega)$이다. $u, v \in \mathbf{H}^1_0(\Omega)$이면 둘 다 $\mathbf{H}^1_0(\Omega)$의 원소이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be bounded and open. The norm of the weak gradient is
$$
\lVert \mathsf{D}u \rVert = \Bigl(\sum_{j=1}^{n} \lVert \mathsf{D}_ju \rVert^2\Bigr)^{1/2}.
$$
For $u, v \in \mathbf{L}^2(\Omega)$ put
$$
\begin{aligned}
\max(u, v) &= v + (u - v)^+, \\
\min(u, v) &= u - (u - v)^+.
\end{aligned}
$$
If $u = J_\Omega f$ and $v = J_\Omega g$, these are the elements given by $\max(f, g)$ and $\min(f, g)$.

1. (Positive part) If $u \in \mathbf{H}^1(\Omega)$, then $u^+$, $u^-$, $|u| \in \mathbf{H}^1(\Omega)$ and
   $$
   \begin{gathered}
   \lVert \mathsf{D}u^+ \rVert \le \lVert \mathsf{D}u \rVert, \quad \lVert \mathsf{D}u^- \rVert \le \lVert \mathsf{D}u \rVert, \\
   \lVert \mathsf{D}|u| \rVert \le \lVert \mathsf{D}u \rVert.
   \end{gathered}
   $$
   If $u \in \mathbf{H}^1_0(\Omega)$, then $u^+$, $u^-$, $|u| \in \mathbf{H}^1_0(\Omega)$.
2. (Squeezed elements) If $v \in \mathbf{H}^1(\Omega)$, $z \in \mathbf{H}^1_0(\Omega)$ and $0 \le v \le z$, then $v \in \mathbf{H}^1_0(\Omega)$.
3. (Approximation by nonnegative test functions) $\{u \in \mathbf{H}^1_0(\Omega) : u \ge 0\}$ is the closure in $\mathbf{H}^1(\Omega)$ of the set of all elements given by $\varphi \in C_c^1(\Omega)$ with $0 \le \varphi$.
4. (Maximum and minimum) If $u, v \in \mathbf{H}^1(\Omega)$, then $\max(u, v)$, $\min(u, v) \in \mathbf{H}^1(\Omega)$. If $u, v \in \mathbf{H}^1_0(\Omega)$, both belong to $\mathbf{H}^1_0(\Omega)$.
:::

## 직관

매끄러운 함수의 음수 부분을 $0$으로 자르면 잘린 자리에서 그래프가 꺾입니다. 두 번 미분하는 공간이라면 꺾임이 문제가 되지만, $\mathbf{H}^1$은 한 번의 약한 미분만 묻기 때문에 꺾임을 견딥니다. 잘린 부분에서는 기울기가 $0$이 되고 남은 부분에서는 그대로이므로 기울기의 크기는 늘 수 없습니다. 이것이 (1)입니다.

이 성질은 부호에 관한 정리를 증명하는 도구입니다. 어떤 해가 $0$ 이상인지 알고 싶으면 그 음의 부분 $u^-$를 시험 원소로 넣어 보고, $u^-$가 $0$일 수밖에 없음을 보입니다. 그러려면 $u^-$가 시험 원소의 공간 $\mathbf{H}^1_0(\Omega)$에 들어야 합니다.

(2)는 경계에서 $0$인 원소 아래에 눌려 있는 원소도 경계에서 $0$이라는 말입니다. 점에서의 값을 읽지 않고도 눌러서 아는 방법입니다.

주의할 것이 있습니다. 함수라면 "$\mathsf{D}u^+$는 $u > 0$인 곳에서 $\mathsf{D}u$이고 나머지에서 $0$"이라고 쓰고 싶지만, $u$가 함수가 주는 원소가 아닐 수 있으므로 이 항목은 그런 식을 진술하지 않습니다.

## 증명

:::idea
$t^+$는 $0$에서 꺾이므로 연쇄법칙을 바로 쓸 수 없습니다. 연속미분가능한 $\theta_\delta$로 바꾸어 노름을 누르고, $\delta \to 0$일 때의 극한을 [[attained-limits-in-closed-convex-sets|닫힌 볼록집합에서 극한을 얻기]]로 잡습니다.
:::

:::hint
약한 기울기의 노름만 따로 누르려면 $\mathbf{H}^1(\Omega)$의 내적을 $t\langle u, v \rangle + \langle \mathsf{D}u, \mathsf{D}v \rangle$로 바꾸어 보세요($t > 0$).
:::

:::hint
(2)에서는 $z$에 가까운 $0$ 이상인 시험함수 $\varphi$를 잡고 $\min(v, J_\Omega\varphi)$를 보세요. 이 원소는 어디에서 $0$인가요?
:::

:::proof
$Q$를 $\Omega$를 포함하는 닫힌 상자라 하고 $\kappa = \operatorname{vol}(Q)^{1/2}$로 둔다. 실함수 $\theta$, $\eta$가 립시츠 연속이고 모든 $t$에서 $|\theta(t) - \eta(t)| \le \gamma$이면 모든 $u \in \mathbf{L}^2(\Omega)$에서
$$
\lVert \theta(u) - \eta(u) \rVert \le \gamma\kappa
$$
이다. $u = J_\Omega f$이면 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (i)에서 나오고, 양변이 $u$에 대하여 연속이므로 모든 $u$에서 성립한다.

**1의 증명.** $\delta > 0$이라 하자. [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (4)의 (i)의 $\theta_\delta$는 연속미분가능하고 $\theta_\delta'$은 립시츠 연속이며, $0 \le \theta_\delta' \le 1$, $t \le \delta$에서 $\theta_\delta(t) = 0$, 모든 $t$에서 $|\theta_\delta(t) - t^+| \le 2\delta$이다. 그 항목의 (1)과 (2)에 의해 $\theta_\delta(u) \in \mathbf{H}^1(\Omega)$이고
$$
\begin{gathered}
\lVert \theta_\delta(u) \rVert \le \lVert u \rVert, \\
\lVert \mathsf{D}\theta_\delta(u) \rVert \le \lVert \mathsf{D}u \rVert, \\
\lVert \theta_\delta(u) - u^+ \rVert \le 2\delta\kappa
\end{gathered}
$$
이다. $t > 0$이라 하고 $\mathbf{H}^1(\Omega)$에 내적 $t\langle v, w \rangle + \sum_j\langle \mathsf{D}_jv, \mathsf{D}_jw \rangle$를 주자. 이 노름은 $\mathbf{H}^1$의 노름의 양의 상수배로 위와 아래에서 눌리므로 이 내적으로도 $\mathbf{H}^1(\Omega)$는 힐베르트 공간이다. 닫힌 볼록집합에서 극한을 얻기의 (1)을 이 공간과 $\mathbf{L}^2(\Omega)$로의 포함사상에 쓰면 $u^+ \in \mathbf{H}^1(\Omega)$이고
$$
\begin{aligned}
\lVert \mathsf{D}u^+ \rVert^2 &\le t\lVert u^+ \rVert^2 + \lVert \mathsf{D}u^+ \rVert^2 \\
&\le t\lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다. 모든 $t > 0$에서 성립하므로 $\lVert \mathsf{D}u^+ \rVert \le \lVert \mathsf{D}u \rVert$이다. $u \in \mathbf{H}^1_0(\Omega)$이면 공간 𝐇¹₀(Ω) 의 (6)에 의해 $\theta_\delta(u) \in \mathbf{H}^1_0(\Omega)$이므로 닫힌 부분공간 $\mathbf{H}^1_0(\Omega)$에서 같은 정리를 써서 $u^+ \in \mathbf{H}^1_0(\Omega)$를 얻는다.

$u^- = (-u)^+$이므로 $u^-$도 같다. $|u|$에는 $\theta_\delta$ 대신
$$
\theta(t) = \sqrt{t^2 + \delta^2} - \delta
$$
를 쓴다. $\theta(0) = 0$, $|\theta'(t)| = |t|/\sqrt{t^2 + \delta^2} \le 1$, $0 \le \theta''(t) = \delta^2(t^2 + \delta^2)^{-3/2} \le 1/\delta$이므로 $\theta'$은 립시츠 연속이고, $\bigl|\theta(t) - |t|\bigr| \le \delta$이다. 나머지는 같다.

**4의 증명.** 두 정의의 오른쪽은 $\mathbf{H}^1(\Omega)$의 원소의 합과 차이고 $(u - v)^+$는 (1)에 의해 $\mathbf{H}^1(\Omega)$의 원소이다. $\mathbf{H}^1_0(\Omega)$에서도 같다.

**3의 증명.** $0 \le \varphi$인 $\varphi \in C_c^1(\Omega)$가 주는 원소 전체의 폐포를 $P$라 하자. 립시츠 함수와의 합성과 부호의 (4)의 (ii)에 의해 $0$ 이상이라는 것은 $\mathbf{L}^2$의 극한에서 지켜지므로 $P$의 모든 원소는 $\mathbf{H}^1_0(\Omega)$의 $0$ 이상인 원소이다. $P$는 볼록집합의 폐포이므로 닫힌 볼록집합이다.

거꾸로 $u \in \mathbf{H}^1_0(\Omega)$이고 $u \ge 0$이라 하자. 그러면 $u = u^+$이다. $\varepsilon > 0$에 대하여 $\lVert J_\Omega\varphi - u \rVert_{\mathbf{H}^1}$이 $1$보다도 $\varepsilon/2$보다도 작은 $\varphi \in C_c^1(\Omega)$와 $2\delta\kappa < \varepsilon/2$인 양수 $\delta$를 잡는다. $\theta_\delta \circ \varphi \in C_c^1(\Omega)$는 $0$ 이상이고
$$
\begin{aligned}
\lVert J_\Omega(\theta_\delta \circ \varphi) \rVert_{\mathbf{H}^1} &\le \lVert J_\Omega\varphi \rVert_{\mathbf{H}^1} \\
&\le \lVert u \rVert_{\mathbf{H}^1} + 1, \\
\lVert J_\Omega(\theta_\delta \circ \varphi) - u^+ \rVert &\le \lVert J_\Omega\varphi - u \rVert + 2\delta\kappa \\
&< \varepsilon
\end{aligned}
$$
이다. 닫힌 볼록집합에서 극한을 얻기의 (1)을 $P$에 쓰면 $u \in P$이다.

**2의 증명.** $\varepsilon > 0$이라 하자. $0 \le v \le z$이므로 $z \ge 0$이고, (3)에 의해 $0 \le \varphi$이고 $\lVert J_\Omega\varphi - z \rVert_{\mathbf{H}^1}$이 $1$보다도 $\varepsilon$보다도 작은 $\varphi \in C_c^1(\Omega)$가 있다. $y = v - J_\Omega\varphi$, $m = \min(v, J_\Omega\varphi) = v - y^+$로 두면 (1)에 의해 $m \in \mathbf{H}^1(\Omega)$이다.

$\varphi$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하고 $V = \Omega - K$로 두자. $\operatorname{res}_Vy = \operatorname{res}_Vv \ge 0$이므로 $\operatorname{res}_V(y^+) = (\operatorname{res}_Vv)^+ = \operatorname{res}_Vv$이고 $\operatorname{res}_Vm = 0$이다. 공간 𝐇¹₀(Ω) 의 (1)의 (ii)에 의해 $m \in \mathbf{H}^1_0(\Omega)$이다. 또 (1)에서
$$
\begin{aligned}
\lVert m \rVert_{\mathbf{H}^1} &\le \lVert v \rVert_{\mathbf{H}^1} + \lVert y \rVert_{\mathbf{H}^1} \\
&\le 2\lVert v \rVert_{\mathbf{H}^1} + \lVert z \rVert_{\mathbf{H}^1} + 1
\end{aligned}
$$
이다. $z - v \ge 0$이므로 $(v - z)^+ = (z - v)^- = 0$이고, $t^+$의 립시츠 상수가 $1$이므로
$$
\begin{aligned}
\lVert m - v \rVert &= \lVert y^+ - (v - z)^+ \rVert \\
&\le \lVert J_\Omega\varphi - z \rVert < \varepsilon
\end{aligned}
$$
이다. 닫힌 볼록집합에서 극한을 얻기의 (1)을 $\mathbf{H}^1_0(\Omega)$에 쓰면 $v \in \mathbf{H}^1_0(\Omega)$이다.
:::

## 예시와 반례

:::example[일차함수를 자르기]
$\Omega = B(0, 1)$이고 $u = J_\Omega x_1$이라 합니다. $u^+$는 $\max(x_1, 0)$이 주는 원소이고 $x_1 = 0$인 초평면에서 꺾입니다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)에 의해 $\mathsf{D}_1u^+$는 $x_1 > 0$의 지시함수가 주는 원소이고 $j \ne 1$이면 $\mathsf{D}_ju^+ = 0$입니다. 대칭에 의해 $\lVert \mathsf{D}u^+ \rVert^2 = \frac12\lVert \mathsf{D}u \rVert^2$이므로 (1)의 부등식은 여기서 등호가 아닙니다.
:::

:::counterexample[도함수를 한 번 더 미분할 수는 없다]
앞의 예에서 $\mathsf{D}_1u^+$는 반쪽 공의 지시함수가 주는 원소이고, 이미 아는 함수의 약한 도함수의 (4)의 (ii)에 의해 첫째 약한 도함수를 갖지 않습니다. 매끄러운 $u$에서 시작해도 $u^+$의 약한 도함수는 다시 미분할 수 없을 수 있습니다.
:::

:::counterexample[끼인 원소가 𝐇¹ 에 들지 않으면]
$\Omega = (-1, 1)$이고 $z$는 $1 - t^2$이, $v$는 $t > 0$에서 $1 - t^2$이고 $t \le 0$에서 $0$인 함수가 주는 원소라 합니다. $0 \le v \le z$이고 $z \in \mathbf{H}^1_0(\Omega)$이지만, $v$를 주는 함수는 $0$에서 뛰므로 $v \notin \mathbf{H}^1(\Omega)$입니다. (2)에서 $v \in \mathbf{H}^1(\Omega)$라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[u 가 𝐇¹(Ω) 에 들고 |u| 가 𝐇¹₀(Ω) 에 들면 u 도 𝐇¹₀(Ω) 에 드는가?]
듭니다. (1)에 의해 $u^+ \in \mathbf{H}^1(\Omega)$이고 $0 \le u^+ \le |u|$이므로 (2)에 의해 $u^+ \in \mathbf{H}^1_0(\Omega)$입니다. $u^-$도 같고 $u = u^+ - u^-$입니다.
:::

:::check[(1)의 증명에서 θ_δ(u) 가 u⁺ 로 𝐇¹ 의 노름으로 수렴한다는 것을 보였는가?]
보이지 않았습니다. $\mathbf{L}^2$에서 수렴하고 $\mathbf{H}^1$의 노름이 유계라는 것만 보였습니다. 닫힌 볼록집합에서 극한을 얻기는 그것만으로 극한이 $\mathbf{H}^1$에 든다는 것과 노름의 부등식을 줍니다.
:::
