---
title: 반직선을 건너는 횟수와 감는 수
title_en: Ray Crossings and the Winding Number
aliases: [반직선 건너기, 부호의 변화로 세는 감는 수, 경로의 왼쪽과 오른쪽의 감는 수, 시작점 옮기기와 감는 수, ray crossing, crossing number of a ray, winding number jump]
kind: theorem
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 닫힌 연속 경로가 점 a 에서 나가는 반직선에 유한 번만 들면, 그때마다 한쪽에서 다른 쪽으로 건너갔는지를 +1, −1, 0 으로 세어 더한 수가 a 둘레의 감는 수이다. 경로 위의 점 p 를 한 번 지나는 곳에서는 바로 왼쪽 점의 감는 수가 바로 오른쪽 점의 감는 수보다 정확히 1 크다. 닫힌 연속 경로의 시작점을 옮겨도 감는 수는 같다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, real-valued-function, continuous-function, intermediate-value-theorem, continuity-agrees-with-analysis, derivative, finite-sum-of-reals, sum-over-a-finite-set, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, continuity-of-complex-operations, complex-plane-as-metric-space, derivative-of-complex-valued-function, principal-logarithm, continuous-map, subspace-and-continuity, pasting-lemma, closed-set, closed-interval-is-compact, closed-subset-of-compact, extreme-value-theorem-for-compact-spaces, circle-from-interval, continuous-path, covering-map, fundamental-group-of-circle, winding-number, properties-of-winding-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm and the winding number, 4.1.1 소절의 Exercise 4.1.4 (p.94), 4.1.2 소절 Winding numbers, Exercise 4.1.9 (p.96), 4.7절 Domains with piecewise-C¹ boundary, Theorem 4.7.3 의 증명 (p.119)"
    checked: original
    note: "출처 Exercise 4.1.9 는 조각마다 C¹ 인 닫힌 경로 γ : [a, b] → ℂ − {0} 의 시작점이 음의 실수이고, γ(t) 가 음의 실수인 t 가 양 끝을 넣어 정확히 k 개(k ≥ 2)이며, 그런 t 마다 γ 가 미분가능하고 Im γ′(t) < 0 이면 n(γ; 0) = k − 1 임을 보이라는 문제이고, 힌트는 'Use the principal branch.' 이다. 이 항목의 (1)은 v = −1, a = 0 일 때 이 문제를 연속 경로로 넓힌 꼴이다: 미분 대신 부호의 변화를 쓰고, 두 방향으로 건너는 것과 건너지 않고 돌아오는 것을 함께 센다. 시작점이 반직선 위에 있는 출처의 경우는 (3)으로 시작점을 옮긴 뒤 (1)을 쓰면 나온다. 출처의 힌트대로 주 로그를 쓴다. 출처 Theorem 4.7.3(조각마다 C¹ 인 경로의 조르당 곡선 정리)의 증명(p.119)은 안쪽 점에서 나가는 반직선이 경로와 한 번만 만나게 하고 Exercise 4.1.9 로 감는 수가 1 이나 −1 임을 얻는다. 예시 '정사각형을 두 번 도는 꺾은선'에서 시작점을 옮긴 경로를 a = 0 과 v = 1 로 세는 것은 이 문제의 k = 3 인 경우를 −1 배 한 것과 같은 상황이다. Exercise 4.1.4 는 양 끝에서만 음의 실수가 되고 두 끝값이 −1 인 경로에서 1/z 의 적분이 −2πi, 0, 2πi 가운데 하나임을 주 로그로 보이고 세 경우의 경로를 찾게 하는 문제이다. 이 항목의 (1)에서 반직선에 드는 시각이 하나이고 부호의 변화가 −1, 0, 1 인 세 경우에 대응한다."
  - ref: isabelle-hol-plane-topology
    loc: "Winding_Numbers.thy, lemma winding_number_shiftpath (Winding_Numbers.thy:215–218)"
    checked: original
    note: "이 항목의 (3)과 같은 진술이다. 출처는 닫힌 경로 γ 의 시작점을 a 로 옮긴 경로 shiftpath a γ 의 감는 수가 γ 의 감는 수와 같다고 진술한다. 이 항목은 감는 수를 정한 들어올림을 옮겨 붙여 증명한다."
  - ref: planetmath-plane-topology
    loc: "winding number, 55M25-WindingNumber.tex:59–65"
    checked: original
    note: "출처는 점 z₀ 에서 나가는 서로 다른 세 반직선의 역상인 세 닫힌집합이 z₀ 둘레의 감는 수를 정한다고 증명 없이 적는다. 이 항목의 (1)은 반직선 하나의 역상이 유한집합일 때 그 시각마다의 부호의 변화로 감는 수를 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 연속 경로와 그 상은 [[continuous-path]]의 것이고, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 실변수 복소수값 함수의 미분가능과 미분계수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이고, 유한집합 위의 합 $\sum_{t \in T}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 구간과 $[0, 1]$의 위상은 [[continuous-path]]에서와 같다.

