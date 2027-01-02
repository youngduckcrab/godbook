---
title: 아주 작은 씨앗도 퍼진다
title_en: The Hair-Trigger Effect
aliases: [방아쇠 효과, 헤어 트리거 효과, 단안정 방정식의 반드시 퍼짐, hair-trigger effect, hair trigger effect, unconditional spreading]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B40", "35B35"]
level: grad
summary: "단안정형이고 0 에서의 미분계수가 양수이면, 0 이 아닌 처음 값은 아무리 작아도 콤팩트 집합마다 1 로 간다. 따라서 콤팩트 받침의 처음 값은 언제나 가장 느린 진행파의 빠르기로 퍼진다. 처음 값이 작으면 퍼지기 시작하는 때가 늦어질 뿐이고, 늦어지는 시간을 크기의 로그로 어림한다."
requires: [moving-subsolutions-from-the-phase-plane, spreading-speed-of-compactly-supported-data, types-of-scalar-reaction-terms, minimal-speed-of-monostable-waves, comparison-on-space-time-regions, regularity-and-limits-of-reaction-diffusion-solutions, linear-reaction-and-critical-patch-size, heat-kernel-on-rn]
proof: full
sources:
  - ref: berestycki-nadin-spreading-speeds
    loc: "1절 식 (2), (3)과 그 뒤의 문단 (p.2), 2.1절 식 (9) 뒤의 문단 (p.5)"
    checked: original
    note: "출처는 아론슨과 와인버거의 결과로서, 0 가까이에서 f(s)/s^{1+2/N} 의 하극한이 양수이면 콤팩트 받침의 0 이 아닌 처음 값의 해에 대하여 출처의 식 (3)이 성립하는 빠르기 w∗ > 0 이 있다는 것을 증명 없이 적는다. 그러면 해는 콤팩트 집합마다 1 로 간다. p.5 에서는 계수가 자리에 따르는 방정식에 대하여 0 이 아닌 처음 값의 해가 콤팩트 집합마다 1 로 간다는 것을 문헌을 가리키며 적는다. 이 항목은 f′(0) > 0 인 경우만 다룬다. (1)–(3)의 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절 (SD) 뒤의 문단 (p.3)"
    checked: original
    note: "출처는 f′(0) > 0 인 단안정형에서는 처음 값의 크기를 정하는 매개변수가 양수이기만 하면 해가 퍼진다는 것을 문헌을 가리키며 적는다. 출처의 처음 값은 n = 1 이고 제곱적분가능한 것이다. 같은 곳에서 0 가까이의 f 가 u^p 과 같은 크기일 때 p 가 후지타 지수 3 이하이면 역시 언제나 퍼지고, 3 보다 크면 사라짐과 퍼짐을 가르는 문턱이 있을 수 있다고 적는다. 반례 '0에서의 미분계수가 0이면 사라질 수 있다'는 n = 3 에서 같은 현상을 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$는 [[types-of-scalar-reaction-terms|단안정형]]이며 $f'(0) > 0$이라 하자. 연속함수 $u_0 : \mathbb{R}^n \to [0, 1]$이 처음 값인 $\partial_tu = \operatorname{lap} u + f(u)$의 해 $u$는 [[moving-subsolutions-from-the-phase-plane|위상평면에서 만드는 움직이는 아랫해]]의 것이다. $c^*$는 [[minimal-speed-of-monostable-waves|단안정형의 가장 느린 빠르기]]이다.

