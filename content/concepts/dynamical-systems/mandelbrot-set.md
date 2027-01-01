---
title: 망델브로 집합
title_en: The Mandelbrot Set
aliases: [만델브로 집합, 만델브로트 집합, Mandelbrot set, 이차다항식의 매개변수 집합]
kind: definition
field: dynamical-systems
msc: ["37F10", "37F46"]
level: undergrad
summary: "z²+c 를 0 에서 시작해 되풀이할 때 값이 유계로 남는 복소수 c 전체의 집합을 망델브로 집합이라 한다. 값의 크기가 2 를 넘는 순간 c 가 이 집합에 들지 않음이 정해진다. 이 집합이 콤팩트이고 실수축과 −2 부터 1/4 까지의 선분에서 만나며, 여집합이 연결임을 증명한다."
requires: [filled-julia-set, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, compact-space, connected-space, zero-derivative-on-a-region, iterates-of-a-map, complex-derivative-rules, complex-derivative, compact-subsets-of-complex-plane, continuous-image-of-connected, maximum-modulus-principle, mathematical-induction, complex-triangle-inequality, archimedean-property, square-root-exists, interior-and-closure]
sources:
  - ref: milnor-one-complex-variable
    loc: "Appendix F (PDF p.116, 절 안의 쪽 F-1); Appendix G 의 첫 부분 (PDF p.119, 절 안의 쪽 G-1)"
    checked: original
    note: "출처는 이차다항식을 z²+c 의 꼴로 두고, 채워진 줄리아 집합이 임계점 0 을 원소로 갖는 c 전체의 집합을 M 으로 쓴다. Mandelbrot set 이라는 이름은 두아디와 허버드가 붙였다고 적고, M 이 콤팩트이며 M 과 그 여집합이 연결이라는 것을 두 사람의 결과로 증명 없이 적는다. 이 항목은 그 가운데 콤팩트와 여집합의 연결을 증명하고, M 자신의 연결은 증명하지 않는다. (1), (2), (4), (5)의 증명은 이 사이트의 도구로 썼다. Appendix G 는 임계점의 궤도를 정한 횟수만큼 따라가며 큰 원판을 벗어나는지 보아 M 을 그리는 방법과, 궤도가 고정점 가까이를 천천히 지나면 줄리아 집합의 그림이 틀리게 나온다는 것을 적는다. 예시 '(1)로 판정하는 계산'이 같은 방법과 같은 어려움을 M 에서 보인 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 위상과 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 콤팩트 부분집합은 [[compact-space]], 연결 부분집합은 [[connected-space|연결공간]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 반복 $f^n$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이다.

**망델브로 집합.** 집합
$$
\begin{aligned}
\operatorname{Mand} &= \{c \in \mathbb{C} : 0 \in \mathrm{K}_c\} \\
&= \{c \in \mathbb{C} : \text{실수 } M \text{이 있어} \\
&\qquad \text{모든 정수 } n \ge 0 \text{에서} \\
&\qquad |f_c^n(0)| \le M\}
\end{aligned}
$$
을 **망델브로 집합**(Mandelbrot set)이라 한다. $\mathrm{K}_c$는 $z$의 평면의 부분집합이고 $\operatorname{Mand}$는 $c$의 평면의 부분집합이다.

다음이 성립한다. 아래에서 $c$는 복소수이다.

