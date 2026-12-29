---
title: 단순 닫힌 곡선의 감는 수
title_en: Winding Numbers of Simple Closed Curves
aliases: [단순 닫힌 곡선의 감는 수는 1 이거나 −1, 반시계 방향으로 돈다, 양의 방향의 매개화, 감는 수의 교환 등식, winding number of a Jordan curve, counterclockwise parametrization, positively oriented simple closed curve, exchange identity for winding numbers]
kind: theorem
field: algebraic-topology
msc: ["55M25", "54D05", "30A99"]
level: undergrad
summary: 단순 닫힌 곡선의 매개화의 감는 수는 바깥쪽의 점에서 0 이고, 안쪽의 점에서는 모두 1 이거나 모두 −1 이다. 1 인 매개화를 반시계 방향으로 도는 매개화라 부른다. 증명에는 두 닫힌 연속 경로의 토막이 서로 만나지 않을 때 성립하는 감는 수의 교환 등식을 쓴다.
requires: [winding-number, continuous-path, simple-closed-curve, jordan-curve-theorem, plane-and-complex-plane, continuous-logarithm, complex-exponential-is-onto, properties-of-winding-number, separation-by-a-compact-plane-set, jordan-separation-theorem, arcs-do-not-separate-the-plane, pasting-lemma]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "simple_closed_path_winding_number_inside, Winding_Numbers.thy:2153–2156; simple_closed_path_winding_number_cases, Winding_Numbers.thy:2199–2201; simple_closed_path_wn1–wn3, Winding_Numbers.thy:1594–1601, 1748–1755, 1970–1973; winding_number_zero_in_outside, Winding_Numbers.thy:909–911"
    checked: original
    note: "출처 simple_closed_path_winding_number_inside 는 단순 경로의 inside 의 모든 점에서 감는 수가 1 이거나 모든 점에서 −1 이라고 진술하고, simple_closed_path_winding_number_cases 는 상 밖의 모든 점에서 감는 수가 −1, 0, 1 가운데 하나라고 진술한다. 이 항목의 (1)과 같다. 출처의 증명은 곡선의 일부를 선분으로 바꾼 단순 닫힌 경로에서 먼저 보이고(wn1, wn2) 일반 경우로 옮긴다(wn3). 이 항목은 선분을 쓰지 않고 (3)과 두 단순 호의 여집합 위의 연속 로그를 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, Theorem 4.7.3 과 그 증명 (pp.118–119), Proposition 4.7.4 뒤의 문단 (p.120); 4.1절, Exercise 4.1.6, 4.1.7 (p.96)"
    checked: original
    note: "출처는 조각마다 연속미분가능한 단순 닫힌 경로에 대하여 유계 성분의 점에서 감는 수가 1 이거나 −1 이라고 진술한다. 증명은 곡선을 한 번만 만나는 반직선과 로그의 가지를 쓴다. 이 항목은 연속이기만 한 경우를 다룬다. Proposition 4.7.4 뒤의 문단은 안쪽의 점에서 감는 수가 1 인 경계의 방향을 positively oriented 라 부르며, 이 항목의 (2)와 같은 정의이다. 예시 '원을 두 방향으로 도는 매개화'의 감는 수는 Exercise 4.1.6 과, 4.1.7 의 n = 1, −1 인 경우와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$W$는 [[winding-number|감는 수]], 이은 연속 경로 $\alpha \ast \beta$와 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path]]의 것이다. $\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다.