1. (**반드시 1로 간다**) $u_0$이 상수 $0$이 아니면 $u(\cdot, t)$는 $t \to \infty$일 때 콤팩트 집합마다 고르게 $1$로 간다.
2. (**반드시 퍼진다**) $u_0$이 상수 $0$이 아니면 $0 \le c < c^*$인 모든 $c$에서
   $$
   \inf_{\lVert x \rVert \le ct} u(x, t) \to 1 \quad (t \to \infty)
   $$
   이다. $u_0$의 받침까지 콤팩트이면 $u$의 [[spreading-speed-of-compactly-supported-data|퍼짐의 빠르기]]가 있고 그것은 $c^*$이다. $f$가 KPP형이면 $2\sqrt{f'(0)}$이다.
3. (**작은 씨앗은 늦어질 뿐이다**) $\ell, \eta > 0$이 $\dfrac{n\pi^2}{\ell^2} + \eta < f'(0)$을 만족하고, $\varepsilon_0 \in (0, 1)$은 $0 \le s \le \varepsilon_0$에서 $f(s) \ge \bigl(\frac{n\pi^2}{\ell^2} + \eta\bigr)s$인 수라 하자. 모든 $j$에서 $|x_j| < \ell/2$이면 $e(x) = \prod_{j=1}^n \cos\frac{\pi x_j}{\ell}$, 그 밖에서 $e(x) = 0$이라 하고, $w$를 처음 값이 $\varepsilon_0e$인 해라 하자. $0 < \varepsilon \le \varepsilon_0$, $y \in \mathbb{R}^n$이고 모든 $x$에서 $u_0(x) \ge \varepsilon e(x - y)$이면
   $$
   T_\varepsilon = \frac1\eta\ln\frac{\varepsilon_0}{\varepsilon}
   $$
   으로 두었을 때 모든 $x$와 $t \ge 0$에서
   $$
   u(x, T_\varepsilon + t) \ge w(x - y, t)
   $$
   이다. $w(x, \cdot)$는 모든 $x$에서 단조증가하고 $w(\cdot, t)$는 콤팩트 집합마다 고르게 $1$로 간다.
:::

:::english
Let $n$ be a natural number and let $f$ be monostable with $f'(0) > 0$. The solution $u$ of $\partial_tu = \operatorname{lap} u + f(u)$ with continuous initial value $u_0 : \mathbb{R}^n \to [0, 1]$ is that of the item on moving subsolutions from the phase plane, and $c^*$ is the minimal speed of monostable waves.

1. (**It always goes to 1**) If $u_0$ is not identically $0$, then $u(\cdot, t) \to 1$ uniformly on compact sets as $t \to \infty$.
2. (**It always spreads**) If $u_0$ is not identically $0$, then $\inf_{\lVert x \rVert \le ct} u(x, t) \to 1$ as $t \to \infty$ for every $c$ with $0 \le c < c^*$. If moreover $u_0$ has compact support, then $u$ has a spreading speed and it equals $c^*$. If $f$ is of KPP type it is $2\sqrt{f'(0)}$.
3. (**A small seed is only late**) Let $\ell, \eta > 0$ satisfy $n\pi^2/\ell^2 + \eta < f'(0)$, and let $\varepsilon_0 \in (0, 1)$ be such that $f(s) \ge (n\pi^2/\ell^2 + \eta)s$ for $0 \le s \le \varepsilon_0$. Let $e(x) = \prod_{j=1}^n\cos(\pi x_j/\ell)$ if $|x_j| < \ell/2$ for all $j$ and $e(x) = 0$ otherwise, and let $w$ be the solution with initial value $\varepsilon_0e$. If $0 < \varepsilon \le \varepsilon_0$, $y \in \mathbb{R}^n$ and $u_0(x) \ge \varepsilon e(x - y)$ for all $x$, then with $T_\varepsilon = \frac1\eta\ln\frac{\varepsilon_0}{\varepsilon}$ we have $u(x, T_\varepsilon + t) \ge w(x - y, t)$ for all $x$ and $t \ge 0$. For every $x$ the function $w(x, \cdot)$ is nondecreasing, and $w(\cdot, t) \to 1$ uniformly on compact sets.
:::

## 직관

방아쇠가 아주 가벼운 장치는 살짝 건드리기만 해도 작동합니다. 여기서 $u = 0$은 그런 상태입니다. 아무리 적은 양이라도 한곳에 놓이면 결국 온 공간이 $1$로 바뀝니다.

적은 양일 때 두 일이 겨룹니다. 확산은 봉우리를 낮추고 반응은 값을 키웁니다. 폭 $\ell$인 코사인 조각이 확산으로 낮아지는 비율은 $n\pi^2/\ell^2$이고, 조각이 넓을수록 이 비율은 작습니다. 반응이 키우는 비율은 $0$ 가까이에서 거의 $f'(0)$입니다. 공간에 끝이 없으므로 $\ell$을 충분히 크게 잡을 수 있고, 그러면 반응이 이깁니다. 처음에 좁게 놓인 것도 확산이 금세 온 공간에 조금씩 흩뿌려 주므로, 시각 $1$에는 이미 넓은 조각 하나를 얇게 덮고 있습니다.

값이 커져서 정상 상태 $U$에 가까워졌다고 합시다. $U$ 밑에는 어느 자리에든 작은 씨앗을 놓을 수 있고, 그 씨앗은 그 자리를 중심으로 다시 $U$의 모양까지 자랍니다. 그래서 $U$는 자기 자신을 아무 데로나 옮긴 것보다 작지 않습니다. 그런 함수는 상수뿐이고, 양수인 상수 정상 상태는 $1$뿐입니다.

## 증명

:::idea
씨앗의 크기에 관계없이 같은 해 $w$가 아래에서 받친다. $w$의 극한 $U$ 밑에 옮긴 작은 씨앗을 놓으면 $U(x) \ge U(x - y)$가 모든 $x$, $y$에서 나오므로 $U$는 상수이다.
:::

:::hint
정상 아랫해에서 출발한 해는 시간에 대하여 단조증가합니다.
:::

:::hint
정상해 $U$ 밑에서 출발한 해는 언제나 $U$ 밑에 있습니다. 밑에 놓은 씨앗의 해는 어디까지 올라갑니까?
:::

:::proof
앞 항목의 (가), (나), (다)와 (3)을 쓴다. (3)의 $\ell$, $\eta$, $\varepsilon_0$과 $e$, $w$를 정한다. $n\pi^2/\ell^2 < f'(0)$이게 $\ell$을 크게 잡을 수 있고 그 뒤 $\eta$와 $\varepsilon_0$을 잡을 수 있으므로 이런 수는 있다.

**단조증가.** $\varepsilon_0e$는 정상 아랫해이므로 (다)에 의해 모든 $\tau \ge 0$에서 $w(\cdot, \tau) \ge \varepsilon_0e = w(\cdot, 0)$이다. (나)와 (다)에 의해 $w(x, \tau + t) \ge w(x, t)$이다. 따라서 $t \to \infty$일 때 $w(x, t)$는 어떤 $U(x) \in [0, 1]$로 수렴한다. [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움]]의 (4)에 의해 $U$는 두 번 연속미분가능하고 $\operatorname{lap} U + f(U) = 0$이며, 수렴은 콤팩트 집합마다 고르다.

**(3)의 부등식.** 앞 항목의 (3)의 (ii)에 의해 $u(x, T_\varepsilon) \ge \varepsilon_0e(x - y)$이다. 시각 $T_\varepsilon$에서 다시 시작하면 (나)와 (다)에 의해 $u(x, T_\varepsilon + t) \ge w(x - y, t)$이다.

**$U = 1$이다.** $w(\cdot, 0)$은 $0$보다 큰 값을 가지고 상수 $0$은 해이므로 [[comparison-on-space-time-regions|비교 원리]]의 (6)에 의해 모든 $x$에서 $w(x, 1) > 0$이고, 따라서 $U(x) > 0$이다. $y \in \mathbb{R}^n$이라 하자. $U$는 연속이고 양수이며 $e(\cdot - y)$는 콤팩트 집합 밖에서 $0$이므로, $\varepsilon \in (0, \varepsilon_0]$이 있어 모든 $x$에서 $U(x) \ge \varepsilon e(x - y)$이다. $U$는 $t$에 따르지 않는 해로서 처음 값이 $U$인 해이다. 방금 보인 (3)의 부등식을 이 해에 쓰면 모든 $t \ge 0$에서
$$
U(x) \ge w(x - y, t)
$$
이고, $t \to \infty$로 보내면 $U(x) \ge U(x - y)$이다. $x$와 $y$가 아무 점이므로 $U$는 상수이다. 그러면 $f(U) = 0$이고 $0 < U \le 1$이며 $(0, 1)$에서 $f > 0$이므로 $U = 1$이다. (3)이 증명되었다.

**(1).** $u_0$이 $0$이 아니면 비교 원리의 항목의 (6)에 의해 모든 $x$에서 $u(x, 1) > 0$이다. $u(\cdot, 1)$은 연속이므로 $\varepsilon \in (0, \varepsilon_0]$이 있어 $u(x, 1) \ge \varepsilon e(x)$이다. (3)에 의해 $t \ge 0$에서 $1 \ge u(x, 1 + T_\varepsilon + t) \ge w(x, t)$이고 오른쪽은 콤팩트 집합마다 고르게 $1$로 간다.

**(2).** (1)과 [[spreading-speed-of-compactly-supported-data|퍼짐의 빠르기]]의 (2), (4)이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 백만분의 일의 씨앗]
$n = 1$, $f(s) = s(1 - s)$라 합시다. $\ell = 2\pi$이면 $\pi^2/\ell^2 = \frac14$입니다. $\eta = \frac14$로 두면 $\frac14 + \frac14 < 1$이고, $f(s) \ge \frac12s$인 것은 $s \le \frac12$일 때이므로 $\varepsilon_0 = \frac12$로 둡니다. 씨앗은 $|x| < \pi$에서 $\varepsilon\cos\frac x2$입니다.
$$
T_\varepsilon = 4\ln\frac{1}{2\varepsilon}
$$
이므로 $\varepsilon = 10^{-3}$이면 약 $24.9$, $\varepsilon = 10^{-6}$이면 약 $52.5$입니다. 씨앗을 천 배 줄여도 늦어지는 시간의 어림은 $4\ln 1000 \approx 27.6$만 늘어납니다.