1. (**$2$로 판정**) $c \in \operatorname{Mand}$인 것은 정확히 모든 자연수 $n$에서 $|f_c^n(0)| \le 2$일 때이다. 또 $c \in \operatorname{Mand}$인 것은 정확히 $c \in \mathrm{K}_c$일 때이다.
2. (콤팩트) $\operatorname{Mand}$는 $\mathbb{C}$의 콤팩트 부분집합이고 $C(0, \tfrac14) \subseteq \operatorname{Mand} \subseteq C(0, 2)$이다.
3. (대칭) $c \in \operatorname{Mand}$인 것은 정확히 $\overline{c} \in \operatorname{Mand}$일 때이다.
4. (실수인 점) 실수 $t$에 대하여 $\iota(t) \in \operatorname{Mand}$인 것은 정확히 $-2 \le t \le \tfrac14$일 때이다.
5. (**여집합은 연결**) $\mathbb{C} - \operatorname{Mand}$는 영역이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$. Complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers, conjugates and moduli are those of the entries of those names. The topology of $\mathbb{C}$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane; compact subsets, connected subsets and regions are those of the entries on compact spaces, connected spaces, and regions and functions with zero derivative. Iterates $f^n$ are those of the entry on iterates and orbits of a map.

**The Mandelbrot set.** The set
$$
\begin{aligned}
\operatorname{Mand} &= \{c \in \mathbb{C} : 0 \in \mathrm{K}_c\} \\
&= \{c \in \mathbb{C} : \text{there is a real } M \\
&\qquad \text{with } |f_c^n(0)| \le M \\
&\qquad \text{for all integers } n \ge 0\}
\end{aligned}
$$
is called the **Mandelbrot set**. The set $\mathrm{K}_c$ is a subset of the plane of $z$, and $\operatorname{Mand}$ is a subset of the plane of $c$.

The following hold. Below, $c$ is a complex number.

1. (**Testing with $2$**) $c \in \operatorname{Mand}$ exactly when $|f_c^n(0)| \le 2$ for every natural number $n$. Also $c \in \operatorname{Mand}$ exactly when $c \in \mathrm{K}_c$.
2. (Compactness) $\operatorname{Mand}$ is a compact subset of $\mathbb{C}$, and $C(0, \tfrac14) \subseteq \operatorname{Mand} \subseteq C(0, 2)$.
3. (Symmetry) $c \in \operatorname{Mand}$ exactly when $\overline{c} \in \operatorname{Mand}$.
4. (Real points) For a real number $t$, $\iota(t) \in \operatorname{Mand}$ exactly when $-2 \le t \le \tfrac14$.
5. (**The complement is connected**) $\mathbb{C} - \operatorname{Mand}$ is a region.
:::

## 직관

채워진 줄리아 집합은 $c$를 고정하고 출발점 $z$를 바꾸어 가며 얻는 집합입니다. 망델브로 집합은 거꾸로 출발점을 $0$으로 고정하고 $c$를 바꾸어 가며 얻습니다. $c$마다 $\mathrm{K}_c$가 하나씩 있으므로, $\operatorname{Mand}$는 $\mathrm{K}_c$들의 목록에서 $0$을 원소로 갖는 것을 골라낸 지도라고 볼 수 있습니다.

출발점으로 $0$을 고르는 까닭은 $0$이 $f_c$의 미분계수가 $0$인 유일한 점이기 때문입니다. 이런 점을 임계점(critical point)이라 합니다. $w \ne c$이면 $f_c(z) = w$인 $z$가 둘이지만 $w = c$이면 $0$ 하나뿐입니다. 곧 $f_c$가 두 점을 한 점으로 겹치게 하는 방식이 달라지는 유일한 곳이 $0$입니다.

(1) 덕분에 이 집합은 그리기 쉽습니다. $0$의 궤도를 따라가다가 크기가 $2$를 넘는 순간 $c$가 집합에 들지 않는다는 것이 확정됩니다. 반대로 든다는 것은 유한 번의 계산으로 확정되지 않을 수 있습니다. 화면의 그림은 정해 둔 횟수까지 $2$를 넘지 않은 점을 칠한 것이므로 $\operatorname{Mand}$에 들지 않는 점도 칠해질 수 있습니다.

그림에서는 큰 덩어리 둘레에 떨어진 섬처럼 보이는 조각들이 있습니다. 두아디와 허버드는 망델브로 집합이 연결임을, 곧 섬들이 떨어져 있지 않음을 증명했습니다. 이 항목은 그 정리를 증명하지 않고 쓰지도 않습니다. (5)는 그것과 다른 말로, 집합 안에 바깥과 끊어진 구멍이 없다는 뜻입니다.