**부호의 변화.** $f : [0, 1] \to \mathbb{R}$가 연속이고 $0 < t_0 < 1$이라 하자. 실수 $\delta > 0$이 있어 $(t_0 - \delta, t_0 + \delta) \subseteq (0, 1)$이고 $0 < |t - t_0| < \delta$인 모든 $t$에서 $f(t) \ne 0$이면, **$t_0$에서 $f$의 부호의 변화가 정해진다**고 한다. 이때 [[intermediate-value-theorem|사잇값 정리]]에 의해 $f$는 $(t_0 - \delta, t_0)$에서 부호가 하나이고 $(t_0, t_0 + \delta)$에서도 부호가 하나이다(아래 증명). $f$의 $t_0$에서의 **부호의 변화** $\operatorname{ch}(f, t_0)$을 앞쪽에서 음수이고 뒤쪽에서 양수이면 $1$, 앞쪽에서 양수이고 뒤쪽에서 음수이면 $-1$, 양쪽에서 부호가 같으면 $0$으로 정한다. 이 수는 $\delta$를 어떻게 잡아도 같다. $f(t_0)$의 값에는 조건을 두지 않는다.

아래에서 $\gamma : [0, 1] \to \mathbb{C}$는 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이다. 다음이 성립한다.

1. (**반직선을 건너는 횟수**) $a$가 $\gamma$의 상에 들지 않는 복소수이고 $v$가 $|v| = 1$인 복소수라 하자. $T$를 어떤 실수 $s \ge 0$에서 $\gamma(t) = a + sv$인 $t \in [0, 1]$ 전체의 집합이라 하고, $T$가 유한집합이며 $T \subseteq (0, 1)$이라 하자($T = \emptyset$이어도 된다). $f(t) = \operatorname{Im}\bigl(\overline{v}\,(\gamma(t) - a)\bigr)$로 $f : [0, 1] \to \mathbb{R}$를 정하면, 모든 $t \in T$에서 $f$의 부호의 변화가 정해지고
   $$
   W(\gamma, a) = \sum_{t \in T} \operatorname{ch}(f, t)
   $$
   이다.
2. (**경로의 양쪽**) $p$가 복소수이고 $u$가 $|u| = 1$인 복소수이며, $\gamma(t) = p$인 $t \in [0, 1]$ 전체의 집합 $T$가 유한집합이고 $T \subseteq (0, 1)$이라 하자. $f(t) = \operatorname{Re}\bigl((\gamma(t) - p)\,\overline{u}\bigr)$로 $f : [0, 1] \to \mathbb{R}$를 정하고, 모든 $t \in T$에서 $f$의 부호의 변화가 정해진다고 하자.
   - (i) 실수 $\rho > 0$이 있어, $0 < s < \rho$인 모든 실수 $s$에서 $p + isu$와 $p - isu$는 $\gamma$의 상에 들지 않고
     $$
     \begin{aligned}
     &W(\gamma, p + isu) \\
     &\quad - W(\gamma, p - isu) \\
     &\qquad = \sum_{t \in T} \operatorname{ch}(f, t)
     \end{aligned}
     $$
     이다.
   - (ii) $t_0 \in T$에서 $\gamma$가 미분가능하고 $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) \ne 0$이면 $t_0$에서 $f$의 부호의 변화는 저절로 정해지고, $\operatorname{ch}(f, t_0)$은 $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) > 0$이면 $1$, $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) < 0$이면 $-1$이다.
   - (iii) (한 번 지나는 점) $T = \{t_0\}$이고 $\gamma$가 $t_0$에서 미분가능하며 $\gamma'(t_0) \ne 0$이라 하자. $u = \gamma'(t_0) / |\gamma'(t_0)|$로 두면 위의 가정이 성립하고, (i)의 $\rho$에 대하여 $0 < s < \rho$인 모든 실수 $s$에서
     $$
     \begin{aligned}
     &W(\gamma, p + isu) \\
     &\quad = W(\gamma, p - isu) + 1
     \end{aligned}
     $$
     이다.
3. (**시작점 옮기기**) $0 \le c \le 1$인 실수 $c$에 대하여 $c + t \le 1$이면 $\gamma_c(t) = \gamma(c + t)$, $c + t \ge 1$이면 $\gamma_c(t) = \gamma(c + t - 1)$로 $\gamma_c : [0, 1] \to \mathbb{C}$를 정한다($c + t = 1$이면 두 값은 $\gamma(1) = \gamma(0)$으로 같다). $\gamma_c$는 $\gamma_c(0) = \gamma_c(1) = \gamma(c)$인 $\mathbb{C}$의 연속 경로이고 상은 $\gamma$의 상과 같으며, 그 상에 들지 않는 모든 복소수 $a$에서 $W(\gamma_c, a) = W(\gamma, a)$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the conjugate $\overline{z}$ and the modulus as in their entries. Paths and their images are as in the entry on continuous paths, and the winding number $W(\gamma, a)$ as in the entry on the winding number. Differentiability and derivatives of complex-valued functions of a real variable are as in the entry on them, and the sum $\sum_{t \in T}$ over a finite set as in the entry on sums over a finite set. Intervals and the topology of $[0, 1]$ are as in the entry on continuous paths.

**Sign change.** Let $f : [0, 1] \to \mathbb{R}$ be continuous and $0 < t_0 < 1$. If there is a real $\delta > 0$ with $(t_0 - \delta, t_0 + \delta) \subseteq (0, 1)$ and $f(t) \ne 0$ for all $t$ with $0 < |t - t_0| < \delta$, we say that **the sign change of $f$ at $t_0$ is defined**. By the intermediate value theorem $f$ then has a single sign on $(t_0 - \delta, t_0)$ and a single sign on $(t_0, t_0 + \delta)$ (see the proof). The **sign change** $\operatorname{ch}(f, t_0)$ of $f$ at $t_0$ is defined to be $1$ if $f$ is negative before and positive after, $-1$ if it is positive before and negative after, and $0$ if the signs on the two sides agree. This number does not depend on the choice of $\delta$. No condition is put on the value $f(t_0)$.

