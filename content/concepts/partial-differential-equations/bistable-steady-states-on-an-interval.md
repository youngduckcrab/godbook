---
title: 쌍안정 반응항의 구간 위의 정상해
title_en: Bistable Steady States on an Interval
aliases: [쌍안정형의 디리클레 문제, 구간 위의 쌍안정 정상해, bistable Dirichlet problem, critical length for a bistable reaction]
kind: theorem
field: partial-differential-equations
msc: ["34B18", "35K57", "35B40", "92D25"]
level: grad
summary: "세제곱 꼴의 쌍안정 반응항과 0 인 경계값을 가진 구간에서, 양의 정상해가 생기는 가장 짧은 길이를 길이 함수의 최솟값으로 정한다. 그보다 짧으면 모든 해가 사라지고, 길면 양의 정상해가 둘 이상 있으며 처음 크기에 따라 사라지거나 가장 큰 정상해로 간다는 것을 증명한다."
requires: [reaction-diffusion-equation, growth-with-a-threshold, time-map-for-steady-states, monotone-flow-to-steady-states, types-of-scalar-reaction-terms, reaction-diffusion-on-bounded-domains, comparison-on-space-time-regions, diffusive-logistic-equation, extreme-value-theorem, intermediate-value-theorem, integration-by-parts]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "Section 3 (p.9), Proposition 3.1 (p.10)"
    checked: original
    note: "출처는 실수 전체에서 일반적인 쌍안정 반응항을 다루고, f 의 적분의 양의 영점 θ* 가 혹 모양 정상해의 높이라는 것을 적는다. 또 적분의 부호가 반대이면 번져 나갈 수 없고, 0 에서의 미분계수가 음수이면 모든 해가 고르게 0 으로 간다고 적는다. 진술 (3)의 a > 1/2 인 경우와 반례 '넓기만 하면 살아남는다는 생각'이 구간에서 이것에 해당한다. 여기서 m₀ 은 그 θ* 이고 진술 (2)에서는 긴 구간의 가장 낮은 해의 높이의 극한으로 나온다. 구간의 진술 (1)–(4)와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$0 < a < 1$이고 $f(s) = s(1 - s)(s - a)$라 하자. 문턱이 $a$인 [[types-of-scalar-reaction-terms|쌍안정형]] 반응항이다. $F(s) = \int_0^s f$이다. $L > 0$일 때 구간 $(0, L)$에서 경계값이 $0$인 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \partial_x\partial_xu + f(u)$의 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]를 본다. 정상해는 [[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 문제 (D)의 것이고, $(0, L)$에서 양수인 것을 **양의 정상해**라 한다. 허용되는 높이의 집합 $\mathcal{A}$와 길이 함수 $\Lambda$는 [[time-map-for-steady-states|길이 함수로 정상해 세기]]의 것이다. $0$ 이상인 정상해는 $0$이거나 양의 정상해이다.

다음이 성립한다.

1. (**$a \ge \frac{1}{2}$**) $\mathcal{A} = \emptyset$이고, 어떤 $L$에서도 양의 정상해가 없다.
2. (**$a < \frac{1}{2}$**) $\mathcal{A} = (m_0, 1)$이고
   $$
   \begin{gathered}
   m_0 = \frac{2(1 + a) - \sqrt{2D}}{3}, \\
   D = (1 - 2a)(2 - a)
   \end{gathered}
   $$
   이다. $a < m_0 < 1$이고 $m_0$은 $(0, 1)$에서 $F$의 하나뿐인 영점이다. $m \to m_0$일 때와 $m \to 1$일 때 $\Lambda(m) \to \infty$이고, $\Lambda$는 최솟값 $L^*$를 갖는다.
   - (i) 양의 정상해는 $L < L^*$이면 없고, $L = L^*$이면 적어도 하나, $L > L^*$이면 적어도 둘 있다.
   - (ii) $L^* > \dfrac{2\pi}{1 - a}$이다.
   - (iii) $L \ge L^*$일 때 $\Lambda(m) = L$인 $m$ 가운데 가장 작은 것 $m_-(L)$과 가장 큰 것 $m_+(L)$이 있고, $L \to \infty$이면 $m_-(L) \to m_0$, $m_+(L) \to 1$이다.