이것은 늦어도 그때까지라는 어림입니다. 수치로 풀면 가운데의 값이 $\frac12$에 이르는 시각은 $\varepsilon = 10^{-3}$에서 약 $8$, $\varepsilon = 10^{-6}$에서 약 $15.5$입니다. 그 뒤의 퍼짐의 빠르기는 어느 쪽이나 $2$입니다.
:::

:::example[처음 값이 작아도 빠르기는 같다]
$f(s) = s(1 - s)(1 + \nu s)$, $\nu > -1$이면 단안정형이고 $f'(0) = 1$입니다. $\nu > 1$이면 KPP형이 아니지만 (1)과 (2)는 그대로 성립합니다. 퍼짐의 빠르기는 $c^*$이고, 그것은 $2$ 이상입니다. 씨앗의 크기, 모양, 차원은 이 수에 들어오지 않습니다.
:::

:::counterexample[0에서의 미분계수가 0이면 사라질 수 있다]
$n = 3$, $f(s) = s^2(1 - s)$라 합시다. 단안정형이지만 $f'(0) = 0$입니다. $H$가 [[heat-kernel-on-rn|열핵]]이고 $0 \le u_0(x) \le 10H(x, 1)$이라 합시다. 오른쪽의 최댓값은 $10(4\pi)^{-3/2} \approx 0.224$입니다. $z(x, t) = g(t)H(x, 1 + t)$로 두고 $g$를
$$
g' = \frac{g^2}{(4\pi(1 + t))^{3/2}}, \quad g(0) = 10
$$
으로 정합시다. $H(x, 1 + t) \le (4\pi(1 + t))^{-3/2}$이므로
$$
\partial_tz - \operatorname{lap} z = g'H \ge g^2H^2 = z^2
$$
이고, $z \ge 0$에서 $z^2$은 $f$보다 작지 않으므로 $z$는 윗해입니다. 방정식을 풀면
$$
\begin{aligned}
\frac{1}{g(t)} &= \frac{1}{10} - \frac{2}{(4\pi)^{3/2}}\Bigl(1 - \frac{1}{\sqrt{1 + t}}\Bigr) \\
&\ge 0.1 - 0.045 = 0.055
\end{aligned}
$$
이므로 $g \le 18.2$이고, $u(x, t) \le 18.2\,(4\pi(1 + t))^{-3/2} \to 0$입니다. 씨앗은 모든 곳에서 고르게 사라집니다. 작은 값에서 반응이 너무 약하면 (1)은 틀립니다.
:::