Below, $\gamma : [0, 1] \to \mathbb{C}$ is a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$. Then the following hold.

1. (**Counting ray crossings**) Let $a$ be a complex number not in the image of $\gamma$ and $v$ a complex number with $|v| = 1$. Let $T$ be the set of all $t \in [0, 1]$ such that $\gamma(t) = a + sv$ for some real $s \ge 0$, and suppose that $T$ is a finite set and $T \subseteq (0, 1)$ ($T = \emptyset$ is allowed). Define $f : [0, 1] \to \mathbb{R}$ by $f(t) = \operatorname{Im}\bigl(\overline{v}\,(\gamma(t) - a)\bigr)$. Then the sign change of $f$ is defined at every $t \in T$ and
   $$
   W(\gamma, a) = \sum_{t \in T} \operatorname{ch}(f, t).
   $$
2. (**The two sides of a path**) Let $p$ be a complex number and $u$ a complex number with $|u| = 1$, and suppose that the set $T$ of all $t \in [0, 1]$ with $\gamma(t) = p$ is a finite set and $T \subseteq (0, 1)$. Define $f : [0, 1] \to \mathbb{R}$ by $f(t) = \operatorname{Re}\bigl((\gamma(t) - p)\,\overline{u}\bigr)$ and suppose that the sign change of $f$ is defined at every $t \in T$.
   - (i) There is a real $\rho > 0$ such that for every real $s$ with $0 < s < \rho$ the points $p + isu$ and $p - isu$ are not in the image of $\gamma$ and
     $$
     \begin{aligned}
     &W(\gamma, p + isu) \\
     &\quad - W(\gamma, p - isu) \\
     &\qquad = \sum_{t \in T} \operatorname{ch}(f, t).
     \end{aligned}
     $$
   - (ii) If $\gamma$ is differentiable at $t_0 \in T$ and $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) \ne 0$, then the sign change of $f$ at $t_0$ is automatically defined, and $\operatorname{ch}(f, t_0)$ is $1$ if $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) > 0$ and $-1$ if $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) < 0$.
   - (iii) (A point passed once) Suppose that $T = \{t_0\}$, that $\gamma$ is differentiable at $t_0$ and that $\gamma'(t_0) \ne 0$. With $u = \gamma'(t_0) / |\gamma'(t_0)|$ the hypothesis above holds, and with $\rho$ as in (i), for every real $s$ with $0 < s < \rho$,
     $$
     \begin{aligned}
     &W(\gamma, p + isu) \\
     &\quad = W(\gamma, p - isu) + 1.
     \end{aligned}
     $$
3. (**Moving the starting point**) For a real $c$ with $0 \le c \le 1$ define $\gamma_c : [0, 1] \to \mathbb{C}$ by $\gamma_c(t) = \gamma(c + t)$ if $c + t \le 1$ and $\gamma_c(t) = \gamma(c + t - 1)$ if $c + t \ge 1$ (if $c + t = 1$ the two values agree, both being $\gamma(1) = \gamma(0)$). Then $\gamma_c$ is a path in $\mathbb{C}$ with $\gamma_c(0) = \gamma_c(1) = \gamma(c)$, its image is that of $\gamma$, and $W(\gamma_c, a) = W(\gamma, a)$ for every complex number $a$ not in that image.
:::

## 직관

감는 수를 정의대로 구하려면 경로를 처음부터 끝까지 따라가며 각을 이어 재야 합니다. (1)은 그 일을 한 방향에서만 지켜보는 것으로 바꿉니다. 점 $a$에 서서 $v$ 방향으로 눈금 하나를 세워 두고, 경로가 그 눈금을 지날 때마다 어느 쪽에서 어느 쪽으로 지났는지 적습니다. $v = 1$이면 양의 실수 방향의 반직선이고, 아래에서 위로 지나면 $+1$, 위에서 아래로 지나면 $-1$, 닿았다가 온 쪽으로 돌아가면 $0$입니다. 시곗바늘이 $12$를 몇 번 지났는지만 세면 몇 바퀴를 돌았는지 아는 것과 같습니다.

(2)는 경로를 건너면 감는 수가 얼마나 달라지는지를 말합니다. $u$ 방향으로 나아가는 사람에게 $iu$ 방향은 $u$를 $\exp(i\pi/2) = i$배 하여 직각으로 돌린 방향입니다. 이 방향의 점 $p + isu$에서의 감는 수가 반대 방향의 점 $p - isu$에서의 감는 수보다 정확히 $1$ 큽니다. 경로가 $p$를 여러 번 지나면 지날 때마다의 몫을 더합니다. 같은 방향으로 두 번 지나면 $2$이고, 갔다가 되돌아오면 $1$과 $-1$이 지워져 $0$입니다.

(1)의 증명은 주 로그 하나로 합니다. 반직선이 $0$과 음의 실수로 옮겨 가도록 경로를 돌려 놓으면, 경로가 반직선을 벗어나 있는 동안에는 주 로그가 연속입니다. 반직선을 건널 때마다 주 로그의 허수부는 $\pi$에서 $-\pi$로, 또는 그 반대로 건너뜁니다. 건너뛴 만큼을 메워 연속인 로그를 만들면, 메운 값의 합이 감는 수가 됩니다. $T$가 유한집합이라는 가정은 메우는 일을 유한 번에 끝내는 데 쓰입니다. $T \subseteq (0, 1)$이라는 가정은 시각마다 앞쪽과 뒤쪽이 모두 있게 합니다. 시작점이 반직선 위에 있을 때에는 (3)으로 시작점을 옮긴 뒤 셉니다.