1. (감는 수는 $1$이거나 $-1$) $\gamma$가 $\mathcal{J}$의 매개화이면 $\varepsilon \in \{1, -1\}$이 있어, 모든 $a \in \operatorname{ins}(\mathcal{J})$에서 $W(\gamma, a) = \varepsilon$이고 모든 $a \in \operatorname{outs}(\mathcal{J})$에서 $W(\gamma, a) = 0$이다. 따라서 $a \in \mathbb{C} - \mathcal{J}$에 대하여 $a \in \operatorname{ins}(\mathcal{J})$인 것은 정확히 $W(\gamma, a) \ne 0$일 때이다.
2. (반시계 방향) $\mathcal{J}$의 매개화 $\gamma$가 모든 $a \in \operatorname{ins}(\mathcal{J})$에서 $W(\gamma, a) = 1$을 만족할 때 "**$\gamma$가 $\mathcal{J}$를 반시계 방향으로 돈다**"고 하고, $\gamma$를 $\mathcal{J}$의 **양의 방향의 매개화**라 한다. $\mathcal{J}$의 매개화 $\gamma$마다 $\gamma$와 $\gamma^-$ 가운데 정확히 하나가 $\mathcal{J}$를 반시계 방향으로 돈다. $x \in \mathcal{J}$이면 $x$에서 시작하고 $\mathcal{J}$를 반시계 방향으로 도는 매개화가 있다. $\mathbb{R}^2$의 단순 닫힌 곡선 $\mathcal{J}_0$에 대해서는, $[0, 1]$에서 $\mathbb{R}^2$로 가는 함수 $\gamma_0$이 $\mathcal{J}_0$을 반시계 방향으로 돈다는 것을 $\varpi \circ \gamma_0$이 $\varpi(\mathcal{J}_0)$을 반시계 방향으로 돈다는 것으로 정한다. 여기서 $\varpi$는 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]이다.
3. (교환 등식) $p, q, a, b \in \mathbb{C}$이고, $\alpha$는 $p$에서 $q$로, $\beta$는 $q$에서 $p$로, $\delta_1$은 $a$에서 $b$로, $\delta_2$는 $b$에서 $a$로 가는 $\mathbb{C}$의 연속 경로라 하자. $\alpha$의 상과 $\delta_1$의 상이 만나지 않고 $\beta$의 상과 $\delta_2$의 상이 만나지 않으면, $\gamma = \alpha \ast \beta$와 $\delta = \delta_1 \ast \delta_2$에 대하여
   $$
   \begin{aligned}
   &W(\gamma, a) - W(\gamma, b) \\
   &\quad = W(\delta, p) - W(\delta, q)
   \end{aligned}
   $$
   이다. 여기서 $a$와 $b$는 $\gamma$의 상에 들지 않고 $p$와 $q$는 $\delta$의 상에 들지 않는다. 네 연속 경로는 단사가 아니어도 되고, $p = q$이거나 $a = b$여도 된다. $\alpha$의 상과 $\delta_2$의 상, $\beta$의 상과 $\delta_1$의 상은 만나도 된다.
:::

:::english
Winding numbers $W$, the concatenation $\alpha \ast \beta$ and the reverse path $\gamma^-$ are as in their entries. $\mathcal{J}$ is a simple closed curve, and its inside $\operatorname{ins}(\mathcal{J})$ and outside $\operatorname{outs}(\mathcal{J})$ are those of the Jordan curve theorem.

1. (The winding number is $1$ or $-1$) If $\gamma$ is a parametrization of $\mathcal{J}$, there is $\varepsilon \in \{1, -1\}$ such that $W(\gamma, a) = \varepsilon$ for all $a \in \operatorname{ins}(\mathcal{J})$ and $W(\gamma, a) = 0$ for all $a \in \operatorname{outs}(\mathcal{J})$. Hence, for $a \in \mathbb{C} - \mathcal{J}$, we have $a \in \operatorname{ins}(\mathcal{J})$ if and only if $W(\gamma, a) \ne 0$.
2. (Counterclockwise) If a parametrization $\gamma$ of $\mathcal{J}$ satisfies $W(\gamma, a) = 1$ for all $a \in \operatorname{ins}(\mathcal{J})$, we say that **$\gamma$ runs counterclockwise around $\mathcal{J}$**, and call $\gamma$ a **positively oriented parametrization** of $\mathcal{J}$. For each parametrization $\gamma$ of $\mathcal{J}$, exactly one of $\gamma$ and $\gamma^-$ runs counterclockwise around $\mathcal{J}$. If $x \in \mathcal{J}$, there is a parametrization that starts at $x$ and runs counterclockwise around $\mathcal{J}$. For a simple closed curve $\mathcal{J}_0$ in $\mathbb{R}^2$, a function $\gamma_0$ from $[0, 1]$ to $\mathbb{R}^2$ is said to run counterclockwise around $\mathcal{J}_0$ if $\varpi \circ \gamma_0$ runs counterclockwise around $\varpi(\mathcal{J}_0)$, where $\varpi$ is the map from $\mathbb{R}^2$ to $\mathbb{C}$.
3. (Exchange identity) Let $p, q, a, b \in \mathbb{C}$, and let $\alpha$, $\beta$, $\delta_1$, $\delta_2$ be paths in $\mathbb{C}$ from $p$ to $q$, from $q$ to $p$, from $a$ to $b$, and from $b$ to $a$, respectively. If the images of $\alpha$ and $\delta_1$ do not meet and the images of $\beta$ and $\delta_2$ do not meet, then for $\gamma = \alpha \ast \beta$ and $\delta = \delta_1 \ast \delta_2$
   $$
   \begin{aligned}
   &W(\gamma, a) - W(\gamma, b) \\
   &\quad = W(\delta, p) - W(\delta, q).
   \end{aligned}
   $$
   Here $a$ and $b$ are not in the image of $\gamma$, and $p$ and $q$ are not in the image of $\delta$. The four paths need not be injective, and $p = q$ or $a = b$ is allowed. The images of $\alpha$ and $\delta_2$ may meet, and so may the images of $\beta$ and $\delta_1$.
