---
title: 페론의 방법
title_en: Perron's Method
aliases: [페론 방법, 페론 해, 버금조화함수의 상한으로 만든 해, Perron method, Perron solution, method of subharmonic functions]
kind: method
field: partial-differential-equations
msc: ["31B05", "31B20", "35J25"]
level: grad
summary: "유계 열린집합의 경계에 연속함수가 주어졌을 때, 경계에서 그 값을 넘지 않는 버금조화함수 전체의 상한을 잡아 조화함수를 만드는 방법이다. 이 상한이 언제나 조화이고, 디리클레 문제의 고전적 해가 있으면 그것과 같다는 것을 열을 고르지 않고 증명한다. 경계값을 맞추는지는 경계점마다 위와 아래에서 끼워 확인하며, 맞추지 못하는 예도 보인다."
requires: [open-set-in-metric-space, interior-and-closure, boundary, subharmonic-function, harmonic-function-in-rn, open-ball, harnack-inequality-in-rn, fundamental-solution-of-the-laplacian]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Perron's Method 절, laplace.tex:3676–3690, 상한의 정의 3816–3841, 최댓값의 보조정리 3843–3867, 조화라는 보조정리 3928–4047, 존재 정리 4237–4255; 없앨 수 있는 특이점의 보조정리 potential.tex:305–405"
    checked: original
    note: "출처의 클래스는 폐포에서 연속이고 경계에서 경계값 이하인 버금조화함수 전체이다. 이 항목은 영역 안에서만 정의되고 경계에 다가갈 때 경계값을 넘지 않는 버금조화함수까지 넣는다. 상한이 조화라는 증명에서 출처는 점마다 상한으로 가는 함수의 열을 골라 아르첼라–아스콜리 정리를 쓴다. 이 항목은 한 공에서 바꾼 함수들이 위로 향한 족이라는 것과 하르나크 부등식을 써서 열을 고르지 않는다. (4)처럼 한 점을 뺀 공에서 기본해의 작은 배수와 견주는 생각은 potential.tex 의 보조정리의 증명에도 있다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절의 Existence of solutions: comparison principle, pp.19–21"
    checked: original
    note: "p.21 에서 집합과 상한을 정의하고, 영역이 정칙이고 경계값이 연속이면 상한이 해라는 것을 증명 없이 적은 뒤 다른 책을 가리킨다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]], $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. $\Omega$는 연결이 아니어도 되고 $\partial\Omega$에는 아무 가정도 두지 않는다. 버금조화와 초조화는 [[subharmonic-function|버금조화함수]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $B(p, r)$는 [[open-ball|열린 공]]의 것이다. 연속함수 $g : \partial\Omega \to \mathbb{R}$에 대하여, $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며 $\partial\Omega$에서 $g$와 같은 함수를 경계값이 $g$인 **고전적 해**라 한다.