(2)의 증명은 (1)을 몫 $(\gamma - p - isu)/(\gamma - p + isu)$에 쓰는 것입니다. 이 몫의 $0$ 둘레의 감는 수가 두 감는 수의 차이고, 몫이 $0$ 이하인 실수가 되는 것은 $\gamma$가 $p + isu$와 $p - isu$를 잇는 선분을 지날 때입니다. $s$가 작으면 그런 시각은 $\gamma$가 $p$에 있는 때뿐입니다.

## 증명

:::idea
(1) $g = -\overline{v}(\gamma - a)$로 옮기면 반직선 위에 있는 것은 $g$가 음의 실수인 것이다. 그런 시각을 뺀 구간마다 $\operatorname{Log} g$에 $2\pi i$의 정수배를 더해 $[0, 1]$ 전체의 연속 로그를 만든다. 반직선 위의 시각 근처에서는 $-g$의 실수부가 양수이므로 $\operatorname{Log}(-g)$가 연속이고, 그것과 견주어 더할 정수를 정한다. (2) $q = (\gamma - p - isu)/(\gamma - p + isu)$에 (1)을 쓴다. (3) $\gamma$를 원으로 옮긴 연속 경로의 들어올림을 옮겨 붙인다.
:::

:::hint
$\operatorname{Re} z > 0$이고 $\operatorname{Im} z \ne 0$일 때 $\operatorname{Log}(-z)$와 $\operatorname{Log} z$의 차는 얼마일까? $\operatorname{Im} z$의 부호에 따라 나눠 보라.
:::

:::hint
$z = x + iy$일 때 $(z - is)/(z + is)$의 분자와 분모에 $\overline{z + is}$를 곱해 보라. 허수부의 부호는 무엇으로 정해지는가?
:::

:::proof
아래에서 "주 로그 (4)"는 [[principal-logarithm|주 로그]]의 번호, "성질 (1)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이다. $\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이다. 실함수의 연속과 위상공간 사이의 연속이 같은 뜻이라는 것은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]에 의한다.

**부호의 변화가 잘 정해진다.** $J$가 $(t_0 - \delta, t_0)$이거나 $(t_0, t_0 + \delta)$이고, $f(s) < 0 < f(t)$인 $s, t \in J$가 있다고 하자. [[intermediate-value-theorem|사잇값 정리]]의 (1)을 두 끝이 $s$와 $t$인 닫힌구간에 쓰면 $s$와 $t$ 사이에 $f$의 값이 $0$인 점이 있는데, 그 점은 $J$에 들므로 $f$가 $J$에서 $0$이 아니라는 것과 어긋난다. 따라서 $f$는 $J$에서 부호가 하나이다. $\delta$를 더 작은 양수로 바꾸어도 부호는 바뀌지 않으므로, 두 $\delta$ 가운데 작은 쪽과 견주면 $\operatorname{ch}(f, t_0)$은 $\delta$에 따라 달라지지 않는다.

**부호를 바꾼 수의 주 로그.** $\operatorname{Re} z > 0$이고 $\operatorname{Im} z \ne 0$인 복소수 $z$에 대하여, $\operatorname{Im} z > 0$이면 $\varepsilon = 1$, $\operatorname{Im} z < 0$이면 $\varepsilon = -1$로 두면
$$
\operatorname{Log}(-z) = \operatorname{Log} z - \varepsilon \pi i
$$
임을 보인다. 주 로그 (1)의 (i)에 의해 $z \in \Omega$이고, $\operatorname{Im}(-z) \ne 0$이므로 $-z \in \Omega$이다. $\theta = \operatorname{Im} \operatorname{Log} z$라 하자. 주 로그 (8)에 의해 $-\pi/2 < \theta < \pi/2$이고, 주 로그 (3)과 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해 $\operatorname{Im} z = \exp(\operatorname{Re}\operatorname{Log} z)\sin\theta$이며 $\exp(\operatorname{Re}\operatorname{Log} z) > 0$이다. [[definition-of-pi|원주율]]의 (3)의 (i)과 $\sin 0 = 0$에 의해 $\sin\theta$의 부호는 $\theta$의 부호와 같으므로 $\varepsilon\theta > 0$이다. 따라서 $w = \operatorname{Log} z - \varepsilon\pi i$의 허수부 $\theta - \varepsilon\pi$는 $\varepsilon = 1$이면 $-\pi$와 $-\pi/2$ 사이에, $\varepsilon = -1$이면 $\pi/2$와 $\pi$ 사이에 있다. 또 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)에 의해 $\exp(\pi i) = \exp(-\pi i) = -1$이므로 $\exp(w) = -z$이다. 주 로그 (4)에 의해 $\operatorname{Log}(-z) = w$이다.

**(1).** $t \in [0, 1]$에서 $g(t) = -\overline{v}\,(\gamma(t) - a)$로 두자. $g$는 $g(0) = g(1)$인 $\mathbb{C}$의 연속 경로이고, $a$가 $\gamma$의 상에 들지 않으므로 $g$의 값은 모두 $0$이 아니다. 성질 (1)을 $c = -\overline{v}$, $b = \overline{v}a$로 쓰면 $W(g, 0) = W(\gamma, a)$이다. 또 $f = -\operatorname{Im} g$이다. $\overline{v}v = |v|^2 = 1$이므로, $\gamma(t) = a + sv$인 실수 $s \ge 0$이 있는 것은 정확히 $-g(t)$가 $0$ 이상인 실수일 때, 곧 정확히 $g(t) \notin \Omega$일 때이다. 따라서
$$
T = \{t \in [0, 1] : g(t) \notin \Omega\}
$$
이고, $t \in T$이면 $-g(t)$는 양의 실수이다.