3. (**언제나 사라지는 경우**) $a \ge \frac{1}{2}$이거나, $a < \frac{1}{2}$이고 $L < L^*$라 하자. $u_0 \ge 0$인 모든 유계 연속 처음 값에서 해는 모든 시각에 있고 $[0, L]$에서 고르게 $0$으로 간다.
4. (**크기가 운명을 정하는 경우**) $a < \frac{1}{2}$이고 $L \ge L^*$라 하자. 모든 정상해 가운데 가장 큰 것 $U^+$가 있고, 그 최댓값은 $m_+(L)$이다.
   - (i) $u_0 \ge U^+$인 모든 유계 연속 처음 값에서 해는 고르게 $U^+$로 간다.
   - (ii) $0 \le u_0 \le a$인 모든 연속 처음 값에서 해는 고르게 $0$으로 간다.
:::

:::english
Let $0 < a < 1$ and $f(s) = s(1 - s)(s - a)$, a bistable reaction term with threshold $a$, and let $F(s) = \int_0^s f$. For $L > 0$ consider the Dirichlet problem for $\partial_tu = \partial_x\partial_xu + f(u)$ on $(0, L)$ with boundary values $0$. Steady states are those of problem (D) of the item on monotone flow; those positive in $(0, L)$ are called **positive steady states**. The set $\mathcal{A}$ of admissible heights and the time map $\Lambda$ are those of the item on time maps. A nonnegative steady state is either $0$ or a positive steady state.

The following hold.

1. (**$a \ge \frac{1}{2}$**) $\mathcal{A} = \emptyset$, and there is no positive steady state for any $L$.
2. (**$a < \frac{1}{2}$**) $\mathcal{A} = (m_0, 1)$ with $m_0 = \frac{1}{3}\bigl(2(1 + a) - \sqrt{2D}\bigr)$, $D = (1 - 2a)(2 - a)$. Here $a < m_0 < 1$, and $m_0$ is the only zero of $F$ in $(0, 1)$. $\Lambda(m) \to \infty$ as $m \to m_0$ and as $m \to 1$, and $\Lambda$ has a minimum $L^*$.
   - (i) There is no positive steady state if $L < L^*$, at least one if $L = L^*$, and at least two if $L > L^*$.
   - (ii) $L^* > \dfrac{2\pi}{1 - a}$.
   - (iii) For $L \ge L^*$ there are a smallest $m_-(L)$ and a largest $m_+(L)$ among the $m$ with $\Lambda(m) = L$; as $L \to \infty$, $m_-(L) \to m_0$ and $m_+(L) \to 1$.
3. (**Extinction in all cases**) Let $a \ge \frac{1}{2}$, or $a < \frac{1}{2}$ and $L < L^*$. For every bounded continuous initial datum $u_0 \ge 0$ the solution exists for all times and tends to $0$ uniformly on $[0, L]$.
4. (**Size decides**) Let $a < \frac{1}{2}$ and $L \ge L^*$. There is a largest steady state $U^+$ among all steady states, and its maximum is $m_+(L)$.
   - (i) For every bounded continuous initial datum $u_0 \ge U^+$ the solution tends to $U^+$ uniformly.
   - (ii) For every continuous initial datum with $0 \le u_0 \le a$ the solution tends to $0$ uniformly.
:::

## 직관

짝을 찾아야 번식하는 동물은 너무 드물면 오히려 줄어듭니다. 밀도가 문턱 $a$보다 낮으면 줄고, $a$와 $1$ 사이이면 늡니다. [[growth-with-a-threshold|문턱이 있는 성장]]에서 본 일입니다. 이런 동물을 길이 $L$인 숲에 풀고, 숲 밖에서는 살 수 없다고 합시다. 숲이 얼마나 길어야 살아남을까요?

숲의 가장자리에서는 밀도가 $0$입니다. 그러므로 가장자리 가까이에는 밀도가 문턱보다 낮은 띠가 반드시 있고, 거기서는 개체가 줄어듭니다. 이 손해를 가운데에서 메워야 합니다. 정상해를 구슬의 운동으로 읽으면 이 말은 에너지의 말이 됩니다. 구슬은 먼저 깊이 $|F(a)|$인 골짜기를 지나고, $0$보다 높은 곳까지 올라가야 멈추었다가 돌아올 수 있습니다. $F$가 다시 $0$이 되는 높이가 $m_0$입니다. 그래서 정상해의 가운데 밀도는 $a$를 넘는 것으로는 모자라고 $m_0$을 넘어야 합니다.

$a \ge \frac{1}{2}$이면 $F$가 $0$보다 높아지지 않습니다. 언덕이 골짜기를 메우지 못하므로, 숲이 아무리 길어도 경계가 $0$인 정상해는 없습니다. [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]에서는 영역을 키우기만 하면 살아남았던 것과 다릅니다.