**페론의 방법**(Perron's method)은 경계값을 넘지 않는 버금조화함수들의 상한으로 디리클레 문제의 해를 만드는 다음 절차이다.

- **쓸 수 있는 때.** 영역이 유계이고 경계값 $g$가 연속일 때. 영역의 모양은 묻지 않는다.
- **단계 1.** $\Omega$에서 버금조화이고, 모든 $y \in \partial\Omega$와 $\varepsilon > 0$마다 $\delta > 0$이 있어 $\Omega \cap B(y, \delta)$에서 $v \le g(y) + \varepsilon$인 함수 $v : \Omega \to \mathbb{R}$ 전체의 집합을 $\mathcal{S}_g$라 한다. $\overline{\Omega}$에서 연속이고 $\Omega$에서 버금조화이며 $\partial\Omega$에서 $v \le g$인 함수는 모두 $\mathcal{S}_g$에 든다.
- **단계 2.** $x \in \Omega$에서
  $$
  \operatorname{Per} g(x) = \sup_{v \in \mathcal{S}_g} v(x)
  $$
  로 둔다. 이 함수를 $g$의 **페론 해**(Perron solution)라 한다.
- **단계 3.** 아래 (1)에 의해 $\operatorname{Per} g$는 조화이다. 여기까지는 확인할 것이 없다.
- **단계 4.** 경계점 $p$마다 $x \to p$일 때 $\operatorname{Per} g(x) \to g(p)$인지 확인한다. 아래 (5)처럼 $p$에서 $g(p)$로 가는 두 함수 사이에 끼우거나, $p$의 둘레만 보고 장벽을 찾는다.
- **단계 5.** 단계 4 가 모든 경계점에서 되면 $\operatorname{Per} g$가 고전적 해이다((2)). (5)의 두 함수는 해의 값의 아래와 위의 어림도 준다.
- **안 되는 때.** 해의 식이나 정확한 값은 나오지 않는다. 어떤 경계점에서는 $\operatorname{Per} g$가 $g$의 값을 놓칠 수 있고((4)), 그때는 고전적 해가 없다. 유계가 아닌 영역에서는 $\mathcal{S}_g$의 함수가 위로 막히지 않을 수 있으므로 무한대의 조건을 더하고 유계인 영역의 극한을 잡아야 한다.

다음이 성립한다. $g$, $h : \partial\Omega \to \mathbb{R}$는 연속이다.

1. (**상한은 조화이다**) $v, w \in \mathcal{S}_g$이면 $\max(v, w) \in \mathcal{S}_g$이고, $C(p, R) \subseteq \Omega$이면 공에서 바꾼 함수 $v_B$($B = B(p, R)$)도 $\mathcal{S}_g$에 든다. $\operatorname{Per} g$는 $\Omega$에서 조화이고
   $$
   \min_{\partial\Omega} g \le \operatorname{Per} g \le \max_{\partial\Omega} g
   $$
   이다.
2. (고전적 해) 경계값이 $g$인 고전적 해가 있는 것은 정확히 모든 $p \in \partial\Omega$에서 $x \to p$일 때 $\operatorname{Per} g(x) \to g(p)$인 것이다. 그때 고전적 해는 $\Omega$에서 $\operatorname{Per} g$와 같고, 하나뿐이다.
3. (경계값에 대한 의존)
   - (i) $g \le h$이면 $\operatorname{Per} g \le \operatorname{Per} h$이다. $c$가 실수이고 $\lambda \ge 0$이면 $\operatorname{Per}(g + c) = \operatorname{Per} g + c$이고 $\operatorname{Per}(\lambda g) = \lambda\operatorname{Per} g$이다.
   - (ii) $\Omega$에서 $|\operatorname{Per} g - \operatorname{Per} h| \le \max_{\partial\Omega}|g - h|$이다.
   - (iii) $\operatorname{Per} g \le -\operatorname{Per}(-g)$이다.
4. (**놓치는 경계값**) $n \ge 2$이고 $\Omega = B(p, R) - \{p\}$라 하자. $g(p) = 1$이고 반지름이 $R$인 구면에서 $g = 0$이면 $\operatorname{Per} g = 0$이다. 이 $g$를 경계값으로 하는 고전적 해는 없다.
5. (**끼우기**) $v \in \mathcal{S}_g$이고, $s : \Omega \to \mathbb{R}$가 초조화이며 $-s \in \mathcal{S}_{-g}$이면 $\Omega$에서
   $$
   v \le \operatorname{Per} g \le s
   $$
   이다. 경계점 $p$에서 $x \to p$일 때 $v(x) \to g(p)$인 $v \in \mathcal{S}_g$가 있고, $\varepsilon > 0$마다 $p$의 어떤 둘레와 $\Omega$의 공통부분에서 $s \le g(p) + \varepsilon$인 그런 $s$가 있으면 $\operatorname{Per} g(x) \to g(p)$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set; no assumption is made on $\partial\Omega$ or connectedness. For continuous $g : \partial\Omega \to \mathbb{R}$, a **classical solution** with boundary values $g$ is a function continuous on $\overline{\Omega}$, harmonic in $\Omega$ and equal to $g$ on $\partial\Omega$.

**Perron's method** builds the solution as a supremum of subharmonic functions.

- **When it applies.** $\Omega$ bounded, $g$ continuous.
- **Step 1.** Let $\mathcal{S}_g$ be the set of subharmonic $v : \Omega \to \mathbb{R}$ such that for all $y \in \partial\Omega$, $\varepsilon > 0$ there is $\delta > 0$ with $v \le g(y) + \varepsilon$ on $\Omega \cap B(y, \delta)$. It contains every $v \in C(\overline{\Omega})$ that is subharmonic in $\Omega$ with $v \le g$ on $\partial\Omega$.
- **Step 2.** Put $\operatorname{Per} g(x) = \sup_{v \in \mathcal{S}_g} v(x)$, the **Perron solution**.
- **Step 3.** $\operatorname{Per} g$ is harmonic by (1).
- **Step 4.** At each boundary point $p$ check that $\operatorname{Per} g(x) \to g(p)$ as $x \to p$, by squeezing as in (5) or by finding a barrier near $p$.
- **Step 5.** If step 4 succeeds everywhere, $\operatorname{Per} g$ is the classical solution by (2), and the functions in (5) bound its values.
- **When it fails.** It gives no formula. At some boundary points $\operatorname{Per} g$ may miss the value of $g$, as in (4), and then there is no classical solution. In unbounded domains a condition at infinity must be added and limits of bounded domains taken.

Let $g$, $h$ be continuous on $\partial\Omega$.

1. $\mathcal{S}_g$ is closed under maxima and under replacement in balls $B$ with $\overline{B} \subseteq \Omega$. $\operatorname{Per} g$ is harmonic and $\min g \le \operatorname{Per} g \le \max g$.
2. A classical solution with boundary values $g$ exists if and only if $\operatorname{Per} g(x) \to g(p)$ as $x \to p$ for every $p \in \partial\Omega$. It then equals $\operatorname{Per} g$ in $\Omega$ and is unique.
3. (i) $g \le h$ implies $\operatorname{Per} g \le \operatorname{Per} h$; $\operatorname{Per}(g + c) = \operatorname{Per} g + c$; $\operatorname{Per}(\lambda g) = \lambda\operatorname{Per} g$ for $\lambda \ge 0$. (ii) $|\operatorname{Per} g - \operatorname{Per} h| \le \max|g - h|$. (iii) $\operatorname{Per} g \le -\operatorname{Per}(-g)$.
4. (A missed boundary value) Let $n \ge 2$, $\Omega = B(p, R) - \{p\}$, $g(p) = 1$ and $g = 0$ on the sphere. Then $\operatorname{Per} g = 0$, and there is no classical solution.
5. (Squeezing) If $v \in \mathcal{S}_g$ and $s$ is superharmonic with $-s \in \mathcal{S}_{-g}$, then $v \le \operatorname{Per} g \le s$. If some such $v$ tends to $g(p)$ at $p$, and for every $\varepsilon > 0$ some such $s$ satisfies $s \le g(p) + \varepsilon$ near $p$ in $\Omega$, then $\operatorname{Per} g(x) \to g(p)$.
:::

## 직관

모양이 복잡한 영역에서 조화함수를 바로 적기는 어렵습니다. 그러나 경계값보다 작은 버금조화함수를 적는 일은 쉽습니다. $g$의 최솟값인 상수함수가 벌써 하나입니다. 비교 원리에 의해 진짜 해가 있다면 이런 함수는 모두 그 아래에 있고, 해 자신도 그 가운데 하나입니다. 그러니 해는 이 함수들 가운데 가장 큰 것이어야 합니다. 페론의 방법은 해가 있는지 모르는 채로 그 가장 큰 것을 먼저 만듭니다.

상한이 왜 조화일까요? 공 하나를 잡고 그 안에서만 보면, 어떤 함수든 공 안을 조화함수로 바꾸어 더 키울 수 있으므로 상한은 그 공에서 조화인 함수들만으로 잡아도 같습니다. 게다가 둘을 취하면 그 둘보다 큰 것이 또 들어 있습니다. 이런 족에서는 한 점에서 상한에 거의 닿은 함수 하나가 그 둘레의 모든 점에서도 상한에 거의 닿아 있습니다. 하르나크 부등식이 그것을 말해 줍니다. 그래서 상한은 조화함수로 고르게 어림되고, 조화입니다.

이 방법은 방정식과 경계값을 나눕니다. 방정식은 언제나 만족합니다. 경계값은 경계점마다 따로 확인할 일이고, 영역의 모양은 여기에만 쓰입니다.

## 왜 올바른가

[[subharmonic-function|버금조화함수]]의 (1)의 (ii)와 (iii)을 되풀이해 씁니다. $y \in \partial\Omega$와 $\varepsilon > 0$에 대하여 $y$의 충분히 가까운 둘레에서 $v \le g(y) + \varepsilon$이라는 조건을 "$y$에서 $g$를 넘지 않는다"고 부르겠습니다.

**끼우기의 부등식.** $v \in \mathcal{S}_g$이고 $-s \in \mathcal{S}_{-g}$라 합시다. $y \in \partial\Omega$의 가까운 둘레에서 $v \le g(y) + \frac{\varepsilon}{2}$이고 $s \ge g(y) - \frac{\varepsilon}{2}$이므로 $v \le s + \varepsilon$입니다. 비교 원리에 의해 $\Omega$에서 $v \le s$이고, $v$에 대하여 상한을 취하면 $\operatorname{Per} g \le s$입니다. 이것이 (5)의 첫 문장입니다. (5)의 둘째 문장은 $v(x) \le \operatorname{Per} g(x) \le g(p) + \varepsilon$이 $p$의 가까운 둘레에서 성립하고 $v(x) \to g(p)$라는 것입니다.

**(1) 클래스와 크기.** 상수 $\min g$는 $\mathcal{S}_g$에 들므로 $\mathcal{S}_g \ne \emptyset$이고 $\operatorname{Per} g \ge \min g$입니다. 상수 $\max g$는 끼우기의 $s$로 쓸 수 있으므로 $\operatorname{Per} g \le \max g$이고, 특히 상한은 실수입니다. $\max(v, w)$는 버금조화함수의 (3)의 (ii)에 의해 버금조화이고 각 $y$에서 $g$를 넘지 않습니다. $v_B$는 버금조화함수의 (6)의 (ii)에 의해 버금조화입니다. $C(p, R)$는 $\Omega$에 포함되는 콤팩트 집합이므로 $y \in \partial\Omega$에는 그것과 만나지 않는 둘레가 있고, 거기서 $v_B = v$이므로 $v_B \in \mathcal{S}_g$입니다.

**(1) 조화.** $p \in \Omega$이고 $C(p, R) \subseteq \Omega$, $B = B(p, R)$라 합시다. $B$ 위의 조화함수의 족
$$
\mathcal{F} = \{v_B|_B : v \in \mathcal{S}_g\}
$$
를 생각합니다. $v, w \in \mathcal{S}_g$이면 $z = \max(v, w) \in \mathcal{S}_g$이고, 바꾸기는 부등식을 지키므로(버금조화함수의 (6)의 (i)) $B$에서 $z_B \ge v_B$, $z_B \ge w_B$입니다. 곧 $\mathcal{F}$의 두 함수에는 둘 다보다 크거나 같은 함수가 $\mathcal{F}$ 안에 있습니다.

$B$에서 $v \le v_B \le \operatorname{Per} g$입니다. 첫 부등식은 $v$가 버금조화라는 것에서, 둘째는 $v_B \in \mathcal{S}_g$에서 나옵니다. 그래서 $B$에서 $\sup\mathcal{F} = \operatorname{Per} g$이고 이 값은 어디서나 실수입니다. $B$는 연결이므로 [[harnack-inequality-in-rn|ℝⁿ 의 하르나크 부등식]]의 (4)에 의해 $\operatorname{Per} g$는 $B$에서 조화입니다. 조화는 점마다의 둘레에서 정해지는 성질이고 $p$는 임의의 점이므로 $\operatorname{Per} g$는 $\Omega$에서 조화입니다. 상한으로 가는 함수의 열을 고르는 일은 어디에도 없습니다.

**(2).** $u$가 고전적 해라 합시다. $u|_\Omega \in \mathcal{S}_g$이고 $-u|_\Omega \in \mathcal{S}_{-g}$이므로 $v = s = u$로 (5)를 쓰면 $\Omega$에서 $u = \operatorname{Per} g$입니다. 그래서 해는 하나뿐이고 $\operatorname{Per} g(x) \to g(p)$입니다. 거꾸로 모든 경계점에서 이 극한이 성립한다고 합시다. $\Omega$에서 $\operatorname{Per} g$, $\partial\Omega$에서 $g$인 함수 $u$는 $\Omega$에서 조화입니다. $p \in \partial\Omega$의 가까운 둘레에서 $\Omega$의 점의 값은 극한의 가정에 의해, $\partial\Omega$의 점의 값은 $g$의 연속에 의해 $g(p)$에 가까우므로 $u$는 $\overline{\Omega}$에서 연속입니다.

**(3).** (i) $g \le h$이면 $\mathcal{S}_g \subseteq \mathcal{S}_h$입니다. $v \in \mathcal{S}_g$인 것은 정확히 $v + c \in \mathcal{S}_{g + c}$인 것이고, $\lambda > 0$이면 정확히 $\lambda v \in \mathcal{S}_{\lambda g}$인 것입니다. $\lambda = 0$이면 (1)에 의해 양쪽이 $0$입니다. (ii) $\eta = \max|g - h|$이면 $g \le h + \eta$이므로 (i)에 의해 $\operatorname{Per} g \le \operatorname{Per} h + \eta$이고, $g$와 $h$를 바꾸어도 됩니다. (iii) $w \in \mathcal{S}_{-g}$이면 $s = -w$로 끼우기를 써서 $\operatorname{Per} g \le -w$입니다. $w$에 대하여 상한을 취하면 $\operatorname{Per}(-g) \le -\operatorname{Per} g$입니다.

**(4).** $\partial\Omega$는 구면과 $\{p\}$의 합집합이고 $g$는 그 위에서 연속입니다. $\min g = 0$이므로 $\operatorname{Per} g \ge 0$입니다. $\varepsilon > 0$에 대하여
$$
s_\varepsilon(x) = \varepsilon\bigl(\mathfrak{v}(Re_1) - \mathfrak{v}(x - p)\bigr)
$$
로 둡니다. $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]입니다. $s_\varepsilon$은 $\Omega$에서 조화이고, $\mathfrak{v}$가 노름의 증가함수이므로 $0$ 이상이며, $n \ge 2$이므로 $x \to p$일 때 $\infty$로 갑니다. 따라서 $p$의 가까운 둘레에서 $-s_\varepsilon \le -1$이고 구면의 점에서는 $-s_\varepsilon \le 0$이므로 $-s_\varepsilon \in \mathcal{S}_{-g}$입니다. (5)에 의해 $0 \le \operatorname{Per} g \le s_\varepsilon$이고, $\varepsilon$이 임의이므로 $\operatorname{Per} g = 0$입니다. $x \to p$일 때의 극한이 $g(p) = 1$이 아니므로 (2)에 의해 고전적 해는 없습니다.