$T$의 원소를 작은 것부터 $t_1 < \dots < t_n$이라 하고($n = 0$일 수 있다) $t_0 = 0$, $t_{n+1} = 1$로 둔다. $1 \le j \le n$인 $j$마다 $\operatorname{Re}(-g(t_j)) > 0$이고 $g$는 연속이며 $T$는 유한집합이므로, 실수 $\delta > 0$을 잡아 모든 $j$에서 $I_j = (t_j - \delta, t_j + \delta)$가 $(0, 1)$의 부분집합이고 $t_j$ 말고는 $T$의 원소를 갖지 않으며 $I_j$의 모든 $t$에서 $\operatorname{Re}(-g(t)) > 0$이게 할 수 있다. $t \in I_j - \{t_j\}$이면 $g(t) \in \Omega$이고 $\operatorname{Re} g(t) < 0$이므로 주 로그 (1)의 (i)에 의해 $\operatorname{Im} g(t) \ne 0$, 곧 $f(t) \ne 0$이다. 따라서 $t_j$에서 $f$의 부호의 변화가 정해진다. $I_j$에서 $f$의 앞쪽 부호를 $\sigma_j$, 뒤쪽 부호를 $\sigma_j'$이라 하면($\sigma_j, \sigma_j' \in \{1, -1\}$)
$$
2\operatorname{ch}(f, t_j) = \sigma_j' - \sigma_j
$$
이다. 네 경우 $(\sigma_j, \sigma_j') = (-1, 1), (1, -1), (1, 1), (-1, -1)$에서 양변은 차례로 $2, -2, 0, 0$이다. 이것을 $t_j$에서의 부호의 식이라 하자.

$m_0 = 0$으로 두고 $1 \le j \le n$에서 $m_j = \sum_{l=1}^{j} \operatorname{ch}(f, t_l)$로 둔다. 함수 $L : [0, 1] \to \mathbb{C}$를 다음과 같이 정한다. $t \notin T$이면 $t_j < t < t_{j+1}$이거나, $j = 0$이고 $t = 0$이거나, $j = n$이고 $t = 1$인 $j \in \{0, \dots, n\}$이 정확히 하나 있고, 이 $j$로
$$
L(t) = \operatorname{Log} g(t) + 2\pi i\, m_j
$$
로 둔다. $1 \le j \le n$이면
$$
\begin{aligned}
L(t_j) &= \operatorname{Log}(-g(t_j)) - \sigma_j \pi i \\
&\quad + 2\pi i\, m_{j-1}
\end{aligned}
$$
로 둔다.

$L$은 연속이다. $t \notin T$이면 $T$가 유한집합이므로 $[0, 1]$에서 열린 구간 가운데 $t$를 품고 $T$와 만나지 않는 것이 있고, 그 위에서 $L$은 $\operatorname{Log} \circ g$에 상수 하나를 더한 것이다. 주 로그 (2)와 연산 (3)에 의해 $L$은 $t$에서 연속이다([[subspace-and-continuity]]의 (4)). 이제 $I_j$ 위의 $L$을 보자. $t \in I_j - \{t_j\}$이면 $z = -g(t)$는 $\operatorname{Re} z > 0$이고 $\operatorname{Im} z = f(t) \ne 0$이므로, 앞에서 보인 부호를 바꾼 수의 주 로그의 식에 의해 $\operatorname{Log} g(t)$는 $t < t_j$이면 $\operatorname{Log}(-g(t)) - \sigma_j\pi i$이고 $t > t_j$이면 $\operatorname{Log}(-g(t)) - \sigma_j'\pi i$이다. $t_j$에서의 부호의 식에 의해
$$
\begin{aligned}
&-\sigma_j' + 2m_j \\
&\quad = -\sigma_j - 2\operatorname{ch}(f, t_j) + 2m_j \\
&\quad = -\sigma_j + 2m_{j-1}
\end{aligned}
$$
이므로, $I_j$의 모든 $t$에서($t = t_j$에서는 정의에 의해)
$$
\begin{aligned}
L(t) &= \operatorname{Log}(-g(t)) \\
&\quad + (2m_{j-1} - \sigma_j)\,\pi i
\end{aligned}
$$
이다. $I_j$에서 $\operatorname{Re}(-g) > 0$이므로 $-g$의 값은 $\Omega$에 들고, 따라서 $L$은 $I_j$에서 연속이다.

또 모든 $t$에서 $\exp(L(t)) = g(t)$이다. $t \notin T$이면 $\exp(2\pi i\, m_j) = 1$이므로 그렇고, $t = t_j$이면 $2m_{j-1} - \sigma_j$가 홀수이므로 $\exp(L(t_j)) = -g(t_j) \cdot (-1) = g(t_j)$이다. [[winding-number|감는 수]]의 (3)을 경로 $g$와 점 $0$에 쓰면 $L(1) - L(0) = 2\pi i\, W(g, 0)$이다. $0, 1 \notin T$이고 $g(0) = g(1)$이므로
$$
\begin{aligned}
L(1) - L(0) &= \operatorname{Log} g(1) + 2\pi i\, m_n \\
&\quad - \operatorname{Log} g(0) \\
&= 2\pi i\, m_n
\end{aligned}
$$
이다. 따라서 $W(\gamma, a) = W(g, 0) = m_n$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 정의에 의해 $m_n = \sum_{t \in T} \operatorname{ch}(f, t)$이다.

**(2)의 (i).** $z(t) = (\gamma(t) - p)\,\overline{u}$로 두고 $x(t) = \operatorname{Re} z(t) = f(t)$라 하자. $z$는 연속이고 $z(0) = z(1)$이며, $u\overline{u} = 1$이므로 $\gamma(t) - p = u\,z(t)$이다. $z(t) = 0$인 것은 정확히 $t \in T$일 때이다. $T$가 유한집합이므로 실수 $\delta > 0$을 잡아 모든 $t_0 \in T$에서 $(t_0 - \delta, t_0 + \delta) \subseteq (0, 1)$이고 $0 < |t - t_0| < \delta$이면 $f(t) \ne 0$이게 한다($T = \emptyset$이면 아무 양수). $[0, 1]$에서 이 열린구간들을 뺀 집합 $A$는 $0$을 원소로 갖고, [[closed-interval-is-compact|닫힌구간의 콤팩트성]]과 [[closed-subset-of-compact]]에 의해 콤팩트이다. $A$에서 $|z|$는 연속이고 $0$이 되지 않으므로, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]에 의해 $A$에서 최솟값 $\rho > 0$을 갖는다.