:::figure{name="mandelbrot-set" alt="위에는 복소평면에 칠한 망델브로 집합의 어림 그림이 있고, 집합 안의 c = −0.12 + 0.74i에 주황 점이 있다. 아래에는 이 c의 채워진 줄리아 집합과, 세 점 가까이를 차례로 도는 0의 궤도가 있다."}
위의 주황 점 $c$를 옮기면 아래에서 $\mathrm{K}_c$와 $0$의 궤도(앞의 $40$개 점까지)가 바뀝니다. 위는 $300$번, 아래는 $60$번까지 반복해서 어림한 그림입니다. 궤도에 절댓값이 $2$를 넘는 점이 있으면 $c \notin \operatorname{Mand}$이지만, $300$번까지 그런 점이 없다는 것만으로 $c \in \operatorname{Mand}$가 확정되지는 않습니다.
:::

## 성질의 증명

$0$ 이상인 정수 $n$에 대하여 $P_n(c) = f_c^n(0)$으로 정한다. $P_0(c) = 0$이고 $P_{n+1}(c) = P_n(c)^2 + c$이므로 귀납법으로 모든 $P_n$은 정칙함수 $\mathbb{C} \to \mathbb{C}$이고 연속이다([[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2)와 [[complex-derivative|복소 미분]]의 (3), (5)). $P_1(c) = c$이다. "채워진 (n)"은 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 번호이다.

:::proof
**1의 증명.** 모든 자연수 $n$에서 $|f_c^n(0)| \le 2$이면 $f_c^0(0) = 0$이므로 정의에 의해 $c \in \operatorname{Mand}$이다. 거꾸로 $|f_c^n(0)| > 2$인 자연수 $n$이 있다고 하자. $|c| \le 2$이면 $z = f_c^n(0)$이 $2 < |z|$와 $|c| \le |z|$를 만족하므로 채워진 (1)에 의해 $z \notin \mathrm{K}_c$이다. $|c| > 2$이면 $z = c$가 같은 두 조건을 만족하므로 $c = f_c(0) \notin \mathrm{K}_c$이다. 어느 경우에나 채워진 (3)의 (i)을 되풀이해 쓰면 $0 \notin \mathrm{K}_c$이다. 둘째 문장은 $c = f_c(0)$과 채워진 (3)의 (i)에서 나온다.

**2의 증명.** (1)에 의해
$$
\begin{aligned}
&\operatorname{Mand} \\
&\quad = \{c \in \mathbb{C} : \text{모든 자연수 } n \text{에서} \\
&\qquad\quad |P_n(c)| \le 2\}
\end{aligned}
$$
이다. $P_n$이 연속이므로 이것은 닫힌집합들의 교집합이고 닫힌집합이다. $P_1(c) = c$이므로 $\operatorname{Mand} \subseteq C(0, 2)$이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 $\operatorname{Mand}$는 콤팩트이다. $|c| \le \frac14$이고 $|z| \le \frac12$이면 $|z^2 + c| \le \frac14 + \frac14 = \frac12$이므로, 귀납법으로 모든 $n$에서 $|P_n(c)| \le \frac12$이다. 따라서 $C(0, \frac14) \subseteq \operatorname{Mand}$이다.

**3의 증명.** 채워진 (4)에 의해 $0 \in \mathrm{K}_c$인 것은 정확히 $\overline{0} = 0 \in \mathrm{K}_{\overline{c}}$일 때이다.

**4의 증명.** 실수 $t$에 대하여 $x_0 = 0$, $x_{n+1} = x_n^2 + t$로 정한 실수들은 $P_n(\iota(t)) = \iota(x_n)$을 만족한다. $t < -2$이면 (2)에 의해 $\iota(t) \notin \operatorname{Mand}$이다. $t > \frac14$이면 모든 $n$에서
$$
\begin{aligned}
x_{n+1} - x_n &= \bigl(x_n - \tfrac12\bigr)^2 + t - \tfrac14 \\
&\ge t - \tfrac14 > 0
\end{aligned}
$$
이므로 $x_n \ge n(t - \frac14)$이고 $(x_n)$은 유계가 아니다. 따라서 $\iota(t) \notin \operatorname{Mand}$이다.

$-2 \le t \le \frac14$라 하자. $1 - 4t \ge 0$이므로 $\beta = \dfrac{1 + \sqrt{1 - 4t}}{2}$로 둘 수 있고, $\beta \ge \frac12$이며 $\beta^2 + t = \beta$이다. 먼저 $t \ge -\beta$임을 보인다. $t \ge -\frac12$이면 $\beta \ge \frac12$이므로 분명하다. $-2 \le t < -\frac12$이면 $-2t - 1 > 0$이고
$$
\begin{aligned}
&(1 - 4t) - (-2t - 1)^2 \\
&\quad = -4t^2 - 8t \\
&\quad = -4t(t + 2) \ge 0
\end{aligned}
$$
이므로 $\sqrt{1 - 4t} \ge -2t - 1$, 곧 $\beta \ge -t$이다.

$|x| \le \beta$인 실수 $x$에서 $-\beta \le t \le x^2 + t \le \beta^2 + t = \beta$이므로 $|x^2 + t| \le \beta$이다. $x_0 = 0$이므로 귀납법으로 모든 $n$에서 $|x_n| \le \beta$이고 $\iota(t) \in \operatorname{Mand}$이다.

**5의 증명.** (2)에 의해 $\mathbb{C} - \operatorname{Mand}$는 열린집합이다. 이것이 연결이 아니라고 하고 분리 $(U, V)$를 잡는다. $U$와 $V$는 $\mathbb{C}$의 열린집합이다. 채워진 (6)을 $c = 0$에 쓰면 $\mathbb{C} - C(0, 1)$은 연결이고, 이것을 $z$에서의 값이 $3z$인 연속함수로 옮긴 $E = \{z \in \mathbb{C} : |z| > 3\}$도 연결이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). $E \subseteq \mathbb{C} - \operatorname{Mand}$이므로 [[connected-space|연결공간]]의 (4)의 (i)에 의해 $E$는 $U$나 $V$의 부분집합이다. 이름을 바꾸어 $E \subseteq V$라 하자. 그러면 $U \subseteq C(0, 3)$이다.