## 예시와 반례

:::example[정사각형에서 경계값이 |x₁| 인 문제를 처음부터 끝까지]
$\Omega = (-1, 1)^2$이고 $\partial\Omega$에서 $g(x) = |x_1|$이라 합시다.

**단계 1, 2.** $v(x) = |x_1|$은 $\overline{\Omega}$에서 연속이고 버금조화이며 경계에서 $g$와 같으므로 $\mathcal{S}_g$에 듭니다. 그래서 $\operatorname{Per} g \ge |x_1|$입니다.

**단계 3.** $\operatorname{Per} g$는 조화입니다.

**단계 4.** $|x_1|$은 모든 경계점에서 $g$의 값으로 가므로 아래쪽은 끝났고, 위에서 누르는 함수만 찾으면 됩니다. $0 < t \le 1$일 때 조화함수
$$
w_t(x) = \frac{t}{2} + \frac{1}{2t} + \frac{x_1^2 - x_2^2}{2t}
$$
을 봅시다. 변 $x_2 = \pm 1$에서는
$$
w_t(x) - |x_1| = \frac{(|x_1| - t)^2}{2t} \ge 0
$$
이고, 변 $x_1 = \pm 1$에서는 $w_t \ge \frac{t}{2} + \frac{1}{2t} \ge 1$입니다. 그러므로 경계에서 $w_t \ge g$이고 (5)에 의해 $\operatorname{Per} g \le w_t$입니다.