:::

## 직관

담장을 따라 한 바퀴 걷는 사람을 담장 안의 나무에서 지켜봅시다. 담장이 구불구불하면 그 사람은 왼쪽으로 갔다 오른쪽으로 돌아오기를 되풀이하지만, 한 바퀴를 마치면 나무에서 본 방향은 꼭 한 바퀴를 돌아 있습니다. 두 바퀴나 세 바퀴를 도는 일은 자기 자신과 만나지 않고는 일어나지 않습니다. 이것이 (1)입니다. 담장 밖의 나무에서 보면 돈 각도의 합은 $0$입니다.

도는 방향을 "왼손 쪽에 안쪽이 있다"고 말하고 싶지만, 연속이기만 한 곡선에는 나아가는 방향이 없어서 왼손 쪽이라는 말이 뜻을 갖지 않습니다. 그래서 (2)는 감는 수의 부호로 정합니다.

(3)은 도는 쪽과 지켜보는 쪽의 역할을 바꾸는 등식입니다. $\alpha$ 위의 점과 $\delta_1$ 위의 점을 잇는 화살표를 생각하면, 한 끝을 움직이든 다른 끝을 움직이든 같은 화살표의 방향이 변합니다. 네 모서리에서의 방향을 비교하면 두 가지로 센 결과가 맞아떨어집니다.

## 증명

:::idea
(3)은 정사각형 $[0, 1] \times [0, 1]$에서 $\alpha(s) - \delta_1(t)$와 $\beta(s) - \delta_2(t)$의 연속 로그를 잡아 네 감는 수를 모두 꼭짓점의 값으로 적는 계산입니다. (1)은 $\mathcal{J}$를 두 단순 호 $A$, $B$로 나누고, $(z - p)/(z - q)$의 $\mathbb{C} - A$ 위의 로그와 $\mathbb{C} - B$ 위의 로그가 안쪽과 바깥쪽에서 각각 상수만큼 다르다는 것을 씁니다. 두 상수의 차 $2\pi i m$의 $m$은 (3)에 의해 안쪽의 감는 수입니다. 한편 로그를 $m$으로 나누어 지수함수를 취하면 $m$제곱해서 $(z - p)/(z - q)$가 되는 연속함수가 $\mathbb{C} - \{p, q\}$ 전체에서 생기고, 작은 원 위의 감는 수를 비교하면 $m$은 $1$의 약수입니다.
:::

:::hint
$\Lambda$가 $\alpha(s) - \delta_1(t)$의 연속 로그일 때 $\Lambda(1, 0) - \Lambda(0, 0)$은 어떤 함수의 로그의 변화입니까? $\Lambda(0, 1) - \Lambda(0, 0)$은 어떻습니까?
:::

:::hint
$H^m = (z - p)/(z - q)$인 연속함수 $H$가 $\mathbb{C} - \{p, q\}$에 있으면, $p$ 둘레의 작은 원 $c$에서 $W(H \circ c, 0)$은 얼마여야 합니까?
:::