$p \in U$를 잡는다. $p \notin \operatorname{Mand}$이므로 (1)에 의해 $|P_n(p)| > 2$인 자연수 $n$이 있다. $\overline{U}$는 유계인 닫힌집합이므로 콤팩트이고, $\overline{U}$의 모든 $z$에서 $|P_n(z)| \le |P_n(q)|$인 $q \in \overline{U}$가 있다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)). $|P_n(q)| \ge |P_n(p)| > 2$이므로 (1)에 의해 $q \notin \operatorname{Mand}$이다. $V$는 $U$와 만나지 않는 열린집합이므로 $\overline{U}$와도 만나지 않는다. 따라서 $q \in U$이다.

$B(q, \delta) \subseteq U$인 $\delta > 0$이 있고 이 원판의 모든 $z$에서 $|P_n(z)| \le |P_n(q)|$이므로, $\mathbb{C}$ 위의 정칙함수 $P_n$에 [[maximum-modulus-principle|최대 절댓값 원리]]의 (1)을 쓰면 $P_n$은 상수함수이다. 그러나 $P_n(0) = 0$이고 $|P_n(p)| > 2$이므로 모순이다.
:::

## 예시와 반례

:::example[몇 개의 $c$에서 $0$의 궤도]
$c = 0$이면 $0$은 고정점입니다. $c = -1$이면 $0$, $-1$, $0$으로 되돌아옵니다. $c = -2$이면 $0$, $-2$, $2$, $2$로 $2$에 머무르고, $c = i$이면 $0$, $i$, $-1 + i$, $-i$, $-1 + i$로 두 점을 오갑니다. 네 수는 모두 $\operatorname{Mand}$의 원소입니다. $c = -2$에서는 $|f_c^n(0)|$이 실제로 $2$이므로 (1)의 $2$를 더 작은 수로 바꿀 수 없습니다.