- 점 $(\pm t, \pm 1)$에서는 $w_t$의 값이 $t = g$입니다. 꼭짓점은 $t = 1$인 경우입니다.
- 점 $(0, \pm 1)$에서는 $w_t$의 값이 $\frac{t}{2}$이고, $t$를 작게 잡으면 얼마든지 $0$에 가깝습니다.
- 변 $x_1 = \pm 1$의 점에서는 상수 $1$이 위의 함수입니다.

**단계 5.** 모든 경계점에서 확인했으므로 $\operatorname{Per} g$는 고전적 해입니다. 식은 모르지만 값은 어림할 수 있습니다. $P(x) = x_1^4 - 6x_1^2x_2^2 + x_2^4$도 조화이고, 경계에서
$$
\begin{aligned}
&0.58 + 0.5(x_1^2 - x_2^2) - 0.09P \\
&\quad \le g \\
&\quad \le 0.77 + 0.375(x_1^2 - x_2^2) - 0.1P
\end{aligned}
$$
입니다. 변 위에서 일변수 다항식의 부등식을 확인하면 됩니다. 중심에서 $0.58 \le \operatorname{Per} g(0) \le 0.77$을 얻습니다. 변수분리로 구한 급수의 값은 약 $0.6753$입니다.
:::

:::example[한 점을 뺀 구간]
$n = 1$이고 $\Omega = (-1, 0) \cup (0, 1)$, $g(0) = 1$, $g(\pm 1) = 0$이면 $\operatorname{Per} g(x) = 1 - |x|$이고 세 경계점의 값을 모두 맞춥니다. (4)의 계산은 $n = 1$에서 통하지 않습니다. 일차원의 기본해 $\frac{1}{2}|x|$는 원점에서 유한해서, 배수를 줄여 가며 $1$을 누를 수 없습니다.
:::