$a < \frac{1}{2}$일 때 길이 함수의 그래프는 양 끝에서 모두 위로 솟은 골짜기 모양입니다. 높이가 $1$에 가까우면 구슬이 꼭대기에서 오래 머물고, $m_0$에 가까우면 출발할 때와 도착할 때 $0$ 근처에서 오래 머뭅니다. 그 사이에 가장 짧은 길이 $L^*$가 있습니다. $L^*$보다 긴 숲에는 높은 정상해와 낮은 정상해가 있습니다. 높은 쪽은 위에서 내려오는 해들이 멈추는 곳입니다. 낮은 쪽은 살아남음과 사라짐의 갈림길에 놓인 상태로 보입니다. 그것이 왜 불안정한지는 [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]에서 수로 확인합니다.

$L > L^*$일 때 양의 정상해가 정확히 둘이라는 것도 알려져 있지만 이 사이트에서는 증명하지 않습니다.

:::figure{name="bistable-steady-states-on-an-interval" alt="위 그림은 문턱이 0.2일 때의 길이 함수이다. 양 끝에서 위로 솟은 골짜기 모양이고 높이 10인 수평선과 두 점에서 만난다. 아래 그림은 길이 10인 구간의 두 정상해로, 가운데 높이가 약 0.92인 것과 약 0.45인 것이다."}
위의 그래프가 높이 $L$인 수평선과 만나는 점마다 아래에 양의 정상해가 하나 있고, 만나는 점의 $m$이 그 해의 가운데 높이입니다. $L$을 줄이면 두 점이 다가가다 $L^*$보다 작아지면 사라집니다. $a$를 키우면 허용되는 높이의 구간이 좁아지고 $L^*$가 커지며, $a \ge \frac{1}{2}$이면 그래프가 없습니다. 길이 함수와 정상해는 수치로 계산한 것입니다.
:::

## 증명

:::idea
$F$의 부호에서 허용되는 높이를 정하고, 길이 함수의 양 끝의 극한과 연속에서 해의 수를 센다. 해의 끝은 $0$과 큰 상수 사이의 가장 큰 정상해가 무엇인지로 정해진다.
:::

:::hint
$m \in \mathcal{A}$이면 $F(m) > F(0) = 0$이고 $f(m) > 0$이다. $F$는 $[0, a]$에서 줄고 $[a, 1]$에서 는다.
:::

:::hint
(2)의 (ii)에서는 양의 정상해에 $\sin(\pi x/L)$을 곱하여 적분하고, $(1 - s)(s - a)$의 최댓값을 쓴다.
:::

:::proof
아래에서 "길이"는 길이 함수로 정상해 세기, "단조 흐름"은 아랫해에서 출발한 해는 단조롭게 정상해로 간다는 항목을 가리킨다. $0$이 아닌 $0$ 이상의 정상해 $U$는, 고전적 해 $0$과 $U$에 [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]의 (6)을 쓰면 $(0, L)$에서 양수이다. $f(0) = 0$이므로 길이의 (1)에 의해 양의 정상해는 $\Lambda(m) = L$인 $m \in \mathcal{A}$와 일대일로 대응하고 $m$은 최댓값이다.

**허용되는 높이.** $m > 0$이고 $f(m) > 0$인 것은 정확히 $a < m < 1$일 때이다. 반응항의 종류에 대한 항목의 (3)의 (ii)에 의해 $F$는 $[0, a]$에서 순감소하고 $[a, 1]$에서 순증가한다. $a < m < 1$이면 $[0, m)$에서 $F$의 값은 $F(0) = 0$ 이하이거나 $F(m)$보다 작으므로, $m \in \mathcal{A}$인 것은 정확히 $a < m < 1$이고 $F(m) > 0$일 때이다.

**1의 증명.** 그 항목의 (2)에 의해 $F(1) = \frac{1 - 2a}{12} \le 0$이다. $a < m < 1$이면 $F(m) < F(1) \le 0$이므로 $\mathcal{A} = \emptyset$이다.

**2의 증명.** $F(1) > 0$이므로 그 항목의 (3)의 (ii)에 의해 $(0, 1)$에서 $F$의 영점 $m_0$이 정확히 하나 있고 $a < m_0$이며, $(m_0, 1)$에서 $F > 0$, $(0, m_0)$에서 $F < 0$이다. 그러므로 $\mathcal{A} = (m_0, 1)$이다.
$$
F(s) = -\frac{s^2}{12}\bigl(3s^2 - 4(1 + a)s + 6a\bigr)
$$
이고, 괄호 안의 이차식은 $s = 1$에서 $2a - 1 < 0$이므로 $1$은 두 근 사이에 있다. 따라서 $m_0$은 작은 근이고, $4(1 + a)^2 - 18a = 4 - 10a + 4a^2 = 2D$에서 진술의 식이 나온다.