$c = 1$이면 $0$, $1$, $2$, $5$로 $2$를 넘으므로 $1 \notin \operatorname{Mand}$입니다.
:::

:::example[(1)로 판정하는 계산]
$c = \frac12$이면 $0$의 궤도는 $0.5$, $0.75$, $1.0625$, 약 $1.629$, 약 $3.153$이고 다섯째에 $2$를 넘습니다. $c = 0.26$은 $\frac14$보다 조금 크므로 (4)에 의해 $\operatorname{Mand}$의 원소가 아니지만, 궤도가 $\frac12$ 둘레를 아주 천천히 지나가서 $30$번째에야 처음으로 $2$를 넘습니다. 횟수를 $20$으로 정해 두고 그림을 그리면 이 점은 집합에 드는 것처럼 칠해집니다.
:::

:::counterexample[실수축과 만나는 곳은 원점에 대해 대칭이 아니다]
$\mathrm{K}_c$는 $z$와 함께 $-z$를 원소로 갖지만 $\operatorname{Mand}$는 그렇지 않습니다. $-1 \in \operatorname{Mand}$이고 $1 \notin \operatorname{Mand}$입니다. (3)의 대칭은 실수축에 대한 것입니다.
:::

:::counterexample[(1)의 판정을 다른 출발점에 쓰기]
출발점이 $0$이 아니면 $2$로 판정할 수 없습니다. $c = -6$이면 $3$은 $f_{-6}$의 고정점이므로 $3 \in \mathrm{K}_{-6}$이지만 모든 $n$에서 $|f_{-6}^n(3)| = 3 > 2$입니다. 이때 $-6 \notin \operatorname{Mand}$입니다. $|c| \le 2$인 경우에는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 (1)에 의해 어느 출발점에서나 $2$를 넘으면 탈출합니다.
:::

## 확인 질문

:::check[$c \in \operatorname{Mand}$이면 $\mathrm{K}_c \subseteq C(0, 2)$인가?]
망델브로 집합의 정의는 출발점 $0$에 대한 것입니다. 다른 출발점의 유계인 궤도도 $C(0, 2)$ 안에 있을까요?

---

그렇습니다. $c \in \operatorname{Mand}$이면 (2)에 의해 $|c| \le 2$입니다. $|z| > 2$이면 $|c| \le |z|$이므로 $z \notin \mathrm{K}_c$이고, 따라서 $\mathrm{K}_c \subseteq C(0, 2)$입니다. $c = -2$일 때 $2 \in \mathrm{K}_{-2}$이므로 이 원판을 더 작은 것으로 바꿀 수는 없습니다.
:::

:::check[$c = \frac14$은 왜 들어가는가?]
$c = \frac14$일 때 $0$의 궤도는 줄곧 커집니다. 그런데도 유계인 까닭을 설명해 보세요.

---

$\beta = \frac12$이고 $0 \le x < \frac12$이면 $x < x^2 + \frac14 < \frac12$입니다. 앞의 부등식은 $(x - \frac12)^2 > 0$이고 뒤의 부등식은 $x^2 < \frac14$입니다. 그래서 $0$의 궤도는 커지면서도 $\frac12$을 넘지 못하고, 고정점 $\frac12$로 수렴합니다. $c$가 $\frac14$보다 조금이라도 크면 실수인 고정점이 없어져 궤도가 빠져나갑니다.
:::