$0 < s < \rho$라 하자. 먼저 $x(t) = 0$이고 $|z(t)| \le s$인 $t$는 정확히 $T$의 원소임을 보인다. $t \in T$이면 $z(t) = 0$이다. 거꾸로 $x(t) = 0$이고 $|z(t)| \le s < \rho$이면 $t \notin A$이므로 어떤 $t_0 \in T$에서 $|t - t_0| < \delta$이고, $f(t) = 0$이므로 $t = t_0$이다.

$\gamma(t) = p + isu$이거나 $\gamma(t) = p - isu$이면 $z(t) = is$이거나 $z(t) = -is$이어서 $x(t) = 0$, $|z(t)| = s$이다. 방금 보인 것에 의해 $t \in T$인데, 그러면 $z(t) = 0$이 되어 $s > 0$과 어긋난다. 따라서 $p + isu$와 $p - isu$는 $\gamma$의 상에 들지 않는다. 또 $z(t) - is$와 $z(t) + is$는 모든 $t$에서 $0$이 아니다. 성질 (1)을 $c = \overline{u}$로 쓰면 $z - is = \overline{u}\,(\gamma - (p + isu))$, $z + is = \overline{u}\,(\gamma - (p - isu))$이므로
$$
\begin{aligned}
W(z - is, 0) &= W(\gamma, p + isu), \\
W(z + is, 0) &= W(\gamma, p - isu)
\end{aligned}
$$
이다. $q(t) = (z(t) - is)/(z(t) + is)$로 두면 성질 (4)에 의해
$$
\begin{aligned}
W(q, 0) &= W(\gamma, p + isu) \\
&\quad - W(\gamma, p - isu)
\end{aligned}
$$
이다. 분자와 분모에 $\overline{z(t) + is} = \overline{z(t)} - is$를 곱하면($t$를 생략한다)
$$
\begin{aligned}
q &= \frac{(z - is)(\overline{z} - is)}{|z + is|^2} \\
&= \frac{|z|^2 - s^2 - 2sx\,i}{|z + is|^2}
\end{aligned}
$$
이다. 따라서 $q(t)$가 $0$ 이하인 실수인 것은 정확히 $x(t) = 0$이고 $|z(t)| \le s$일 때이고, 앞에서 보인 것에 의해 정확히 $t \in T$일 때이다. 이제 (1)을 경로 $q$, 점 $0$, $v = -1$에 쓴다. (1)의 집합은 $T$이고, (1)의 함수는
$$
-\operatorname{Im} q(t) = \frac{2s\,x(t)}{|z(t) + is|^2}
$$
이다. 이 값의 부호는 $x(t) = f(t)$의 부호와 같으므로 $T$의 각 점에서 두 함수의 부호의 변화는 같다. 그러므로 $W(q, 0) = \sum_{t \in T} \operatorname{ch}(f, t)$이다.

**(2)의 (ii).** $k = \operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr)$라 하자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)와 정의에 의해 $f$는 $t_0$에서 미분가능하고 $f'(t_0) = k$이며, $f(t_0) = 0$이다. [[derivative]]의 정의에 의해, 실수 $\delta > 0$이 있어 $(t_0 - \delta, t_0 + \delta) \subseteq (0, 1)$이고 $0 < |t - t_0| < \delta$이면
$$
\left| \frac{f(t)}{t - t_0} - k \right| < |k|
$$
이다. 그러면 $f(t)/(t - t_0)$은 $0$이 아니고 $k$와 부호가 같다. $k > 0$이면 $f$는 $t_0$의 앞쪽에서 음수, 뒤쪽에서 양수이므로 부호의 변화는 $1$이고, $k < 0$이면 $-1$이다.