:::proof
**이은 연속 경로의 로그.** $\sigma$와 $\tau$가 $\sigma(1) = \tau(0)$, $\tau(1) = \sigma(0)$이고 $0$을 지나지 않는 $\mathbb{C}$의 연속 경로이며, $M$과 $N$이 각각 $\sigma$와 $\tau$의 [[continuous-logarithm|연속 로그]]라 하자. 그러면
$$
\begin{aligned}
2\pi i\,W(\sigma \ast \tau, 0) &= M(1) - M(0) \\
&\quad + N(1) - N(0)
\end{aligned}
$$
이다. 실제로 $\exp(N(0)) = \tau(0) = \sigma(1) = \exp(M(1))$이므로 $N(0) - M(1) = 2\pi i k$인 정수 $k$가 있고([[complex-exponential-is-onto|복소 지수함수의 상과 0 의 원상]]의 (1)), $N - 2\pi i k$는 $\tau$의 연속 로그이며 $0$에서의 값이 $M(1)$이다. 따라서 $M \ast (N - 2\pi i k)$는 $\sigma \ast \tau$의 연속 로그이고, [[winding-number|감는 수]]의 (3)을 쓴다.

**(3).** $a = \delta_1(0)$은 $\alpha$의 상에 들지 않고 $a = \delta_2(1)$은 $\beta$의 상에 들지 않으므로 $a$는 $\gamma$의 상에 들지 않는다. $b = \delta_1(1) = \delta_2(0)$이므로 $b$도 들지 않는다. $p = \alpha(0) = \beta(1)$과 $q = \alpha(1) = \beta(0)$은 $\delta$의 상에 들지 않는다. $(s, t) \in [0, 1] \times [0, 1]$에서의 값이 $\alpha(s) - \delta_1(t)$, $\beta(s) - \delta_2(t)$인 두 함수는 연속이고 가정에 의해 $0$을 값으로 갖지 않는다. [[continuous-logarithm|연속 로그]]의 (6)에 의해 각각 연속 로그 $\Lambda_1$, $\Lambda_2$를 갖는다. $j \in \{1, 2\}$이고 $s, t \in \{0, 1\}$일 때 $\Lambda_j(s, t)$를 $\Lambda_j^{st}$로 줄여 쓴다.

$s$에서의 값이 $\Lambda_1(s, 0)$인 함수는 $\alpha - a$의, $\Lambda_2(s, 1)$인 함수는 $\beta - a$의 연속 로그이고, $\gamma - a = (\alpha - a) \ast (\beta - a)$이다. $b$에 대해서는 $\Lambda_1(s, 1)$과 $\Lambda_2(s, 0)$을 쓴다. 따라서
$$
\begin{aligned}
2\pi i\,W(\gamma, a) &= \Lambda_1^{10} - \Lambda_1^{00} \\
&\quad + \Lambda_2^{11} - \Lambda_2^{01}, \\
2\pi i\,W(\gamma, b) &= \Lambda_1^{11} - \Lambda_1^{01} \\
&\quad + \Lambda_2^{10} - \Lambda_2^{00}
\end{aligned}
$$
이다. [[properties-of-winding-number|감는 수의 성질]]의 (1)에 의해 $W(\delta, p) = W(p - \delta, 0)$이다. $t$에서의 값이 $\Lambda_1(0, t)$인 함수는 $p - \delta_1$의, $\Lambda_2(1, t)$인 함수는 $p - \delta_2$의 연속 로그이다. $q$에 대해서는 $\Lambda_1(1, t)$와 $\Lambda_2(0, t)$를 쓴다. 따라서
$$
\begin{aligned}
2\pi i\,W(\delta, p) &= \Lambda_1^{01} - \Lambda_1^{00} \\
&\quad + \Lambda_2^{11} - \Lambda_2^{10}, \\
2\pi i\,W(\delta, q) &= \Lambda_1^{11} - \Lambda_1^{10} \\
&\quad + \Lambda_2^{01} - \Lambda_2^{00}
\end{aligned}
$$
이다. 앞의 두 식의 차와 뒤의 두 식의 차는 둘 다
$$
\begin{aligned}
&\Lambda_1^{10} + \Lambda_1^{01} - \Lambda_1^{00} - \Lambda_1^{11} \\
&\ + \Lambda_2^{11} + \Lambda_2^{00} - \Lambda_2^{01} - \Lambda_2^{10}
\end{aligned}
$$
이다.

**(1).** 바깥쪽에서 $0$이라는 것은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (6)이고, 같은 (6)에 의해 안쪽에서 $W(\gamma, a)$는 $a$와 무관하다. [[simple-closed-curve|단순 닫힌 곡선]]의 (3)의 (i)에 의해 매개화를 하나 골라 안쪽의 값이 $1$이거나 $-1$임을 보이면 된다.