:::counterexample[경계값을 조금 바꾸어도 한 점은 낫지 않는다]
(4)에서 $g(p)$를 아무 실수 $c$로 바꾸어도 $\operatorname{Per} g = 0$입니다. $c \ge 0$이면 (3)의 (i)에서 나옵니다. $c < 0$이면 $v_\varepsilon(x) = -s_\varepsilon(x)$가 $p$에서 $-\infty$로 가고 구면에서 $0$이므로 $\mathcal{S}_g$에 들어 $\operatorname{Per} g \ge -s_\varepsilon$이고, 상수 $0$이 위의 함수입니다. 구면의 값이 가운데의 값을 정하고, 점 하나에 적어 둔 값은 아무 영향이 없습니다. 고전적 해가 있는 것은 $c = 0$일 때뿐입니다.
:::

## 확인 질문

:::check[$\mathcal{S}_g$ 에 드는 함수를 하나 찾으면 해에 대해 무엇을 알 수 있나요? 해의 위쪽 어림을 얻으려면 무엇을 찾아야 하나요?]
$v \in \mathcal{S}_g$이면 (5)에 의해 $\Omega$의 모든 점에서 $v \le \operatorname{Per} g$입니다. 위쪽은 경계에서 $g$ 이상인 초조화함수 $s$, 곧 $-s \in \mathcal{S}_{-g}$인 것을 찾으면 됩니다. 조화함수는 두 조건 모두에 쓸 수 있으므로 조화다항식으로 경계값을 아래와 위에서 누르는 것이 손으로 하기 쉽습니다.
:::

:::check[$-\operatorname{Per}(-g)$ 는 무엇이고, 고전적 해가 있으면 $\operatorname{Per} g$ 와 어떤 관계인가요?]
$-\operatorname{Per}(-g)$는 경계에서 $g$ 아래로 내려가지 않는 초조화함수들의 하한입니다. 위에서 내려오며 만든 해입니다. (3)의 (iii)에 의해 늘 $\operatorname{Per} g$ 이상이고, 고전적 해 $u$가 있으면 $-u$가 경계값 $-g$의 고전적 해이므로 (2)에 의해 두 함수가 모두 $u$와 같습니다.
:::