:::counterexample[끝이 있는 구간]
구간 $(0, 3)$의 양 끝에서 $u = 0$으로 묶고 $f(s) = s(1 - s)$라 합시다. $3 < \pi$이므로 [[linear-reaction-and-critical-patch-size|임계 길이]]의 (3)과 (5)에 의해 $0$ 이상인 모든 해가 고르게 $0$으로 갑니다. 여기서는 $\ell$을 크게 잡을 수 없습니다. (1)은 온 공간에 관한 정리입니다.
:::

## 역사와 맥락

온 공간에서 이 현상을 밝힌 것은 아론슨과 와인버거입니다. 두 사람의 결과에서는 $f'(0) > 0$보다 약하게, $0$ 가까이에서 $f(s)$가 $s^{1 + 2/n}$의 양의 상수배 이상이면 충분합니다. $n = 3$이면 이 지수가 $\frac53$이고, 위의 반례의 지수 $2$는 이보다 큽니다. 이 더 센 정리는 이 사이트에서는 증명하지 않습니다.

## 확인 질문

:::check[증명에서 U(x)가 U(x − y) 이상이라는 것을 모든 y에 대하여 얻었다. 이것만으로 U가 상수인 까닭은 무엇인가?]
두 점 $p$, $p'$에 대하여 $x = p$, $y = p - p'$으로 두면 $U(p) \ge U(p')$입니다. 두 점을 바꾸면 반대 부등식도 나오므로 $U(p) = U(p')$입니다.
:::

:::check[쌍안정형에서는 이 증명의 어느 단계가 처음으로 막히는가?]
쌍안정형은 $f'(0) < 0$이므로 $\frac{n\pi^2}{\ell^2} + \eta < f'(0)$인 양수 $\ell$, $\eta$가 없습니다. 작은 코사인 조각은 자라지 않고 줄어들므로 출발점인 정상 아랫해가 없습니다.
:::