$\mathcal{J}$의 서로 다른 두 점 $p$, $q$를 잡고 [[simple-closed-curve|단순 닫힌 곡선]]의 (2)에 의해 $\mathcal{J} = A \cup B$, $A \cap B = \{p, q\}$인 단순 호 $A$, $B$를 잡는다. $\alpha$를 $p$에서 $q$로 가는 $A$의 매개화, $\beta$를 $q$에서 $p$로 가는 $B$의 매개화라 하면 $\gamma = \alpha \ast \beta$는 $\mathcal{J}$의 매개화이다. $f(z) = (z - p)/(z - q)$로 둔다. [[jordan-separation-theorem|단순 닫힌 곡선은 평면을 나눈다]]의 (1)에 의해 $f$는 $\mathbb{C} - A$에서 연속 로그 $g_A$를, $\mathbb{C} - B$에서 연속 로그 $g_B$를 갖는다. $\operatorname{ins}(\mathcal{J})$와 $\operatorname{outs}(\mathcal{J})$는 연결이고 두 정의역에 모두 포함되므로, [[continuous-logarithm|연속 로그]]의 (2)에 의해 정수 $k_1$, $k_0$이 있어
$$
\begin{aligned}
g_B - g_A &= 2\pi i k_1 & &(\operatorname{ins}(\mathcal{J})\text{에서}), \\
g_B - g_A &= 2\pi i k_0 & &(\operatorname{outs}(\mathcal{J})\text{에서})
\end{aligned}
$$
이다. $m = k_1 - k_0$으로 둔다.