$m_0$과 $1$은 $\mathcal{A}$에 속하지 않는 양수이고 $\mathcal{A}$의 점들의 극한이므로, 길이의 (5)에 의해 그리로 갈 때 $\Lambda \to \infty$이다. 길이의 (2)에 의해 $\Lambda$는 연속이므로 어떤 $m^* \in (m_0, 1)$에서 최솟값 $L^*$를 갖는다([[extreme-value-theorem|최대·최소 정리]]를 양 끝을 조금 잘라 낸 닫힌구간에 쓴다).

(i) $L < L^*$이면 $\Lambda(m) = L$인 $m$이 없고, $L = L^*$이면 $m^*$가 있다. $L > L^*$이면 [[intermediate-value-theorem|사잇값 정리]]에 의해 $(m_0, m^*)$와 $(m^*, 1)$에 하나씩 있다.

(ii) $U$를 $(0, L^*)$ 위의 양의 정상해라 하고 $S(x) = \sin(\pi x/L^*)$라 하자. $-U'' = f(U)$에 $S$를 곱하여 적분하고 두 번 [[integration-by-parts|부분적분]]하면
$$
\Bigl(\frac{\pi}{L^*}\Bigr)^2\int_0^{L^*} US = \int_0^{L^*} f(U)S
$$
이다. $s > 0$이면 $(1 - s)(s - a) \le \frac{(1 - a)^2}{4}$이고 등호는 $s = \frac{1 + a}{2}$일 때뿐이다. $U$는 연속이고 상수가 아니므로 오른쪽은 $\frac{(1 - a)^2}{4}\int_0^{L^*} US$보다 작고, $\int_0^{L^*} US > 0$으로 나누면 $\frac{\pi}{L^*} < \frac{1 - a}{2}$이다.

(iii) $\{m \in (m_0, 1) : \Lambda(m) = L\}$은 공집합이 아니고, 양 끝 가까이에서 $\Lambda > L$이므로 콤팩트 집합이다. 그래서 $m_-(L)$과 $m_+(L)$이 있다. $0 < \delta < \frac{1 - m_0}{2}$인 $\delta$를 $m^* \in [m_0 + \delta, 1 - \delta]$이도록 작게 잡는다. $L$이 이 구간에서의 $\Lambda$의 최댓값보다 크면 (i)의 두 근은 $(m_0, m_0 + \delta)$와 $(1 - \delta, 1)$에 하나씩 있다. 따라서 $m_-(L) < m_0 + \delta$이고 $m_+(L) > 1 - \delta$이다.

**3의 증명.** $u_0 \ge 0$이고 $K = \max\{1, \sup u_0\}$이라 하자. $f(0) = 0$이고 $f(K) \le 0$이므로 단조 흐름의 (4)의 (i)에 의해 $0$과 $K$는 경계조건에 맞는 정상 아랫해와 윗해이다. 그 사이의 정상해는 $0$뿐이므로($0$이 아니면 양의 정상해이다) 단조 흐름의 (3)에 의해 해는 고르게 $0$으로 간다.

**4의 증명.** $U^+$를 짝 $0$, $1$에 대한 단조 흐름의 $U_{\max}$라 하자. $L \ge L^*$이므로 최댓값이 $m_+(L) < 1$인 양의 정상해 $U$가 있고 $U \le U^+$이다. 그래서 $U^+$는 양의 정상해이고 $\max U^+ \ge m_+(L)$이며, $m_+(L)$의 정의에서 $\max U^+ = m_+(L)$이다. $W$가 부호를 묻지 않은 정상해라 하자. $W$가 최댓값 $M > 1$을 가지면 그 점에서 $W'' = -f(M) > 0$이 되어 최댓점이라는 것에 어긋나므로 $W \le 1$이다. $1$에서 출발한 해는 $W$ 이상이고 $U^+$로 수렴하므로 $W \le U^+$이다. 곧 $U^+$는 모든 정상해 가운데 가장 크다.

(i) $K = \max\{1, \sup u_0\}$이면 $U^+$와 $K$는 경계조건에 맞는 정상 아랫해와 윗해이고 $U^+ \le u_0 \le K$이다. 그 사이의 정상해는 $U^+$뿐이므로 단조 흐름의 (3)에 의해 해는 $U^+$로 간다.

(ii) $f(a) = 0$이므로 $0$과 $a$는 경계조건에 맞는 정상 아랫해와 윗해이다. 그 사이의 정상해가 $0$이 아니면 양의 정상해이고 최댓값이 $m_0 > a$보다 크므로 모순이다. 따라서 그 사이의 정상해는 $0$뿐이고 해는 $0$으로 간다.
:::