**(2)의 (iii).** $\operatorname{Re}\bigl(\gamma'(t_0)\,\overline{u}\bigr) = |\gamma'(t_0)|^2 / |\gamma'(t_0)| = |\gamma'(t_0)| > 0$이므로 (ii)에 의해 (2)의 가정이 성립하고 $\operatorname{ch}(f, t_0) = 1$이다. (i)에서 두 감는 수의 차는 $1$이다.

**(3).** $\gamma_c$는 $[0, 1]$의 닫힌집합 $\{t : c + t \le 1\}$과 $\{t : c + t \ge 1\}$에서 각각 연속이므로 [[pasting-lemma]]의 (3)에 의해 연속이다. $\gamma_c(0) = \gamma(c)$이고($c = 1$이면 $\gamma(0) = \gamma(1)$) $\gamma_c(1) = \gamma(c)$이다. $t$가 $[0, 1 - c]$를 움직이면 $c + t$는 $[c, 1]$을, $t$가 $[1 - c, 1]$을 움직이면 $c + t - 1$은 $[0, c]$를 모두 지나므로 상은 $\gamma$의 상과 같다.

$a$가 이 상에 들지 않는다고 하자. [[winding-number|감는 수]]의 $u_{\gamma,a}$와, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수 $e$를 통한 그 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$를 하나 잡고 $w = W(\gamma, a) = \tilde u(1) - \tilde u(0)$이라 하자. $c + t \le 1$이면 $\tilde u_c(t) = \tilde u(c + t)$, $c + t \ge 1$이면 $\tilde u_c(t) = \tilde u(c + t - 1) + w$로 정한다. $c + t = 1$이면 두 값은 $\tilde u(1) = \tilde u(0) + w$로 같으므로 $\tilde u_c$는 잘 정해지고, 다시 [[pasting-lemma]]의 (3)에 의해 연속이다. $w$는 정수이므로 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $e(\tilde u_c(t))$는 두 경우 모두 $u_{\gamma,a}$의 $c + t$나 $c + t - 1$에서의 값, 곧 $u_{\gamma_c,a}(t)$이다. 그러므로 $\tilde u_c$는 $u_{\gamma_c,a}$의 들어올림이고
$$
\begin{aligned}
W(\gamma_c, a) &= \tilde u_c(1) - \tilde u_c(0) \\
&= \tilde u(c) + w - \tilde u(c) = w
\end{aligned}
$$
이다($c = 1$이면 $\tilde u_c(1) = \tilde u(1) + w$, $\tilde u_c(0) = \tilde u(1)$이다. $c = 0$이면 $\tilde u_c(1) = \tilde u(1)$, $\tilde u_c(0) = \tilde u(0)$이다).
:::

## 예시와 반례

:::example[두 번 도는 나선 꺾은선]
점 $1 - i$, $1 + i$, $-1 + i$, $-1 - 2i$, $2 - 2i$, $2 + 2i$, $-2 + 2i$, $-2 - i$, $1 - i$를 차례로 선분으로 잇고, 여덟 선분을 각각 길이 $\frac18$인 시간에 일정한 빠르기로 지나는 닫힌 연속 경로를 $\gamma$라 합시다.

$a = 0$, $v = 1$로 둡시다. $\gamma$가 $0$ 이상인 실수가 되는 것은 첫째 선분의 가운데 점 $1$과 다섯째 선분의 가운데 점 $2$에서뿐이고, 그 시각은 $\frac{1}{16}$과 $\frac{9}{16}$입니다. $f = \operatorname{Im} \gamma$는 두 시각에 모두 음수에서 양수로 바뀝니다. 그래서 (1)에 의해 $W(\gamma, 0) = 1 + 1 = 2$입니다. 다른 방향으로 세어도 같습니다. $v = -1$이면 반직선을 지나는 것은 셋째 선분의 점 $-1$과 일곱째 선분의 점 $-2$에서이고, $f = -\operatorname{Im} \gamma$는 두 번 모두 음수에서 양수로 바뀝니다.

$a = \frac32$이고 $v = 1$이면 점 $2$를 지날 때만 세므로 $W(\gamma, \frac32) = 1$이고, $a = 3$이면 셀 것이 없어 $W(\gamma, 3) = 0$입니다.

점 $1$은 $\gamma$가 한 번 지나는 점이고, 그때 $\gamma' = 16i$이므로 $u = i$입니다. $p + isu = 1 - s$, $p - isu = 1 + s$이므로, (2)의 (iii)은 $s$가 작은 양수일 때 $1 - s$에서의 감는 수가 $1 + s$에서의 감는 수보다 $1$ 크다고 말합니다. 위에서 구한 $2$와 $1$이 그 두 값입니다.
:::

:::example[건너지 않고 돌아오는 꼭짓점]
꼭짓점이 $2i$, $-2$, $-3 + i$인 삼각형의 둘레를 이 차례로 한 바퀴 도는 닫힌 연속 경로를 $\gamma$라 하고, 세 변을 각각 길이 $\frac13$인 시간에 일정한 빠르기로 지난다고 합시다. $a = 0$, $v = -1$로 두면 반직선은 $0$ 이하인 실수 전체이고, $\gamma$가 여기 드는 것은 꼭짓점 $-2$에 있는 시각 $\frac13$뿐입니다. $\gamma$는 이 시각의 앞뒤에서 모두 허수부가 양수이므로 $f = -\operatorname{Im} \gamma$는 앞뒤에서 모두 음수이고 부호의 변화는 $0$입니다. 따라서 $W(\gamma, 0) = 0$입니다. 반직선에 닿은 횟수가 아니라 건넌 횟수를 세는 것입니다.
:::

:::example[정사각형을 두 번 도는 꺾은선]
$1 - i$, $1 + i$, $-1 + i$, $-1 - i$를 꼭짓점으로 하는 정사각형을 $1 - i$에서 시작해 이 차례로 두 바퀴 도는 닫힌 연속 경로를 $\gamma$라 하고, 여덟 선분을 각각 길이 $\frac18$인 시간에 일정한 빠르기로 지난다고 합시다. $p = 1$이면 $T = \{\frac{1}{16}, \frac{9}{16}\}$이고, $u = i$일 때 $f = \operatorname{Im} \gamma$는 두 시각에 모두 음수에서 양수로 바뀝니다. (2)의 (i)에 의해 $s$가 작은 양수이면
$$
W(\gamma, 1 - s) - W(\gamma, 1 + s) = 2
$$
입니다. 실제로 $W(\gamma, 1 - s) = 2$이고 $W(\gamma, 1 + s) = 0$입니다. 앞의 값은 (1)을 $a = 1 - s$, $v = 1$에 써서, 뒤의 값은 $T = \emptyset$인 (1)을 $a = 1 + s$, $v = 1$에 써서 얻습니다.
:::

:::counterexample[반직선 위를 따라가는 꺾은선에는 그 반직선을 쓸 수 없다]
$1 - i$, $1 + i$, $-1 + i$, $-1$, $-2$, $-2 - i$, $1 - i$를 차례로 선분으로 이은 닫힌 연속 경로를 $\gamma$라 하고, $a = 0$으로 둡시다. $v = -1$이면 $\gamma$는 $-1$에서 $-2$로 가는 동안 줄곧 반직선 위에 있어서 $T$가 유한집합이 아닙니다. 그 동안 $f$의 값은 $0$이므로 부호의 변화도 정해지지 않습니다. 이 $v$에는 (1)을 쓸 수 없습니다.

방향을 바꾸면 됩니다. $v = 1$이면 $\gamma$는 점 $1$에서 한 번, $f = \operatorname{Im}\gamma$가 음수에서 양수로 바뀌며 반직선을 지나므로 $W(\gamma, 0) = 1$입니다.
:::

:::counterexample[시작점이 반직선 위에 있는 원]
[[fundamental-group-of-circle|원의 기본군]]의 $\eta_1$, 곧 $\eta_1(t) = \exp(2\pi i t)$와 $a = 0$, $v = 1$을 봅시다. $\eta_1$이 $0$ 이상인 실수가 되는 시각은 $0$과 $1$이므로 $T = \{0, 1\}$은 $(0, 1)$의 부분집합이 아닙니다. $(0, 1)$에 든 시각만 센다면 셀 것이 없어 $0$을 얻지만, $W(\eta_1, 0) = 1$입니다([[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)). $T \subseteq (0, 1)$이라는 가정을 빼면 (1)은 거짓이 됩니다.

(3)으로 시작점을 $c = \frac12$로 옮기면 $(\eta_1)_c$가 반직선에 드는 시각은 $\frac12$ 하나이고, 그때 허수부는 음수에서 양수로 바뀝니다. 그래서 $W(\eta_1, 0) = W((\eta_1)_c, 0) = 1$을 얻습니다.
:::

## 확인 질문

:::check[선분을 갔다가 되돌아오는 경로의 양쪽에서 감는 수는 얼마나 다른가?]
$1 - i$에서 $1 + i$로 갔다가 같은 선분을 따라 $1 - i$로 돌아오는 닫힌 연속 경로를 $\gamma$라 하고, 두 선분을 각각 길이 $\frac12$인 시간에 일정한 빠르기로 지난다고 합시다. $p = 1$이면 $T = \{\frac14, \frac34\}$입니다. $u = i$로 두면 $f = \operatorname{Im}\gamma$의 부호의 변화는 첫째 시각에 $1$, 둘째 시각에 $-1$이므로 합은 $0$이고, (2)의 (i)에 의해 양쪽의 감는 수는 같습니다. 실제로 (1)을 $a = 1 + s$, $v = 1$에 쓰면 $T = \emptyset$이므로 두 값은 모두 $0$입니다.
:::

:::check[꼭짓점 $-2$에서 $u$를 $i$로 잡을 때와 $-1$로 잡을 때 (2)는 각각 무엇을 말하는가?]
예시의 삼각형, 곧 $2i$, $-2$, $-3 + i$를 차례로 도는 경로 $\gamma$와 $p = -2$를 봅시다. $T = \{\frac13\}$이고 이 시각에 $\gamma$는 미분가능하지 않으므로 (2)의 (iii)은 쓸 수 없지만 (i)은 쓸 수 있습니다.

$u = i$이면 $f = \operatorname{Im}\gamma$가 앞뒤에서 모두 양수이므로 부호의 변화는 $0$입니다. $p + isu = -2 - s$와 $p - isu = -2 + s$에서의 감는 수가 같다는 뜻이고, 이 두 점은 꼭짓점의 양옆에 있습니다.

$u = -1$이면 $f(t) = -\operatorname{Re}(\gamma(t) + 2)$는 $\gamma$가 $2i$에서 $-2$로 오는 동안 음수이고 $-2$에서 $-3 + i$로 가는 동안 양수이므로 부호의 변화는 $1$입니다. $p + isu = -2 - is$, $p - isu = -2 + is$이므로 $s$가 작은 양수이면 $W(\gamma, -2 - is) = W(\gamma, -2 + is) + 1$입니다. (1)을 $a = -2 - is$, $v = -i$에 쓰면 $W(\gamma, -2 - is) = 0$이므로 $W(\gamma, -2 + is) = -1$입니다. 이 경로는 $-2 + is$ 둘레를 반대 방향으로 한 바퀴 돕니다.
:::