**안쪽의 감는 수는 $m$이다.** $a \in \operatorname{ins}(\mathcal{J})$, $b \in \operatorname{outs}(\mathcal{J})$라 하자. [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (2)에 의해 $a$에서 $b$로 가고 $A$와 만나지 않는 연속 경로 $\delta_1$과, $b$에서 $a$로 가고 $B$와 만나지 않는 연속 경로 $\delta_2$가 있다. $\delta = \delta_1 \ast \delta_2$로 두면 (3)과 $W(\gamma, b) = 0$에 의해
$$
\begin{aligned}
W(\gamma, a) &= W(\delta, p) - W(\delta, q) \\
&= W(f \circ \delta, 0)
\end{aligned}
$$
이다. 둘째 등호는 [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (1)이다. $f \circ \delta = (f \circ \delta_1) \ast (f \circ \delta_2)$이고 $g_A \circ \delta_1$과 $g_B \circ \delta_2$는 각각 $f \circ \delta_1$과 $f \circ \delta_2$의 연속 로그이므로, 첫 단계의 등식에 의해
$$
\begin{aligned}
2\pi i\,W(f \circ \delta, 0) &= g_A(b) - g_A(a) \\
&\quad + g_B(a) - g_B(b) \\
&= 2\pi i k_1 - 2\pi i k_0
\end{aligned}
$$
이다. 따라서 $W(\gamma, a) = m$이다.

**$m \in \{1, -1\}$이다.** $m = 0$이면 $k_1 = k_0$이고 $\mathbb{C} - \mathcal{J}$ 전체에서 $g_B - 2\pi i k_0 = g_A$이다. $\mathbb{C} - A$와 $\mathbb{C} - B$는 열린집합이고 합집합이 $\mathbb{C} - \{p, q\}$, 교집합이 $\mathbb{C} - \mathcal{J}$이므로, [[pasting-lemma|붙이기 보조정리]]의 (1)과 (2)에 의해 $\mathbb{C} - \{p, q\}$에서 $f$의 연속 로그가 생긴다. 이것은 [[jordan-separation-theorem|단순 닫힌 곡선은 평면을 나눈다]]의 (2)와 어긋난다. 따라서 $m \ne 0$이다.

$\mathbb{C} - A$에서 $H = \exp(g_A/m)$, $\mathbb{C} - B$에서 $H = \exp\bigl((g_B - 2\pi i k_0)/m\bigr)$로 둔다. 두 지수의 차는 $\operatorname{outs}(\mathcal{J})$에서 $0$이고 $\operatorname{ins}(\mathcal{J})$에서 $2\pi i(k_1 - k_0)/m = 2\pi i$이므로 두 식의 값은 $\mathbb{C} - \mathcal{J}$에서 같다. [[pasting-lemma|붙이기 보조정리]]의 (1)과 (2)에 의해 $H$는 $\mathbb{C} - \{p, q\}$에서 연속이고, $0$을 값으로 갖지 않으며, $\exp(2\pi i k_0) = 1$이므로 $H^m = f$이다. $c = p + r\eta_1$, $r = |p - q|/2$로 두면 [[jordan-separation-theorem|단순 닫힌 곡선은 평면을 나눈다]]의 (2)와 [[properties-of-winding-number|감는 수의 성질]]의 (4)에 의해
$$
\begin{aligned}
1 &= W(f \circ c, 0) \\
&= m\,W(H \circ c, 0)
\end{aligned}
$$
이다. $W(H \circ c, 0)$은 정수이므로 $m \in \{1, -1\}$이다.

**(2).** [[simple-closed-curve|단순 닫힌 곡선]]의 (3)의 (ii)에 의해 $\gamma^-$는 $\mathcal{J}$의 매개화이고 안쪽에서의 감는 수는 $\gamma$의 것의 부호를 바꾼 것이다. (1)에 의해 두 값은 $1$과 $-1$ 하나씩이다. 반시계 방향으로 도는 매개화 하나에 그 (3)의 (iii)을 쓰면 $x$에서 시작하는 것을 얻는다.
:::

## 예시와 반례

:::example[원을 두 방향으로 도는 매개화]
$c$가 복소수이고 $r > 0$이면 $\{z : |z - c| = r\}$의 매개화 $c + r\eta_1$은 중심 $c$에서 감는 수가 $1$입니다. $0$이 아니므로 (1)에 의해 $c$는 안쪽에 있고, $c + r\eta_1$은 이 원을 반시계 방향으로 돕니다. $c + r\eta_{-1}$은 거꾸로 가는 매개화입니다.
:::

:::example[교환 등식을 단순이 아닌 연속 경로에 쓰기]
$\alpha$가 $-3$에서 $3$으로, $\beta$가 $3$에서 $-3$으로 가는 선분을 따르는 연속 경로이면 $\gamma = \alpha \ast \beta$의 감는 수는 상 밖의 모든 점에서 $0$입니다. $a = i$, $b = -i$로 두고 $\delta_1$은 $a$에서 $-5$를 거쳐 $b$로, $\delta_2$는 $b$에서 $5$를 거쳐 $a$로 가게 하면 두 가정이 모두 성립합니다. (3)의 왼쪽은 $0$이고, $\delta$는 $-3$과 $3$을 모두 한 번씩 돌므로 오른쪽은 $1 - 1 = 0$입니다.
:::

:::counterexample[$\alpha$와 $\delta_1$이 만날 때]
(3)에서 가정을 빼면 등식이 깨집니다. $\alpha$와 $\beta$를 위의 예와 같이 두고 $a = i$, $b = -i$라 합시다. $\delta_1$은 $a$에서 $0$을 지나 $b$로 가는 선분을, $\delta_2$는 $b$에서 $5$를 거쳐 $a$로 가는 두 선분을 따른다고 하면 $\alpha$와 $\delta_1$이 $0$에서 만납니다. 왼쪽은 $0$이지만 $\delta$는 $3$을 한 번 돌고 $-3$을 돌지 않으므로 오른쪽은 $0 - 1 = -1$입니다.
:::

## 확인 질문

:::check[닫힌 연속 경로 $\gamma$의 감는 수가 상 밖의 어떤 점에서 $2$이면 무엇을 알 수 있는가?]
$\gamma$는 어떤 단순 닫힌 곡선의 매개화도 아닙니다. (1)에 의해 매개화의 감는 수는 $0$, $1$, $-1$뿐이기 때문입니다. $\gamma$의 상이 단순 닫힌 곡선일 수는 있습니다. $\gamma(s) = e(2s)$가 그렇습니다.
:::

:::check[(1)의 증명에서 $\mathcal{J}$가 단순 닫힌 곡선이라는 것은 어디에 쓰이는가?]
$\mathcal{J}$를 두 점에서만 만나는 단순 호 $A$, $B$로 나누는 데에 쓰입니다. 단순 호이므로 여집합 위에 $f$의 로그가 있고, 여집합이 경로연결이라 $\delta_1$과 $\delta_2$를 잡을 수 있습니다. 두 점에서만 만나므로 $(\mathbb{C} - A) \cup (\mathbb{C} - B) = \mathbb{C} - \{p, q\}$이고, 거기서 $p$ 둘레의 작은 원을 쓸 수 있습니다.
:::