## 예시와 반례

:::example[문턱이 0.2 인 동물의 숲]
$a = 0.2$이면 $D = 0.6 \cdot 1.8 = 1.08$이고 $m_0 = \frac{2.4 - \sqrt{2.16}}{3} \approx 0.3101$입니다. 길이 함수를 수치로 계산하면 $m \approx 0.6875$에서 최솟값 $L^* \approx 8.260$을 얻습니다. (2)의 (ii)의 쉬운 하한은 $2\pi/0.8 \approx 7.854$로, 참값의 $95\%$입니다.

$L = 10$이면 $\Lambda(m) = 10$의 근은 $0.4450$과 $0.9159$입니다. 숲의 길이가 $8$이면 온 숲을 밀도 $1$로 채우고 시작해도 끝내 사라지고, $10$이면 그렇게 시작한 무리가 가운데 밀도 $0.916$인 상태로 자리 잡습니다. 숲을 $10$에서 $8$로 천천히 줄이면 밀도가 조금씩 내려가다 $0$이 되는 것이 아니라, 가운데 밀도가 $0.6875$쯤인 상태에서 갑자기 무너집니다.

처음 값을 $c\sin(\pi x/10)$으로 놓고 방정식을 계산해 보면 $c = 0.4$에서는 사라지고 $c = 0.46$에서는 높은 정상해로 갑니다. 갈림길이 낮은 정상해의 높이 근처에 있습니다.
:::

:::example[문턱이 높아질 때]
$$
\begin{array}{c|ccc}
a & m_0 & L^* & \frac{2\pi}{1 - a} \\ \hline
0.2 & 0.3101 & 8.260 & 7.854 \\
0.25 & 0.3924 & 8.936 & 8.378 \\
0.4 & 0.6667 & 12.282 & 10.472
\end{array}
$$
$a$가 $\frac{1}{2}$에 가까워지면 $m_0$은 $1$로 갑니다. 정상해의 높이가 $m_0$과 $1$ 사이의 좁은 틈에 끼이고, 필요한 길이와 쉬운 하한 사이의 차이도 벌어집니다. $a = 0.45$이면 $L^* \approx 14.656$이고 하한은 $11.424$입니다.
:::

:::counterexample[밀도가 문턱만 넘으면 된다는 생각]
$a = 0.2$이고 가운데 밀도가 $m = 0.25$인 정상해를 찾는다고 합시다. $f(0.25) > 0$이므로 가운데에서는 번식이 죽음을 이깁니다. 그러나
$$
\begin{aligned}
F(0.25) &= -\tfrac{0.0625}{12} \\
&\ \cdot (0.1875 - 1.2 + 1.2) \\
&< 0
\end{aligned}
$$
이므로 $0.25$는 허용되는 높이가 아니고, 그런 정상해는 어떤 길이의 구간에도 없습니다. 가장자리의 띠에서 잃는 것까지 메우려면 가운데 밀도가 $m_0 \approx 0.31$을 넘어야 합니다.
:::

:::counterexample[넓기만 하면 살아남는다는 생각]
$a = 0.6$이면 (3)에 의해 $L = 1000$이어도 처음 값이 $0$ 이상인 모든 해가 $0$으로 갑니다. 구간의 가운데는 경계에서 아주 멀고 상수 $1$은 반응만 보면 안정한 평형인데도 그렇습니다. 바닷가의 낮은 밀도가 안쪽으로 조금씩 먹어 들어오기 때문입니다. 로지스틱 반응항에서는 일어나지 않는 일입니다.
:::

## 확인 질문

:::check[a = 0.1 인 동물을 길이 6.9 인 숲에 아무리 많이 풀어도 결국 사라집니까?]
그렇습니다. (2)의 (ii)에 의해 $L^* > \frac{2\pi}{0.9} \approx 6.981$이므로 $6.9 < L^*$이고, (3)에 의해 $0$ 이상인 모든 처음 값에서 해가 $0$으로 갑니다. $L^*$를 계산하지 않고도 답할 수 있습니다.
:::

:::check[반응의 빠르기만 네 배가 되어 반응항이 4s(1 − s)(s − a) 가 되면 L* 와 m₀ 은 어떻게 바뀝니까?]
길이 함수로 정상해 세기의 (6)의 (i)에 의해 허용되는 높이는 그대로이고 길이 함수는 절반이 됩니다. 따라서 $m_0$은 그대로이고 $L^*$는 절반이 됩니다. $a = 0.2$이면 약 $4.13$입니다.
:::
